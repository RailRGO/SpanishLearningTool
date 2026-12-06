/**
 * Cloudflare Pages Function: /api/sync
 * Для хранения между устройствами привяжите KV Namespace с именем переменной RUTA_KV
 * в настройках проекта Cloudflare Pages -> Settings -> Functions -> KV namespace bindings.
 * (Либо используйте режим синхронизации через Google Таблицу вообще без настройки KV!)
 */

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Cache-Control': 'no-store'
    }
  });
}

export async function onRequestOptions() {
  return jsonResponse({ ok: true });
}

export async function onRequestGet({ env }) {
  return jsonResponse({ ok: true, service: 'Ruta Cloudflare Sync', kvBound: Boolean(env.RUTA_KV) });
}

export async function onRequestPost({ request, env }) {
  if (!env.RUTA_KV) {
    return jsonResponse({
      ok: false,
      error: 'В Cloudflare Pages не привязан KV Namespace RUTA_KV (или переключите режим синхронизации на Google Таблицу).'
    }, 501);
  }
  try {
    const body = await request.json();
    const user = String(body.user || '').trim().toLowerCase().replace(/[^a-z0-9а-яё_.-]/gi, '').slice(0, 48);
    const token = String(body.token || '');
    const action = String(body.action || 'sync');

    if (!user || user.length < 2) return jsonResponse({ ok: false, error: 'Укажите логин (минимум 2 символа).' }, 400);
    if (!token || token.length < 4) return jsonResponse({ ok: false, error: 'Укажите пароль или токен (минимум 4 символа).' }, 400);

    const key = `user:${user}`;
    const rawExisting = await env.RUTA_KV.get(key);
    const existing = rawExisting ? JSON.parse(rawExisting) : null;
    const passHash = await sha256Hex(`ruta:${user}:${token}`);

    if (!existing && env.SYNC_MASTER_TOKEN && token !== env.SYNC_MASTER_TOKEN) {
      return jsonResponse({ ok: false, error: 'Неверный мастер-токен сервера.' }, 403);
    }
    if (existing && existing.passHash !== passHash) {
      return jsonResponse({ ok: false, error: 'Неверный пароль или токен для этого логина.' }, 401);
    }

    if (action === 'pull') {
      return jsonResponse({ ok: true, state: existing ? existing.state : null, updatedAt: existing ? existing.updatedAt : 0 });
    }

    if (body.state && typeof body.state === 'object') {
      const updatedAt = Number(body.state.updatedAt || Date.now());
      const record = { passHash, updatedAt, updatedIso: new Date().toISOString(), state: body.state };
      await env.RUTA_KV.put(key, JSON.stringify(record));
      return jsonResponse({ ok: true, saved: true, updatedAt, state: body.state });
    }

    return jsonResponse({ ok: true, state: existing ? existing.state : null, updatedAt: existing ? existing.updatedAt : 0 });
  } catch (err) {
    return jsonResponse({ ok: false, error: 'Ошибка запроса синхронизации.' }, 400);
  }
}
