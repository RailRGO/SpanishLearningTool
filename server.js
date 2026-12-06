'use strict';

/**
 * Ruta Español — Сервер для Render / VPS / локального запуска + API облачной синхронизации (/api/sync)
 * Работает без внешних npm-зависимостей (чистый Node.js >= 18).
 * Также поддерживает авто-ответ Telegram-бота с кнопкой Mini App, если заданы TELEGRAM_BOT_TOKEN и PUBLIC_APP_URL.
 */

const http = require('node:http');
const https = require('node:https');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '0.0.0.0';
const ROOT = __dirname;
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(ROOT, '.data'));
const DB_FILE = path.join(DATA_DIR, 'users.json');
const MASTER_TOKEN = process.env.SYNC_MASTER_TOKEN || '';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon'
};

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, '{}', 'utf8');
}

function readDb() {
  ensureDb();
  try { return JSON.parse(fs.readFileSync(DB_FILE, 'utf8')); }
  catch { return {}; }
}

function writeDb(db) {
  ensureDb();
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), 'utf8');
  fs.renameSync(tmp, DB_FILE);
}

function hashPassword(user, token) {
  return crypto.createHash('sha256').update(`ruta:${user}:${token}`, 'utf8').digest('hex');
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function handleSync(req, res) {
  if (req.method === 'OPTIONS') return sendJson(res, 200, { ok: true });
  if (req.method === 'GET') return sendJson(res, 200, { ok: true, service: 'Ruta Sync API', status: 'ready' });
  if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Method not allowed' });

  let raw = '';
  req.on('data', chunk => {
    raw += chunk;
    if (raw.length > 2 * 1024 * 1024) req.destroy();
  });
  req.on('end', () => {
    try {
      const body = JSON.parse(raw || '{}');
      const user = String(body.user || '').trim().toLowerCase().replace(/[^a-z0-9а-яё_.-]/gi, '').slice(0, 48);
      const token = String(body.token || '');
      const action = String(body.action || 'sync');

      if (!user || user.length < 2) return sendJson(res, 400, { ok: false, error: 'Укажите логин (минимум 2 символа).' });
      if (!token || token.length < 4) return sendJson(res, 400, { ok: false, error: 'Укажите пароль или токен (минимум 4 символа).' });

      const db = readDb();
      const record = db[user] || null;
      const passHash = hashPassword(user, token);

      if (!record && MASTER_TOKEN && token !== MASTER_TOKEN) {
        return sendJson(res, 403, { ok: false, error: 'Для создания нового профиля требуется мастер-токен сервера.' });
      }
      if (record && record.passHash !== passHash) {
        return sendJson(res, 401, { ok: false, error: 'Неверный пароль или токен для этого логина.' });
      }

      if (action === 'pull') {
        return sendJson(res, 200, { ok: true, state: record ? record.state : null, updatedAt: record ? record.updatedAt : 0 });
      }

      if (body.state && typeof body.state === 'object') {
        const updatedAt = Number(body.state.updatedAt || Date.now());
        db[user] = {
          passHash,
          updatedAt,
          updatedIso: new Date().toISOString(),
          device: String(body.device || 'web').slice(0, 60),
          state: body.state
        };
        writeDb(db);
        return sendJson(res, 200, { ok: true, saved: true, updatedAt, state: body.state });
      }

      return sendJson(res, 200, { ok: true, state: record ? record.state : null, updatedAt: record ? record.updatedAt : 0 });
    } catch (err) {
      return sendJson(res, 400, { ok: false, error: 'Некорректный запрос синхронизации.' });
    }
  });
}

// Optional Telegram Bot Mini App launcher (activates automatically when TELEGRAM_BOT_TOKEN & PUBLIC_APP_URL are set)
function startTelegramBotIfConfigured() {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const appUrl = process.env.PUBLIC_APP_URL;
  if (!botToken || !appUrl) return;

  let offset = 0;
  const tgCall = (method, payload) => new Promise(resolve => {
    const data = Buffer.from(JSON.stringify(payload), 'utf8');
    const req = https.request({
      hostname: 'api.telegram.org',
      path: `/bot${botToken}/${method}`,
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': data.length }
    }, r => { r.resume(); r.on('end', resolve); });
    req.on('error', () => resolve());
    req.write(data);
    req.end();
  });

  tgCall('setChatMenuButton', {
    menu_button: { type: 'web_app', text: 'Испанский 🇪🇸', web_app: { url: appUrl } }
  });

  const poll = () => {
    https.get(`https://api.telegram.org/bot${botToken}/getUpdates?timeout=25&offset=${offset}`, res => {
      let buf = '';
      res.on('data', c => { buf += c; });
      res.on('end', async () => {
        try {
          const parsed = JSON.parse(buf);
          if (parsed.ok && Array.isArray(parsed.result)) {
            for (const upd of parsed.result) {
              offset = upd.update_id + 1;
              const chatId = upd.message?.chat?.id;
              if (chatId) {
                await tgCall('sendMessage', {
                  chat_id: chatId,
                  text: '¡Hola! Нажми кнопку ниже, чтобы открыть свой курс испанского языка Ruta:',
                  reply_markup: {
                    inline_keyboard: [[{ text: 'Открыть Ruta Español 🇪🇸', web_app: { url: appUrl } }]]
                  }
                });
              }
            }
          }
        } catch {}
        setTimeout(poll, 1500);
      });
    }).on('error', () => setTimeout(poll, 5000));
  };
  poll();
  console.log('Telegram Mini App bot polling active for', appUrl);
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  if (urlPath === '/api/sync') return handleSync(req, res);
  if (urlPath === '/healthz') return sendJson(res, 200, { ok: true });

  let rel = urlPath === '/' ? '/index.html' : urlPath;
  const safePath = path.resolve(ROOT, '.' + rel);
  if (!safePath.startsWith(ROOT)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Forbidden');
  }

  fs.readFile(safePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      return res.end('Not found');
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(safePath)] || 'application/octet-stream',
      'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
      'Pragma': 'no-cache',
      'Expires': '0',
      'Permissions-Policy': 'microphone=*'
    });
    res.end(data);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Ruta Español listening on http://${HOST}:${PORT}`);
  startTelegramBotIfConfigured();
});
