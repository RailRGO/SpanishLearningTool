/**
 * Ruta Español — Облачная синхронизация через Google Таблицу (Бесплатно)
 *
 * Как подключить за 2 минуты:
 * 1. Создайте новую пустую Google Таблицу (https://sheets.new).
 * 2. В меню откройте: Расширения -> Apps Script.
 * 3. Удалите пустой код и вставьте этот файл целиком, нажмите значок дискеты (Сохранить).
 * 4. Нажмите «Начать развертывание» -> «Новое развертывание»:
 *    - Выберите тип: «Веб-приложение» (Web app)
 *    - Запуск от имени: «Меня» (Me)
 *    - У кого есть доступ: «Все» (Anyone) — не волнуйтесь, доступ защищён вашим паролем/токеном!
 * 5. Скопируйте полученный URL (заканчивается на /exec) и вставьте его в настройках синхронизации Ruta.
 */

function sha256Hex_(text) {
  var raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, text, Utilities.Charset.UTF_8);
  var out = '';
  for (var i = 0; i < raw.length; i++) {
    var b = (raw[i] < 0 ? raw[i] + 256 : raw[i]).toString(16);
    out += (b.length === 1 ? '0' : '') + b;
  }
  return out;
}

function ensureSheets_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var dash = ss.getSheetByName('Дашборд');
  if (!dash) {
    dash = ss.insertSheet('Дашборд');
    dash.appendRow(['Логин', 'Обновлено (UTC)', 'Урок / Старт', 'Уроков пройдено', 'Изучено слов', 'Опыт (XP)', 'Ударный режим (дней)', 'Устройство']);
    dash.getRange(1, 1, 1, 8).setFontWeight('bold');
  }
  var store = ss.getSheetByName('Хранилище');
  if (!store) {
    store = ss.insertSheet('Хранилище');
    store.appendRow(['user', 'pass_hash', 'updated_at', 'state_json']);
    store.getRange(1, 1, 1, 4).setFontWeight('bold');
  }
  return { dash: dash, store: store };
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonOut_({ ok: true, service: 'Ruta Google Sheets Sync', status: 'ready' });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var user = String(body.user || '').trim().toLowerCase().replace(/[^a-z0-9а-яё_.-]/gi, '').slice(0, 48);
    var token = String(body.token || '');
    var action = String(body.action || 'sync');

    if (!user || user.length < 2) return jsonOut_({ ok: false, error: 'Укажите логин (минимум 2 символа).' });
    if (!token || token.length < 4) return jsonOut_({ ok: false, error: 'Укажите пароль/токен (минимум 4 символа).' });

    var passHash = sha256Hex_('ruta:' + user + ':' + token);
    var sheets = ensureSheets_();
    var store = sheets.store;
    var dash = sheets.dash;

    var rows = store.getDataRange().getValues();
    var rowIndex = -1;
    var existing = null;

    for (var i = 1; i < rows.length; i++) {
      if (String(rows[i][0]) === user) {
        rowIndex = i + 1;
        existing = {
          passHash: String(rows[i][1] || ''),
          updatedAt: Number(rows[i][2] || 0),
          state: rows[i][3] ? JSON.parse(String(rows[i][3])) : null
        };
        break;
      }
    }

    if (existing && existing.passHash !== passHash) {
      return jsonOut_({ ok: false, error: 'Неверный пароль или токен для этого логина.' });
    }

    if (action === 'pull') {
      return jsonOut_({ ok: true, state: existing ? existing.state : null, updatedAt: existing ? existing.updatedAt : 0 });
    }

    if (body.state && typeof body.state === 'object') {
      var st = body.state;
      var nowTs = Number(st.updatedAt || Date.now());
      var rawJson = JSON.stringify(st);

      if (rowIndex === -1) {
        store.appendRow([user, passHash, nowTs, rawJson]);
      } else {
        store.getRange(rowIndex, 2, 1, 3).setValues([[passHash, nowTs, rawJson]]);
      }

      // Update human-readable dashboard row
      var dRows = dash.getDataRange().getValues();
      var dIdx = -1;
      for (var j = 1; j < dRows.length; j++) {
        if (String(dRows[j][0]) === user) { dIdx = j + 1; break; }
      }
      var summaryRow = [
        user,
        new Date().toISOString().replace('T', ' ').slice(0, 19),
        String(st.activeLesson || 'a1u1l1'),
        Array.isArray(st.completed) ? st.completed.length : 0,
        Array.isArray(st.known) ? st.known.length : 0,
        Number(st.xp || 0),
        Number(st.streak || 0),
        String(body.device || 'web').slice(0, 60)
      ];
      if (dIdx === -1) dash.appendRow(summaryRow);
      else dash.getRange(dIdx, 1, 1, 8).setValues([summaryRow]);

      return jsonOut_({ ok: true, saved: true, updatedAt: nowTs, state: st });
    }

    return jsonOut_({ ok: true, state: existing ? existing.state : null, updatedAt: existing ? existing.updatedAt : 0 });
  } catch (err) {
    return jsonOut_({ ok: false, error: 'Ошибка скрипта: ' + String(err.message || err) });
  } finally {
    lock.releaseLock();
  }
}
