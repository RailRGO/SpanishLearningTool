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
const zlib = require('node:zlib');
const {promisify} = require('node:util');
const gzip = promisify(zlib.gzip);

const PORT = Number(process.env.PORT || 4173);
const HOST = process.env.HOST || '0.0.0.0';
const ROOT = __dirname;
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(ROOT, '.data'));
const DB_FILE = path.join(DATA_DIR, 'users.json');
const MASTER_TOKEN = process.env.SYNC_MASTER_TOKEN || '';
// Only browser assets are public. Never serve progress, Git metadata or server sources.
const PUBLIC_FILES = new Set([
  '/index.html', '/styles.css', '/app.js', '/sw.js', '/manifest.webmanifest',
  '/spanish-app/index.html', '/assets/course-data.js', '/assets/favicon.svg',
  '/assets/hola-illustration.svg', '/assets/icon-192.png', '/assets/icon-512.png',
  '/assets/fonts/manrope.ttf', '/assets/fonts/OFL.txt'
]);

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


// Cache only explicitly public, immutable file contents in memory. A stat signature
// invalidates the cache after a rebuild; progress and API responses never enter it.
const assetCache = new Map();
const versionedAssets = new Set(['/styles.css', '/app.js', '/assets/course-data.js']);
async function loadAsset(file) {
  const stat = await fs.promises.stat(file);
  if (!stat.isFile()) throw new Error('Not a file');
  const signature = `${stat.size}:${stat.mtimeMs}:${stat.ctimeMs}`;
  const existing = assetCache.get(file);
  if (existing?.signature === signature) return existing.promise;
  const entry = {signature};
  entry.promise = fs.promises.readFile(file).then(data => ({data, etag:'W/"' + crypto.createHash('sha256').update(data).digest('base64url') + '"', compressed:null}));
  assetCache.set(file, entry);
  try { return await entry.promise; }
  catch (err) { if (assetCache.get(file) === entry) assetCache.delete(file); throw err; }
}
function acceptsGzip(header) {
  return String(header || '').split(',').some(part => {
    const [coding, ...params] = part.trim().toLowerCase().split(';');
    if (coding.trim() !== 'gzip') return false;
    const q = params.map(p => p.trim()).find(p => p.startsWith('q='));
    return !q || Number(q.slice(2)) > 0;
  });
}

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, '{}', 'utf8');
}

function readDb() {
  ensureDb();
  // Fail closed if the store is corrupt instead of silently replacing existing data.
  const db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  if (!db || typeof db !== 'object' || Array.isArray(db)) throw new Error('Invalid sync database');
  return Object.assign(Object.create(null), db);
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

      let db;
      try { db = readDb(); }
      catch (err) { console.error('Sync storage error:', err.message); return sendJson(res, 500, {ok: false, error: 'Не удалось прочитать хранилище синхронизации.'}); }
      const record = Object.hasOwn(db, user) ? db[user] : null;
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
        try { writeDb(db); }
        catch (err) { console.error('Sync storage error:', err.message); return sendJson(res, 500, {ok: false, error: 'Не удалось сохранить данные синхронизации.'}); }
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
  let urlPath;
  try { urlPath = decodeURIComponent((req.url || '/').split('?')[0]); }
  catch { res.writeHead(400, {'Content-Type': 'text/plain; charset=utf-8'}); return res.end('Bad request'); }
  if (urlPath === '/api/sync') return handleSync(req, res);
  if (urlPath === '/healthz') return sendJson(res, 200, { ok: true });
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, {'Allow': 'GET, HEAD'}); return res.end('Method not allowed');
  }
  const rel = urlPath === '/' ? '/index.html' : urlPath;
  if (!PUBLIC_FILES.has(rel)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Not found');
  }
  const safePath = path.join(ROOT, rel);

  const query = new URLSearchParams((req.url || '').split('?').slice(1).join('?'));
  const versioned = versionedAssets.has(rel) && /^\d{8}v\d+$/.test(query.get('v') || '');
  const compressible = /\.(?:html|js|css|json|webmanifest|svg|ttf)$/.test(safePath);
  loadAsset(safePath).then(async asset => {
    const headers = {
      'Content-Type': MIME[path.extname(safePath)] || 'application/octet-stream',
      'Cache-Control': versioned ? 'public, max-age=31536000, immutable' : 'no-cache',
      'ETag': asset.etag,
      'Permissions-Policy': 'microphone=*',
      'Vary': 'Accept-Encoding'
    };
    const matches = String(req.headers['if-none-match'] || '').split(',').map(x => x.trim());
    if (matches.includes(asset.etag) || matches.includes('*')) { res.writeHead(304, headers); return res.end(); }
    let data = asset.data;
    if (compressible && data.length >= 1024 && acceptsGzip(req.headers['accept-encoding'])) {
      // The same promise serves concurrent requests; no compression happens on the event loop.
      if (!asset.compressed) asset.compressed = gzip(asset.data).catch(err => { asset.compressed = null; throw err; });
      try { data = await asset.compressed; headers['Content-Encoding'] = 'gzip'; }
      catch (err) { console.error('Asset compression failed:', err.message); }
    }
    headers['Content-Length'] = data.length;
    res.writeHead(200, headers);
    res.end(req.method === 'HEAD' ? undefined : data);
  }).catch(() => { res.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'}); res.end('Not found'); });
});

server.listen(PORT, HOST, () => {
  console.log(`Ruta Español listening on http://${HOST}:${server.address().port}`);
  startTelegramBotIfConfigured();
});
