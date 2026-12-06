'use strict';
(() => {
  const DATA = window.RUTA_DATA;
  const STORAGE_KEY = 'ruta_progress';
  const CLOUD_KEY = 'ruta_cloud_sync';
  const DAY = 86400000;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paths = {
    grid:'<rect x="3.5" y="3.5" width="6" height="6" rx="1.4"/><rect x="14.5" y="3.5" width="6" height="6" rx="1.4"/><rect x="3.5" y="14.5" width="6" height="6" rx="1.4"/><rect x="14.5" y="14.5" width="6" height="6" rx="1.4"/>',
    book:'<path d="M12 5.7C9.3 3.8 6.2 3.5 3 4.5v15c3.2-1 6.3-.7 9 1.2 2.7-1.9 5.8-2.2 9-1.2v-15c-3.2-1-6.3-.7-9 1.2Zm0 0v15"/>',
    cards:'<rect x="7" y="4" width="13" height="17" rx="2"/><path d="m5 18-2-1.2a2 2 0 0 1-.6-2.6L8 3.5A2 2 0 0 1 10.7 3L14 4M11 9h5m-5 4h5"/>',
    target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".7"/>',
    chart:'<path d="M4 20h17M7 15v-4m5 9V6m5 14v-8"/><path d="M3 4v16"/>',
    settings:'<path d="m9 4 .8-2h4.4l.8 2 2.5 1.4 2.2-.3L22 9l-1.5 1.8v2.8L22 15l-2.3 4-2.2-.4L15 20l-.8 2H9.8L9 20l-2.5-1.4-2.2.4L2 15l1.5-1.4v-2.8L2 9l2.3-3.9 2.2.3L9 4Z" transform="translate(2 2) scale(.83)"/><circle cx="12" cy="12" r="3"/>',
    right:'<path d="M4 12h15m-5-5 5 5-5 5"/>',left:'<path d="M20 12H5m5-5-5 5 5 5"/>',chevron:'<path d="m9 6 6 6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',
    clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',check:'<path d="m5 12 4.5 4.5L19 7"/>',checkCircle:'<circle cx="12" cy="12" r="8.5"/><path d="m8 12 2.8 2.8L16 9"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    shield:'<path d="m12 3 8 3v6c0 4.5-3 7.5-8 10-5-2.5-8-5.5-8-10V6l8-3Z"/><path d="m8.5 11.5 2.3 2.3 4.7-4.6"/>',flame:'<path d="M13 2c0 4-4 5-4 9 0 1.3.5 2 1.5 2.5C9 8 15 7 15 4c3.5 4 5 7 5 10a8 8 0 0 1-16 0c0-3 1.5-6 4-8-1 3 0 4 1 5"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4m0-15.6-1.4 1.4M5.6 18.4l-1.4 1.4"/>',
    volume:'<path d="m11 4-6 5H2v6h3l6 5V4Zm4 4a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',refresh:'<path d="M20 8V3l-3 3A8 8 0 0 0 4 10m0 6v5l3-3a8 8 0 0 0 13-4M20 3v5h-5M4 21v-5h5"/>',
    pen:'<path d="m15 4 5 5M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15l-1 5Z"/>',
    star:'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>',
    sparkles:'<path d="m12 3 2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Zm7-1v4m-2-2h4"/>',
    route:'<circle cx="6" cy="5" r="2"/><circle cx="18" cy="19" r="2"/><path d="M8 5h7a4 4 0 0 1 0 8H9a3 3 0 0 0 0 6h7"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',x:'<path d="m6 6 12 12M6 18 18 6"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.1"/>',download:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',upload:'<path d="M12 16V4m-4 4 4-4 4 4M4 16v4h16v-4"/>',
    leaf:'<path d="M5 20C2 5 12 3 21 3c0 9-2 19-16 17Zm0 0L16 9"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
    award:'<circle cx="12" cy="8" r="5"/><path d="m8 12-2 9 6-3 6 3-2-9"/>',message:'<path d="M20 16a2 2 0 0 1-2 2H9l-6 4V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v11ZM7 8h9m-9 5h6"/>',
    flip:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 9h6m-2-2 2 2-2 2m2 4H9m2-2-2 2 2 2"/>',
    headphones:'<path d="M4 14v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="12" width="4" height="8" rx="2"/><rect x="17" y="12" width="4" height="8" rx="2"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-13 4h2m4 0h2m-8 3h2"/>',
    cloud:'<path d="M17.5 19H7a4.5 4.5 0 0 1-.4-9A6 6 0 0 1 18 8.5a4 4 0 0 1-.5 10.5Z"/>',
    unlock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.7"/>',
    smartphone:'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    mic:'<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 10.5a7 7 0 0 0 14 0M12 17.5v4m-4 0h8"/>',
    play:'<polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/>',
    stop:'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor" stroke="none"/>',
    music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    film:'<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M7 4v16M17 4v16M2.5 9h4.5M2.5 15h4.5M17 9h4.5M17 15h4.5"/><polygon points="10.5 9.5 15 12 10.5 14.5" fill="currentColor" stroke="none"/>',
    smile:'<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5s1.5 2 3.5 2 3.5-2 3.5-2M9 9.5h.01M15 9.5h.01"/>',
    zap:'<polygon points="13 2 4 14 12 14 11 22 20 10 12 10 13 2"/>',
    eye:'<path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/>'
  };
  const iconCache = new Map();
  function icon(name, size = 20, cls = '') {
    const key = `${name}:${size}:${cls}`;
    if (!iconCache.has(key)) iconCache.set(key, `<svg width="${size}" height="${size}" class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.book}</svg>`);
    return iconCache.get(key);
  }
  const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const shuffleDistinct = a => {
    if (a.length < 2) return [...a];
    const b = shuffle(a);
    if (b.every((v, i) => v === a[i])) [b[0], b[1]] = [b[1], b[0]];
    return b;
  };
  const num = (v, min = 0, max = 1e8) => Number.isFinite(Number(v)) ? Math.min(max, Math.max(min, Number(v))) : min;
  const plural = (n, one, few, many) => n % 10 === 1 && n % 100 !== 11 ? one : (n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? few : many);
  const dayString = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const dateAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return dayString(d); };
  const lang = () => state.settings.lang || 'ru';
  const tr = (ru, en) => {
    const r = String(ru || en || ''), e = String(en || ru || ''), l = lang();
    if (l === 'en') return esc(e);
    if (l === 'both' && r.trim() !== e.trim()) return `<span class="tr-ru">${esc(r)}</span><span class="tr-en">${esc(e)}</span>`;
    return esc(r);
  };
  const trHTML = (ru, en) => {
    const r = String(ru || en || ''), e = String(en || ru || ''), l = lang();
    if (l === 'en') return e;
    if (l === 'both' && r.trim() !== e.trim()) return `<span class="tr-ru">${r}</span><span class="tr-en">${e}</span>`;
    return r;
  };
  const exType = e => e.type || 'choice';
  const normText = v => String(v ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[¿¡?!,.;:«»"']/g, ' ').replace(/\s+/g, ' ').trim();
  const normExact = v => String(v ?? '').toLowerCase().normalize('NFC').replace(/[¿¡?!,.;:«»"']/g, ' ').replace(/\s+/g, ' ').trim();
  function isCorrect(e, ans) {
    if (ans === null || ans === undefined) return false;
    const t = exType(e);
    if (t === 'type') { const normalizeAnswer = e.strictAccent ? normExact : normText; const acc = (e.accept || [e.answer]).map(normalizeAnswer); return acc.includes(normalizeAnswer(ans)); }
    if (t === 'order') return Array.isArray(ans) && ans.length === e.words.length && ans.map(i => e.words[i]).join(' ') === e.words.join(' ');
    if (t === 'match') return Array.isArray(ans) && ans.length === e.pairs.length && ans.every((v, i) => v === i);
    return ans === e.a;
  }
  function correctText(e) {
    const t = exType(e);
    if (t === 'type') return e.answer;
    if (t === 'order') return e.words.join(' ');
    if (t === 'match') return e.pairs.map(pr => `${pr.left} — ${pr.right}`).join('; ');
    return e.opts[e.a];
  }
  function isSpanishOption(opt, ex) {
    if (exType(ex) === 'listen') return false;
    const s = String(opt || '');
    if (/[а-яё]/i.test(s)) return false;
    if (/\b(the|would|could|should|meaning|means|rather|always|only)\b/i.test(s)) return false;
    return true;
  }
  function speakableCorrect(e) {
    const t = exType(e);
    if (t === 'type') return e.answer;
    if (t === 'order') return e.words.join(' ');
    if (t === 'match') return e.pairs.map(pr => pr.left).join('. ');
    if (t === 'listen') return e.audio || '';
    if (e.audio) return e.audio;
    const opt = e.opts?.[e.a] || '';
    if (isSpanishOption(opt, e)) return opt.replace(/\s*\+\s*participio/i, '');
    const quoted = String(e.q || '').match(/«([^»]+)»/);
    if (quoted && !/[а-яё]/i.test(quoted[1])) return quoted[1];
    return '';
  }
  function answerText(e, ans) {
    if (ans === null || ans === undefined) return '—';
    const t = exType(e);
    if (t === 'type') return String(ans);
    if (t === 'order') return Array.isArray(ans) ? ans.map(i => e.words[i]).join(' ') : '—';
    if (t === 'match') return Array.isArray(ans) ? ans.map((ri, li) => `${e.pairs[li].left} → ${e.pairs[ri] ? e.pairs[ri].right : '?'}`).join('; ') : '—';
    return e.opts[ans] || '—';
  }
  const speakBtn = (text, label) => text ? `<button type="button" class="speak-btn" data-action="speak" data-text="${esc(text)}" aria-label="${esc(label || ('Послушать: ' + text))}">${icon('volume', 14)}<span>Слушать</span></button>` : '';
  const TYPE_LABEL = {choice: 'Выбери вариант', listen: 'Аудирование', type: 'Напиши сам', order: 'Собери предложение', match: 'Сопоставь пары'};
  const ACCENT_CHARS = ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'];
  const DAILY_WORDS = [
    {es: 'despacio', ru: 'не спеша', en: 'slowly', ex: '«Poco a poco se va lejos.»', tr: 'Шаг за шагом можно далеко уйти.'},
    {es: 'ojalá', ru: 'хоть бы · дай бог', en: 'hopefully', ex: '«¡Ojalá haga buen tiempo mañana!»', tr: 'Хоть бы завтра была хорошая погода!'},
    {es: 'sobremesa', ru: 'тёплый разговор за столом после еды', en: 'table talk after a meal', ex: '«La mejor parte del domingo es la sobremesa.»', tr: 'Лучшая часть воскресенья — беседа за столом после обеда.'},
    {es: 'estrenar', ru: 'надеть или испытать впервые', en: 'to wear or use for the first time', ex: '«Hoy estreno mis zapatos nuevos.»', tr: 'Сегодня впервые надеваю новые туфли.'},
    {es: 'madrugar', ru: 'вставать ни свет ни заря', en: 'to wake up early', ex: '«Mañana tengo que madrugar.»', tr: 'Завтра мне нужно встать пораньше.'},
    {es: 'cariño', ru: 'нежность · теплота', en: 'affection · warmth', ex: '«Todo hecho con mucho cariño.»', tr: 'Всё сделано с большой теплотой.'},
    {es: 'tranquilo', ru: 'спокойный · не переживай', en: 'calm · take it easy', ex: '«Tranquilo, todo va a salir bien.»', tr: 'Спокойно, всё получится отлично.'}
  ];
  const langToggleHTML = () => `<div class="lang-toggle" role="group" aria-label="Язык объяснений"><span class="lang-toggle-label">Объяснения:</span><div class="lang-pill-group">${[['ru','RU'],['en','EN'],['both','RU+EN']].map(([v,t])=>`<button type="button" class="lang-btn ${lang()===v?'active':''}" data-action="set-lang" data-value="${v}" aria-pressed="${lang()===v}">${t}</button>`).join('')}</div></div>`;
  const dateFormatter = new Intl.DateTimeFormat('ru-RU', {weekday:'long', day:'numeric', month:'long'});
  const niceDate = () => { const s = dateFormatter.format(new Date()); return s[0].toUpperCase() + s.slice(1); };

  const flat = [];
  DATA.curriculum.forEach((lev, li) => lev.units.forEach((unit, ui) => unit.lessons.forEach((lesson, lei) => flat.push({index: flat.length, level: lev.level, li, ui, lei, unit, lesson}))));
  const byId = Object.assign(Object.create(null), Object.fromEntries(flat.map(f => [f.lesson.id, f])));
  const words = [];
  const wordMap = new Map();
  flat.forEach(f => (f.lesson.vocab || []).forEach(v => {
    if (!wordMap.has(v.es)) {
      const w = {...v, index: words.length, level: f.level, lessonIds: [f.lesson.id]};
      words.push(w);
      wordMap.set(v.es, w);
    } else wordMap.get(v.es).lessonIds.push(f.lesson.id);
  }));

  const LEVEL_NAMES = {A1:'Начальный', A2:'Базовый', B1:'Средний', B2:'Выше среднего', C1:'Продвинутый', C2:'Мастерство'};
  const TYPE_NAMES = {vocab:'Лексика', grammar:'Грамматика', dialog:'Диалог'};
  const PRONOUNS = ['yo', 'tú', 'él / ella / usted', 'nosotros/as', 'vosotros/as', 'ellos / ellas / ustedes'];
  const PRONOUN_SPEAK = ['yo', 'tú', 'él', 'nosotros', 'vosotros', 'ellos'];
  const TIMES = {presente:'Presente', preterito:'Pretérito', imperfecto:'Imperfecto', futuro:'Futuro simple'};
  const VERBS = {hablar:'hablar · говорить', comer:'comer · есть / обедать', vivir:'vivir · жить', hacer:'hacer · делать', tener:'tener · иметь', ser:'ser · быть', estar:'estar · находиться', ir:'ir · идти', venir:'venir · приходить', decir:'decir · сказать', salir:'salir · выходить', poner:'poner · класть', querer:'querer · хотеть', poder:'poder · мочь', estudiar:'estudiar · учиться'};
  let storageOK = true, initialMessage = '';

  function defaultState() {
    return {version:3, curriculumRevision:4, completed:[], xp:0, known:[], streak:0, lastDate:null, quizBest:{}, progress:{}, answerRewards:[], wordRewards:[], review:{}, reviewSession:null, practiceSession:null, practiceAwards:{}, activity:{}, notes:{}, completedAt:{}, settings:{goal:20, audio:true, voice:'es-ES', rate:.9, lang:'ru', freeNav:false}, startIndex:0, activeLesson:null, updatedAt:0};
  }
  const validOrder = (order, length) => Array.isArray(order) && order.length === length && new Set(order).size === length && order.every(x => Number.isInteger(x) && x >= 0 && x < length);

  function normalize(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error('Invalid progress file');
    const s = defaultState();
    s.completed = [...new Set((Array.isArray(raw.completed) ? raw.completed : []).filter(id => byId[id]))];
    s.known = [...new Set((Array.isArray(raw.known) ? raw.known : []).filter(w => typeof w === 'string' && w.length < 250))];
    s.xp = Math.floor(num(raw.xp));
    s.streak = Math.floor(num(raw.streak, 0, 36500));
    s.lastDate = typeof raw.lastDate === 'string' && /^\d{4}-\d\d-\d\d$/.test(raw.lastDate) ? raw.lastDate : null;
    // Before B1 expansion, a placement index referred to this fixed v7 sequence.
    // Preserve the chosen lesson (including B2–C2) rather than its old numeric offset.
    const oldTail = ['b1u1l1','b1u1l2','b1u2l1','b1u2l2','b1u3l1','b1u3l2','b1u4l1','b2u1l1','b2u1l2','b2u2l1','b2u2l2','b2u3l1','c1u1l1','c1u1l2','c1u2l1','c2u1l1','c2u2l1'];
    const savedIndex = Math.floor(num(raw.startIndex, 0, flat.length - 1));
    const v2Tail = ['b2u1l1','b2u1l2','b2u2l1','b2u2l2','b2u3l1','c1u1l1','c1u1l2','c1u2l1','c2u1l1','c2u2l1'];
    const v3Tail = ['c1u1l1','c1u1l2','c1u2l1','c2u1l1','c2u2l1'];
    const previousLessonId = raw.curriculumRevision === 3 && savedIndex >= 122 ? v3Tail[savedIndex - 122]
      : raw.curriculumRevision === 2 && savedIndex >= 90 ? v2Tail[savedIndex - 90]
      : ![2, 3, 4].includes(raw.curriculumRevision) && savedIndex >= 59 ? oldTail[savedIndex - 59] : null;
    s.startIndex = previousLessonId && byId[previousLessonId] ? byId[previousLessonId].index : savedIndex;
    s.activeLesson = byId[raw.activeLesson] ? raw.activeLesson : null;
    s.wordRewards = [...new Set([...(Array.isArray(raw.wordRewards) ? raw.wordRewards.filter(w => typeof w === 'string') : []), ...s.known])];
    s.answerRewards = [...new Set((Array.isArray(raw.answerRewards) ? raw.answerRewards : []).filter(k => typeof k === 'string' && k.length < 100))];
    if (raw.version !== 3) {
      s.completed.forEach(id => byId[id].lesson.exercises.forEach((e, i) => s.answerRewards.push(`${id}:${i}`)));
      s.answerRewards = [...new Set(s.answerRewards)];
    }
    for (const f of flat) {
      const id = f.lesson.id, old = raw.progress?.[id], es = f.lesson.exercises;
      if (old && typeof old === 'object') {
        const answers = es.map((e, i) => {
          const a = old.answers?.[i];
          const t = e.type || 'choice';
          if (t === 'type') return typeof a === 'string' && a.length < 200 ? a : null;
          if (t === 'order') return Array.isArray(a) && a.length === e.words.length && new Set(a).size === a.length && a.every(x => Number.isInteger(x) && x >= 0 && x < e.words.length) ? a : null;
          if (t === 'match') return Array.isArray(a) && a.length === e.pairs.length && new Set(a).size === a.length && a.every(x => Number.isInteger(x) && x >= 0 && x < e.pairs.length) ? a : null;
          return Number.isInteger(a) && a >= 0 && a < e.opts.length ? a : null;
        });
        s.progress[id] = {
          stage: ['theory', 'words', 'speak', 'practice', 'result'].includes(old.stage) ? old.stage : 'theory',
          answers,
          orders: es.map((e, i) => {
            const t = e.type || 'choice';
            if (t === 'type') return [];
            if (t === 'order') return validOrder(old.orders?.[i], e.words.length) ? old.orders[i] : shuffleDistinct(e.words.map((_, j) => j));
            if (t === 'match') return validOrder(old.orders?.[i], e.pairs.length) ? old.orders[i] : shuffleDistinct(e.pairs.map((_, j) => j));
            return validOrder(old.orders?.[i], e.opts.length) ? old.orders[i] : shuffle(e.opts.map((_, j) => j));
          }),
          question: Math.floor(num(old.question, 0, es.length - 1)),
          attempt: Math.floor(num(old.attempt, 0, 10000)),
          finalized: !!old.finalized && answers.every(a => a !== null),
          xpEarned: Math.floor(num(old.xpEarned, 0, es.length * 5 + 20)),
          reward: old.reward === 20 ? 20 : 0,
          wasCompleted: !!old.wasCompleted
        };
        if (s.progress[id].stage === 'result' && answers.some(a => a === null)) s.progress[id].stage = 'practice';
        const firstUnanswered = answers.findIndex(a => a === null);
        if (firstUnanswered >= 0 && s.progress[id].question > firstUnanswered) s.progress[id].question = firstUnanswered;
        if (firstUnanswered < 0 && ['practice', 'result'].includes(s.progress[id].stage)) s.progress[id].stage = 'result';
        if (s.progress[id].finalized && !s.completed.includes(id) && answers.reduce((n, a, i) => n + (isCorrect(es[i], a) ? 1 : 0), 0) >= Math.ceil(es.length * .6)) s.progress[id].finalized = false;
      }
      if (typeof raw.notes?.[id] === 'string') s.notes[id] = raw.notes[id].slice(0, 10000);
      if (typeof raw.completedAt?.[id] === 'string') s.completedAt[id] = raw.completedAt[id].slice(0, 30);
      if (Number.isFinite(raw.quizBest?.[id])) s.quizBest[id] = num(raw.quizBest[id], 0, 100);
    }
    words.forEach(w => {
      const r = raw.review?.[w.es];
      if (r && typeof r === 'object') s.review[w.es] = {due: num(r.due, 0, Date.now() + DAY * 3650), interval: num(r.interval, 0, 365), times: Math.floor(num(r.times, 0, 1e6))};
    });
    if (raw.reviewSession && Array.isArray(raw.reviewSession.deck)) {
      const deck = raw.reviewSession.deck.filter(w => wordMap.has(w)).slice(0, 100);
      if (deck.length) s.reviewSession = {deck, index: Math.floor(num(raw.reviewSession.index, 0, deck.length)), flipped: !!raw.reviewSession.flipped, good: Math.floor(num(raw.reviewSession.good, 0, deck.length)), again: Math.floor(num(raw.reviewSession.again, 0, deck.length))};
    }
    if (raw.practiceSession && ['quiz', 'conj'].includes(raw.practiceSession.kind)) {
      const p = raw.practiceSession;
      const items = (Array.isArray(p.items) ? p.items : []).slice(0, 20).filter(it =>
        it && typeof it === 'object' && (
          p.kind === 'quiz'
            ? Array.isArray(byId[it.lid]?.lesson.exercises[it.ei]?.opts)
            : Object.hasOwn(VERBS, it.verb) && Object.hasOwn(TIMES, it.time) && Number.isInteger(it.pi) && it.pi >= 0 && it.pi < 6
        )
      ).map(it => {
        if (p.kind === 'quiz') {
          const e = byId[it.lid].lesson.exercises[it.ei];
          return {lid: it.lid, ei: it.ei, order: validOrder(it.order, e.opts.length) ? it.order : e.opts.map((_, i) => i)};
        }
        const correct = DATA.conjugations[it.verb][it.time][it.pi];
        const valid = new Set(Object.values(DATA.conjugations[it.verb]).flat());
        let options = Array.isArray(it.options) ? [...new Set(it.options.filter(o => valid.has(o)))].slice(0, 4) : [];
        if (options.length !== 4 || !options.includes(correct)) options = shuffle([correct, ...shuffle([...valid].filter(v => v !== correct)).slice(0, 3)]);
        return {verb: it.verb, time: it.time, pi: it.pi, options};
      });
      if (items.length) {
        const answers = items.map((it, i) => Number.isInteger(p.answers?.[i]) && p.answers[i] >= 0 && p.answers[i] < 4 ? p.answers[i] : null);
        s.practiceSession = {kind: p.kind, items, answers, index: Math.floor(num(p.index, 0, items.length - 1)), finished: !!p.finished && answers.every(a => a !== null), reward: p.reward === 10 ? 10 : 0};
      }
    }
    if (raw.settings && typeof raw.settings === 'object') {
      s.settings.lang = ['ru', 'en', 'both'].includes(raw.settings.lang) ? raw.settings.lang : 'ru';
      s.settings.goal = [10, 15, 20, 30].includes(Number(raw.settings.goal)) ? Number(raw.settings.goal) : 20;
      s.settings.audio = raw.settings.audio !== false;
      s.settings.voice = raw.settings.voice === 'es-MX' ? 'es-MX' : 'es-ES';
      s.settings.rate = [.75, .9, 1].includes(Number(raw.settings.rate)) ? Number(raw.settings.rate) : .9;
      s.settings.freeNav = !!raw.settings.freeNav;
    }
    Object.entries(raw.activity || {}).slice(-400).forEach(([date, a]) => {
      if (/^\d{4}-\d\d-\d\d$/.test(date) && a && typeof a === 'object') {
        s.activity[date] = {seconds: num(a.seconds, 0, 86400), answers: Math.floor(num(a.answers)), lessons: Math.floor(num(a.lessons)), reviews: Math.floor(num(a.reviews)), practice: Math.floor(num(a.practice)), words: Math.floor(num(a.words))};
      }
    });
    Object.entries(raw.practiceAwards || {}).slice(-800).forEach(([k, v]) => { if (/^\d{4}-\d\d-\d\d:(quiz|conj|speak)$/.test(k) && v) s.practiceAwards[k] = true; });
    s.updatedAt = num(raw.updatedAt, 0, Date.now() + DAY);
    return s;
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      try { return normalize(JSON.parse(raw)); }
      catch (error) {
        try { localStorage.setItem('ruta_progress_unreadable_backup', raw); } catch (e) {}
        initialMessage = 'Старые данные повреждены. Исходная копия сохранена отдельно; приложение готово к работе.';
        return defaultState();
      }
    } catch (error) {
      storageOK = false;
      initialMessage = 'Браузер запретил сохранение. Прогресс работает до закрытия страницы; можно скачать резервную копию.';
      return defaultState();
    }
  }

  function loadCloud() {
    const def = {enabled:false, mode:'sheets', url:'', user:'', token:'', auto:true, lastSync:0};
    try {
      const raw = JSON.parse(localStorage.getItem(CLOUD_KEY) || 'null');
      if (!raw || typeof raw !== 'object') return def;
      return {
        enabled: !!raw.enabled && !!raw.user && !!raw.token,
        mode: raw.mode === 'server' ? 'server' : 'sheets',
        url: String(raw.url || '').trim().slice(0, 500),
        user: String(raw.user || '').trim().toLowerCase().slice(0, 48),
        token: String(raw.token || '').slice(0, 200),
        auto: raw.auto !== false,
        lastSync: num(raw.lastSync, 0, Date.now() + DAY)
      };
    } catch { return def; }
  }
  function saveCloud() { try { localStorage.setItem(CLOUD_KEY, JSON.stringify(cloud)); } catch {} if (routeReady) renderChrome(); }

  let state = load();
  let cloud = loadCloud();
  let syncBusy = false, syncError = '', syncTimer = null, deferredInstallPrompt = null;
  const ui = {route:{name:'home'}, vocabQuery:'', vocabLevel:'available', vocabStatus:'all', vocabPage:0, openModules:new Set(), closedModules:new Set(), placement:null, pendingImport:null, conjVerb:'hablar', conjTime:'presente', _qKey:null, orderDraft:[], matchDraft:[], matchSel:null, matchSelRight:null, typeDraft:'', visualTab:{}, trapAns:{}, trapRevealAll:new Set(), mediaReveal:new Set(), reelSub:'both', reelPlaying:null, reelLine:-1, theoryFocus:false, theoryStep:{}, speakResults:{}, speakListening:null, speakInterim:'', speakAudioUrl:{}, speakRecording:null, speakFilter:null, speakPage:0, mediaFilter:'all', mediaPage:0};
  let lastInteraction = Date.now(), routeReady = false, saveWarningShown = false;

  function mergeStates(localRaw, remoteRaw) {
    const a = normalize(localRaw), b = normalize(remoteRaw);
    const newer = (b.updatedAt || 0) > (a.updatedAt || 0) ? b : a;
    const older = newer === b ? a : b;
    const m = normalize(newer);
    const doneSet = new Set([...a.completed, ...b.completed]);
    m.completed = flat.map(f => f.lesson.id).filter(id => doneSet.has(id));
    m.known = [...new Set([...a.known, ...b.known])];
    m.wordRewards = [...new Set([...a.wordRewards, ...b.wordRewards, ...m.known])];
    m.answerRewards = [...new Set([...a.answerRewards, ...b.answerRewards])];
    const minXP = m.answerRewards.length * 5 + m.wordRewards.length * 2 + m.completed.length * 20;
    m.xp = Math.max(a.xp, b.xp, minXP);
    for (const f of flat) {
      const id = f.lesson.id;
      const pa = a.progress[id], pb = b.progress[id];
      if (pa && pb) {
        const ca = pa.answers.filter(x => x !== null).length, cb = pb.answers.filter(x => x !== null).length;
        m.progress[id] = pb.finalized && !pa.finalized ? pb : pa.finalized && !pb.finalized ? pa : cb > ca ? pb : ca > cb ? pa : newer.progress[id] || older.progress[id];
      } else m.progress[id] = pa || pb;
      if (!m.notes[id] && older.notes[id]) m.notes[id] = older.notes[id];
      if (!m.completedAt[id] && older.completedAt[id]) m.completedAt[id] = older.completedAt[id];
      if ((older.quizBest[id] || 0) > (m.quizBest[id] || 0)) m.quizBest[id] = older.quizBest[id];
    }
    words.forEach(w => {
      const ra = a.review[w.es], rb = b.review[w.es];
      if (ra && rb) m.review[w.es] = (rb.times || 0) > (ra.times || 0) ? rb : ra;
      else if (ra || rb) m.review[w.es] = ra || rb;
    });
    const dates = new Set([...Object.keys(a.activity), ...Object.keys(b.activity)]);
    dates.forEach(d => {
      const x = a.activity[d] || {}, y = b.activity[d] || {};
      m.activity[d] = {
        seconds: Math.max(x.seconds || 0, y.seconds || 0),
        answers: Math.max(x.answers || 0, y.answers || 0),
        lessons: Math.max(x.lessons || 0, y.lessons || 0),
        reviews: Math.max(x.reviews || 0, y.reviews || 0),
        practice: Math.max(x.practice || 0, y.practice || 0),
        words: Math.max(x.words || 0, y.words || 0)
      };
    });
    Object.assign(m.practiceAwards, older.practiceAwards, newer.practiceAwards);
    if (a.lastDate && b.lastDate) {
      m.lastDate = a.lastDate >= b.lastDate ? a.lastDate : b.lastDate;
      m.streak = a.lastDate === b.lastDate ? Math.max(a.streak, b.streak) : (m.lastDate === a.lastDate ? a.streak : b.streak);
    } else {
      m.lastDate = a.lastDate || b.lastDate;
      m.streak = Math.max(a.streak, b.streak);
    }
    m.updatedAt = Date.now();
    return m;
  }

  function syncEndpoint() {
    if (cloud.mode === 'sheets') return cloud.url;
    return cloud.url || '/api/sync';
  }
  async function cloudCall(action, payloadState = null) {
    const endpoint = syncEndpoint();
    if (!endpoint) throw new Error('Не указан адрес синхронизации.');
    const body = JSON.stringify({
      action,
      user: cloud.user,
      token: cloud.token,
      device: /Mobile|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'mobile' : 'desktop',
      state: payloadState
    });
    // Use text/plain for Google Apps Script so browser skips CORS preflight OPTIONS and follows redirect cleanly
    const isSheets = cloud.mode === 'sheets' || /script\.google\.com/i.test(endpoint);
    const res = await fetch(endpoint, {
      method: 'POST',
      redirect: 'follow',
      headers: {'Content-Type': isSheets ? 'text/plain;charset=utf-8' : 'application/json'},
      body
    });
    const data = await res.json().catch(() => null);
    if (!data || !data.ok) throw new Error(data?.error || `Ошибка сервера (${res.status})`);
    return data;
  }
  async function syncNow({silent = false, pullOnly = false} = {}) {
    if (!cloud.user || !cloud.token || (cloud.mode === 'sheets' && !cloud.url)) {
      if (!silent) toast('Заполни логин, пароль и адрес синхронизации.', true);
      return false;
    }
    if (syncBusy) return false;
    syncBusy = true;
    syncError = '';
    if (routeReady) renderChrome();
    try {
      const pulled = await cloudCall('pull');
      if (pulled.state && typeof pulled.state === 'object') {
        state = mergeStates(state, pulled.state);
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
      }
      if (!pullOnly) {
        await cloudCall('push', state);
      }
      cloud.enabled = true;
      cloud.lastSync = Date.now();
      saveCloud();
      syncBusy = false;
      syncError = '';
      if (routeReady) render({preserveScroll: true});
      if (!silent) toast(`Синхронизировано с облаком (${cloud.user})!`);
      return true;
    } catch (err) {
      syncBusy = false;
      syncError = String(err?.message || 'Нет связи с облаком');
      if (routeReady) renderChrome();
      if (!silent) toast(syncError, true);
      return false;
    }
  }
  function scheduleSync() {
    if (!cloud.enabled || !cloud.auto || !routeReady) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => { if (navigator.onLine !== false) syncNow({silent: true}); }, 1600);
  }

  /* ---------- Flicker-free DOM patching ---------- */
  const lastHTML = new WeakMap();
  function setHTML(el, html) {
    if (!el) return;
    if (lastHTML.get(el) === html) return;
    lastHTML.set(el, html);
    el.innerHTML = html;
  }
  function syncAttrs(from, to) {
    for (const a of [...to.attributes]) if (!from.hasAttribute(a.name)) to.removeAttribute(a.name);
    for (const a of from.attributes) if (to.getAttribute(a.name) !== a.value) to.setAttribute(a.name, a.value);
  }
  function sameNode(a, b) {
    if (a.nodeType !== b.nodeType) return false;
    if (a.nodeType !== 1) return true;
    if (a.nodeName !== b.nodeName) return false;
    if ((a.id || '') !== (b.id || '')) return false;
    const ka = a.getAttribute('data-key'), kb = b.getAttribute('data-key');
    return ka === kb;
  }
  function morphChildren(target, source) {
    const src = [...source.childNodes];
    let cur = target.firstChild;
    for (const n of src) {
      if (cur && sameNode(cur, n)) {
        morphNode(cur, n);
        cur = cur.nextSibling;
      } else {
        const fresh = document.importNode(n, true);
        target.insertBefore(fresh, cur);
      }
    }
    while (cur) { const nx = cur.nextSibling; target.removeChild(cur); cur = nx; }
  }
  function morphNode(target, source) {
    if (target.nodeType === 3 || target.nodeType === 8) {
      if (target.nodeValue !== source.nodeValue) target.nodeValue = source.nodeValue;
      return;
    }
    // Native subtree equality skips unchanged decoration while preserving live form values.
    if (target.isEqualNode(source) && !target.matches('input, select, textarea') && !target.querySelector('input, select, textarea')) return;
    syncAttrs(source, target);
    const tag = target.nodeName;
    if (tag === 'TEXTAREA') {
      if (document.activeElement !== target && target.value !== source.value) target.value = source.value;
      return;
    }
    morphChildren(target, source);
    if (tag === 'INPUT') {
      if (document.activeElement !== target && target.type !== 'file' && target.value !== (source.getAttribute('value') ?? '')) target.value = source.getAttribute('value') ?? '';
      if ('checked' in target) target.checked = source.hasAttribute('checked');
      target.disabled = source.hasAttribute('disabled');
    } else if (tag === 'SELECT') {
      const opt = source.querySelector('option[selected]');
      if (opt && target.value !== opt.value) target.value = opt.value;
    } else if (tag === 'BUTTON') {
      target.disabled = source.hasAttribute('disabled');
    } else if (tag === 'DETAILS') {
      target.open = source.hasAttribute('open');
    }
  }
  function morphHTML(el, html) {
    const tpl = document.createElement('template');
    tpl.innerHTML = html;
    morphChildren(el, tpl.content);
  }
  let pageRouteKey = '';
  const routeKey = () => JSON.stringify([ui.route.name, ui.route.id || '', ui.route.mode || '', ui.route.level || '']);
  function installPagePatcher() {
    const page = document.getElementById('page');
    if (!page || page.__patched) return;
    const desc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    Object.defineProperty(page, 'innerHTML', {
      configurable: true,
      get() { return desc.get.call(this); },
      set(html) {
        const key = routeKey();
        if (key === pageRouteKey && this.firstChild) {
          try { morphHTML(this, String(html)); return; } catch (err) { console.warn('Ruta morph fallback', err); }
        }
        pageRouteKey = key;
        desc.set.call(this, html);
      }
    });
    page.__patched = true;
  }
  function revealQuestion() {
    const target = document.querySelector('#lesson-content .practice-question, .practice-player .practice-question, #lesson-content');
    if (!target) return;
    const top = target.getBoundingClientRect().top;
    const header = window.innerWidth <= 1060 ? 72 : 20;
    if (top < header || top > window.innerHeight * .6) {
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      try { window.scrollTo({top: Math.max(0, window.scrollY + top - header - 12), behavior: reduce ? 'auto' : 'smooth'}); } catch { window.scrollTo(0, Math.max(0, window.scrollY + top - header - 12)); }
    }
  }
  function resetDrafts() { ui._qKey = null; ui.orderDraft = []; ui.matchDraft = []; ui.matchSel = null; ui.matchSelRight = null; ui.typeDraft = ''; }
  // Arrays remain the serialized source of truth. Rebuild indexes on replacement or length change.
  let completedArray, completedCount = -1, completedSet, knownArray, knownCount = -1, knownSet;
  let nextForSet, nextForStart = -1, nextCached = 0;
  function completedIndex() {
    if (completedArray !== state.completed || completedCount !== state.completed.length) {
      completedArray = state.completed; completedCount = completedArray.length; completedSet = new Set(completedArray);
    }
    return completedSet;
  }
  function knownIndex() {
    if (knownArray !== state.known || knownCount !== state.known.length) {
      knownArray = state.known; knownCount = knownArray.length; knownSet = new Set(knownArray);
    }
    return knownSet;
  }
  function isDone(id) { return completedIndex().has(id); }
  function nextIndex() {
    const done = completedIndex();
    if (nextForSet !== done || nextForStart !== state.startIndex) {
      nextForSet = done; nextForStart = state.startIndex;
      let i = state.startIndex; while (i < flat.length && done.has(flat[i].lesson.id)) i++;
      nextCached = i;
    }
    return nextCached;
  }
  function isUnlocked(i) { return !!flat[i] && (!!state.settings.freeNav || isDone(flat[i].lesson.id) || i <= state.startIndex || isDone(flat[i - 1]?.lesson.id)); }
  function currentLevel() { return flat[Math.min(nextIndex(), flat.length - 1)].level; }
  function streak() { return state.lastDate === dayString() || state.lastDate === dateAgo(1) ? state.streak : 0; }
  function todayActivity() { return state.activity[dayString()] || {seconds:0, answers:0, lessons:0, reviews:0, practice:0, words:0}; }
  function touchActivity(kind) {
    const today = dayString();
    if (state.lastDate !== today) { state.streak = state.lastDate === dateAgo(1) ? state.streak + 1 : 1; state.lastDate = today; }
    const a = state.activity[today] ||= {seconds:0, answers:0, lessons:0, reviews:0, practice:0, words:0};
    if (kind && kind in a) a[kind]++;
  }
  function save(skipCloud = false) {
    state.updatedAt = Date.now();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); storageOK = true; }
    catch (error) { storageOK = false; if (!saveWarningShown) { saveWarningShown = true; toast('Не удалось сохранить в браузере. Скачай копию в настройках.', true); } }
    if (routeReady) renderChrome();
    if (!skipCloud) scheduleSync();
  }
  function toast(message, error = false) {
    const region = $('#toast-region');
    if (!region) return;
    const t = document.createElement('div');
    t.className = `toast${error ? ' error' : ''}`;
    t.innerHTML = icon(error ? 'info' : 'checkCircle', 17) + `<span>${esc(message)}</span>`;
    region.replaceChildren(t);
    setTimeout(() => t.remove(), error ? 6500 : 3500);
  }
  function renderChrome() {
    const route = ui.route.name, level = currentLevel(), lvlCount = flat.filter(x => x.level === level).length;
    const links = [['home','grid','Обзор'], ['course','book','Мой курс'], ['vocab','cards','Словарь'], ['practice','target','Практика'], ['progress','chart','Мой прогресс']];
    setHTML($('#main-nav'), links.map(([name, ic, label]) => {
      const active = route === name || (route === 'lesson' && name === 'course') || (route === 'review' && name === 'vocab');
      return `<a class="nav-link ${active ? 'active' : ''}" href="#/${name}${name === 'course' ? '/' + level : ''}" ${active ? 'aria-current="page"' : ''}>${icon(ic, 20)}<span>${label}</span>${name === 'course' ? `<span class="nav-badge">${level} · ${lvlCount}</span>` : name === 'vocab' && state.known.length ? `<span class="nav-count">${state.known.length}</span>` : ''}</a>`;
    }).join(''));
    const mobileNav = $('#mobile-bottom-nav');
    if (mobileNav) {
      const mLinks = [['home','grid','Обзор'], ['course','book','Курс'], ['vocab','cards','Словарь'], ['practice','target','Практика'], ['progress','chart','Прогресс']];
      setHTML(mobileNav, mLinks.map(([name, ic, label]) => {
        const active = route === name || (route === 'lesson' && name === 'course') || (route === 'review' && name === 'vocab');
        return `<a class="mobile-tab ${active ? 'active' : ''}" href="#/${name}${name === 'course' ? '/' + level : ''}" ${active ? 'aria-current="page"' : ''}>${icon(ic, 20)}<span>${label}</span></a>`;
      }).join(''));
    }
    const names = {home:'Обзор', course:'Мой курс', lesson:'Мой курс', vocab:'Словарь', review:'Повторение', practice:'Практика', progress:'Мой прогресс', notfound:'Страница не найдена'};
    setHTML($('#breadcrumbs'), `<span class="crumb-parent">Моё обучение</span>${icon('chevron', 13, 'crumb-separator')}<span class="crumb-current">${names[route] || 'Обзор'}</span>${route === 'lesson' ? `${icon('chevron', 13)}<span class="crumb-level">${byId[ui.route.id]?.level || 'A1'}</span>` : ''}`);
    const status = $('#save-status');
    let text;
    if (!storageOK) text = `${icon('info', 14)}<span>Нет сохранения</span>`;
    else if (syncBusy) text = `${icon('refresh', 14, 'spin-icon')}<span>Синхронизация…</span>`;
    else if (cloud.enabled && syncError) text = `${icon('cloud', 14)}<span>Офлайн · ${esc(cloud.user)}</span>`;
    else if (cloud.enabled) text = `${icon('cloud', 14)}<span>Облако · ${esc(cloud.user)}</span>`;
    else text = `${icon('cloud', 14)}<span>Синхронизация</span>`;
    setHTML(status, text);
    status.classList.toggle('warning', !storageOK);
    status.classList.toggle('synced', storageOK && cloud.enabled && !syncError);
    const syncBtn = $('#sync-btn');
    if (syncBtn) setHTML(syncBtn, icon('cloud', 19) + `<span>${cloud.enabled ? `Облако (${esc(cloud.user)})` : 'Синхронизация'}</span>`);
    const avatar = $('.avatar');
    if (avatar) setHTML(avatar, `${esc((cloud.user ? cloud.user[0] : 'Я').toUpperCase())}<span></span>`);
    const xpEl = $('#xp-badge');
    if (xpEl) setHTML(xpEl, `${icon('star', 15)}<span>${state.xp} XP</span>`);
    const n = streak();
    setHTML($('#streak-badge'), `${icon('flame', 16)}<span>${n} ${plural(n, 'день', 'дня', 'дней')}</span>`);
    setHTML($('#settings-btn'), icon('settings', 19) + '<span>Настройки</span>');
    setHTML($('.mobile-menu'), icon('menu', 21));
    $('.mobile-menu').setAttribute('aria-expanded', String(document.body.classList.contains('menu-open')));
    const ttl = `${names[route] || 'Ruta'} — Ruta · Испанский шаг за шагом`; if (document.title !== ttl) document.title = ttl;
    $('.course-switch').href = `#/course/${level}`;
  }
  function routeFromHash() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const name = parts[0] || 'home';
    if (['home', 'progress', 'review'].includes(name)) return {name};
    if (name === 'course') return {name, level: DATA.levels.some(l => l.code === parts[1]) ? parts[1] : currentLevel()};
    if (name === 'lesson') return {name, id: parts[1]};
    if (name === 'vocab') return {name};
    if (name === 'practice') return {name, mode: ['quiz', 'conj', 'speak', 'media', 'shakira'].includes(parts[1]) ? parts[1] : null};
    return {name: 'notfound'};
  }
  function navigate(path) {
    closeMenu();
    const hash = '#/' + path.replace(/^\/?/, '');
    if (location.hash === hash) { ui.route = routeFromHash(); render(); window.scrollTo(0, 0); }
    else location.hash = hash;
  }
  function closeMenu() { document.body.classList.remove('menu-open'); $('.mobile-menu')?.setAttribute('aria-expanded', 'false'); }
  function render(options = {}) {
    const y = window.scrollY;
    try {
      renderChrome();
      const r = ui.route;
      if (r.name === 'home') renderHome();
      else if (r.name === 'course') renderCourse(r.level);
      else if (r.name === 'lesson') renderLesson(r.id);
      else if (r.name === 'vocab') renderVocab();
      else if (r.name === 'review') renderReview();
      else if (r.name === 'practice') renderPractice(r.mode);
      else if (r.name === 'progress') renderProgress();
      else renderNotFound();
    } catch (error) {
      console.error('Ruta rendering error', error);
      $('#page').innerHTML = `<div class="empty-state"><h2>Вернёмся к маршруту</h2><p>Сохранённый прогресс остаётся на устройстве. Можно открыть обзор и продолжить с последнего завершённого шага.</p><button class="btn btn-primary" data-action="home">Открыть обзор ${icon('right', 16)}</button></div>`;
    }
    if (options.preserveScroll) window.scrollTo(0, y);
  }
  function progressBar(pct) { return `<div class="progress-track" role="progressbar" aria-label="Прогресс" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="width:${Math.max(0, Math.min(100, pct))}%"></div></div>`; }
  function pageHeading(title, description, action = '') { return `<div class="page-heading"><div><h1>${title}</h1><p>${description}</p></div>${action}</div>`; }
  function availableWords() { const ci = nextIndex(); return words.filter(w => w.lessonIds.some(id => isDone(id) || byId[id].index <= state.startIndex || byId[id].index === ci)); }
  function dueWords() { return words.filter(w => w.lessonIds.some(id => isDone(id) || byId[id].index < state.startIndex) && (!state.review[w.es] || state.review[w.es].due <= Date.now())); }
  function lessonRow(f, compact = false) {
    const done = isDone(f.lesson.id), unlocked = isUnlocked(f.index), current = f.index === nextIndex(), session = state.progress[f.lesson.id], started = !!session && !session.finalized;
    const action = done ? 'Повторить' : started ? 'Продолжить' : 'Начать';
    return `<div class="route-lesson ${done ? 'done' : current ? 'current' : !unlocked ? 'locked' : ''}" data-lesson-row="${f.lesson.id}"><span class="route-node">${done ? icon('check', 16) : unlocked ? String(f.lei + 1).padStart(2, '0') : icon('lock', 13)}</span><div class="route-lesson-info"><h4>${esc(f.lesson.title)}</h4><div class="route-meta"><span>${f.lesson.time}</span><span>·</span><span>${TYPE_NAMES[f.lesson.type] || 'Урок'}</span>${current ? `<span>·</span><span class="status-current">${started ? 'Ты остановился здесь' : 'Твой следующий шаг'}</span>` : !unlocked && !compact ? `<span>· По очереди или включи свободный доступ</span>` : ''}</div></div>${unlocked ? `<button class="btn ${current ? 'btn-primary' : 'btn-secondary'} btn-small" data-action="open-lesson" data-id="${f.lesson.id}" ${done ? 'data-review="true"' : ''} aria-label="${action}: ${esc(f.lesson.title)}">${action}${current ? icon('right', 13) : ''}</button>` : `<button type="button" class="route-lock" data-action="toggle-free-nav" title="Нажми, чтобы открыть свободный доступ ко всем урокам">${icon('lock', 15)}</button>`}</div>`;
  }

  function renderHome() {
    const ci = nextIndex(), finished = ci >= flat.length, f = flat[Math.min(ci, flat.length - 1)], meta = DATA.levels.find(l => l.code === f.level);
    const levelCurriculum = DATA.curriculum.find(c => c.level === f.level) || DATA.curriculum[0];
    const levelLessons = flat.filter(x => x.level === f.level), done = levelLessons.filter(x => isDone(x.lesson.id)).length, session = state.progress[f.lesson.id];
    const stage = session?.stage, started = !!session && !session.finalized;
    const currentNumber = levelLessons.findIndex(x => x.lesson.id === f.lesson.id) + 1;
    let title = ci === 0 ? 'Испанский начинается <br>с ¡hola!' : ci === 1 ? 'Познакомимся <br>по-испански?' : esc(f.lesson.title);
    if (finished) title = state.completed.length === flat.length ? 'Маршрут пройден.<br>Продолжай говорить!' : 'Выбранные темы пройдены.<br>Продолжай практику!';
    const due = dueWords(), available = availableWords(), reviewCount = due.length || (!state.completed.length ? Math.min(available.length, 20) : available.filter(w => !knownIndex().has(w.es) && !state.review[w.es]).length);
    const moduleLessons = flat.filter(x => x.unit.id === f.unit.id), moduleDone = moduleLessons.filter(x => isDone(x.lesson.id)).length;
    const nextUnit = flat.find(x => x.index > f.index && x.unit.id !== f.unit.id);
    const dailyWord = DAILY_WORDS[Math.floor(Date.now() / DAY) % DAILY_WORDS.length];

    $('#page').innerHTML = `${pageHeading(`¡Hola! Продолжим? <span class="heading-sun">${icon('sun', 28)}</span>`, 'Маленькие шаги. Понятный план. Твой испанский.', `<button class="goal-label" data-action="settings">${icon('target', 15)} Твоя цель <strong>${state.settings.goal} мин в день</strong></button>`)}
    <div class="home-quick-bar" role="region" aria-label="Быстрые действия">
      <a class="btn btn-secondary btn-small" href="#/course/${f.level}">${icon('book', 15)}Все ${levelLessons.length} ${plural(levelLessons.length, 'урок', 'урока', 'уроков')} ${f.level} (${levelCurriculum.units.length} модулей)</a>
      <button type="button" class="btn ${state.settings.freeNav ? 'btn-primary' : 'btn-secondary'} btn-small" data-action="toggle-free-nav">${icon('unlock', 15)}${state.settings.freeNav ? 'Все уроки открыты' : 'Открыть доступ ко всем урокам'}</button>
      <a class="btn btn-secondary btn-small" href="#/practice/speak">${icon('mic', 15)}Говорение и произношение</a>
      <a class="btn btn-secondary btn-small" href="#/practice/media">${icon('music', 15)}Песни, мемы и сценки</a>
      <button type="button" class="btn btn-secondary btn-small" data-action="sync-modal">${icon('cloud', 15)}${cloud.enabled ? `Облако: ${esc(cloud.user)}` : 'Синхронизация'}</button>
    </div>
    <div class="dashboard-grid"><div class="dashboard-left">
      <section class="continue-card ${finished ? 'all-complete' : ''}" aria-label="Продолжить обучение"><div class="hero-content"><div class="eyebrow">${finished ? 'ТЕКУЩИЙ МАРШРУТ ЗАВЕРШЁН' : 'ТВОЙ СЛЕДУЮЩИЙ ШАГ'}</div><div class="hero-level"><span class="small-badge">${f.level} · ${LEVEL_NAMES[f.level]}</span><span>${finished ? `${state.completed.length} из ${flat.length} уроков пройдено` : `Модуль ${f.ui + 1} · Урок ${currentNumber} из ${levelLessons.length}`}</span></div><h2>${title}</h2><p class="hero-description">${finished ? 'Теперь закрепляй материал в практике и реальных разговорах.' : ci < 2 ? esc(f.lesson.title) : esc(f.lesson.goal)}</p><div class="lesson-meta"><span>${icon('clock', 14)}${f.lesson.time}</span><span>${icon('cards', 14)}${f.lesson.vocab.length} ${plural(f.lesson.vocab.length, 'слово', 'слова', 'слов')}</span><span>${icon('checkCircle', 14)}${f.lesson.exercises.length} ${plural(f.lesson.exercises.length, 'задание', 'задания', 'заданий')}</span></div><button class="btn btn-primary hero-cta" data-action="${finished ? 'practice' : 'open-lesson'}" data-id="${f.lesson.id}">${finished ? 'Закрепить знания' : started ? 'Продолжить урок' : state.completed.length ? 'К следующему уроку' : 'Начать урок'} ${icon('right', 17)}</button><div class="hero-footnote">${icon('shield', 13)}${started ? `Продолжим с ${stage === 'words' ? 'новых слов' : stage === 'practice' ? 'упражнения ' + (session.question + 1) : 'теории'}` : 'Каждый шаг сохраняется автоматически'}</div></div><img class="hero-art" src="assets/hola-illustration.svg" width="360" height="310" alt="Солнечная испанская арка, растения и приветствие ¡Hola!"></section>
      <div class="section-heading"><h2>Все ${levelCurriculum.units.length} модулей ${f.level} · ${levelLessons.length} ${plural(levelLessons.length, 'урок', 'урока', 'уроков')}</h2><a class="text-link" href="#/course/${f.level}">Развернуть весь список ${icon('right', 14)}</a></div>
      <div class="home-modules-grid">${levelCurriculum.units.map((u, idx) => {
        const uEntries = levelLessons.filter(x => x.unit.id === u.id), uDone = uEntries.filter(x => isDone(x.lesson.id)).length, activeMod = u.id === f.unit.id;
        return `<button type="button" class="home-module-tile ${activeMod ? 'is-active' : ''} ${uDone === uEntries.length ? 'is-done' : ''}" data-action="jump-module" data-level="${f.level}" data-module="${u.id}"><div class="home-module-top"><span class="home-module-num">${uDone === uEntries.length ? icon('check', 14) : String(idx + 1).padStart(2, '0')}</span><span class="home-module-count">${uDone}/${uEntries.length} ${plural(uEntries.length, 'урок', 'урока', 'уроков')}</span></div><h4>${esc(u.title)}</h4><p>${esc(u.lessons.map(l => l.title).join(' · '))}</p></button>`;
      }).join('')}</div>
      <section class="level-summary" aria-label="Прогресс текущего уровня"><div class="level-summary-top"><span class="level-badge">${f.level}</span><div class="level-summary-text"><h3>${f.level} · ${meta.name}${meta.hours ? ` · ${esc(meta.hours)}` : ''}</h3><p>Твоя основа для уверенного общения</p></div><div class="level-summary-count"><strong>${done}</strong> / ${levelLessons.length} уроков<p>${Math.round(done / levelLessons.length * 100)}% маршрута уровня</p></div></div>${progressBar(done / levelLessons.length * 100)}</section>
      <div class="section-heading"><h2>Текущий модуль</h2><a class="text-link" href="#/course/${f.level}">Весь курс ${icon('right', 14)}</a></div>
      <section class="module-card"><div class="module-card-head"><div><div class="eyebrow">МОДУЛЬ ${String(f.ui + 1).padStart(2, '0')} ИЗ ${levelCurriculum.units.length} · ${f.level}</div><h3>${esc(f.unit.title)}</h3></div><span class="module-count">${moduleDone} из ${moduleLessons.length} пройдено</span></div>${moduleLessons.map(x => lessonRow(x, true)).join('')}${nextUnit ? `<a class="module-bottom" href="#/course/${nextUnit.level}">${icon('route', 14)}<span>Дальше: ${esc(nextUnit.unit.title)}</span>${icon('chevron', 14)}</a>` : ''}</section>
      <div class="mini-banner">${icon('leaf', 28)}<div><strong>Не просто учить. Понимать, что и зачем.</strong><p>Сначала понятное объяснение, затем слова и практика. Всё на своих местах.</p></div></div>
    </div><aside class="dashboard-right" aria-label="План и повторение">
      <section class="panel daily-panel"><div class="panel-header"><h3>Твой план на сегодня</h3>${icon('sun', 18)}</div><p class="day-date">${niceDate()}</p><div id="daily-goal">${dailyGoalHTML()}</div><div class="daily-tasks">${dailyTask('Новый урок', 'Один понятный шаг', 'book', 'continue', todayActivity().lessons > 0)}${dailyTask('Немного практики', 'Закрепи изученное', 'target', 'practice', todayActivity().practice > 0)}${dailyTask('Повторить слова', 'Вспомни и запомни', 'cards', 'review', todayActivity().reviews > 0)}</div><div class="daily-panel-footer">${icon('sparkles', 14)}Один урок — уже хороший результат.</div></section>
      <section class="panel review-panel"><div class="panel-kicker">ПОВТОРЕНИЕ — КЛЮЧ К ЗНАНИЯМ</div><div class="review-heading"><span class="review-count">${reviewCount}</span><p>${due.length ? 'слов ждут, чтобы ты их вспомнил' : reviewCount ? 'слов для спокойной тренировки' : 'Все слова на сегодня повторены'}</p></div><button class="btn btn-secondary" data-action="${reviewCount ? 'review' : 'vocab'}">${icon('refresh', 15)}${reviewCount ? 'Повторить слова' : 'Открыть словарь'} ${icon('right', 14)}</button><p class="review-micro">Без гонки. В удобном тебе темпе.</p></section>
      <section class="panel word-panel"><div class="panel-kicker">МАЛЕНЬКОЕ СЛОВО, БОЛЬШОЙ СМЫСЛ</div><div class="word-title"><strong lang="es">${esc(dailyWord.es)}</strong><button class="icon-button" data-action="speak" data-text="${esc(dailyWord.es)}" aria-label="Послушать произношение ${esc(dailyWord.es)}">${icon('volume', 15)}</button></div><p class="word-meaning">${esc(dailyWord.ru)} · ${esc(dailyWord.en)}</p><p class="word-example" lang="es">${esc(dailyWord.ex)}</p><p class="word-example-translation">${esc(dailyWord.tr)}</p></section>
    </aside></div>`;
  }

  function dailyGoalHTML() {
    const mins = Math.floor((todayActivity().seconds || 0) / 60), pct = Math.min(1, mins / state.settings.goal), c = 2 * Math.PI * 30;
    return `<div class="daily-goal"><div class="goal-ring"><svg viewBox="0 0 74 74" aria-hidden="true"><defs><linearGradient id="goalGrad" x1="0" y1="0" x2="74" y2="74" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#6366F1"/><stop offset="55%" stop-color="#3B82F6"/><stop offset="100%" stop-color="#10B981"/></linearGradient></defs><circle cx="37" cy="37" r="30" fill="none" stroke="rgba(99,102,241,0.14)" stroke-width="5.5"/><circle cx="37" cy="37" r="30" fill="none" stroke="url(#goalGrad)" stroke-width="5.5" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct)}"/></svg><div class="goal-ring-value">${mins}<small>из ${state.settings.goal} мин</small></div></div><div><h4>${mins >= state.settings.goal ? 'Цель на сегодня достигнута' : 'Время для себя'}</h4><p>${mins >= state.settings.goal ? 'Можно отдохнуть. ¡Muy bien!' : 'Не нужно много времени.<br>Нужно немного постоянства.'}</p></div></div>`;
  }
  function dailyTask(title, sub, ic, action, done) { return `<button class="daily-task ${done ? 'is-done' : ''}" data-action="${action}"><span class="task-icon">${icon(done ? 'check' : ic, 16)}</span><span><span class="task-title">${title}</span><span class="task-time">${done ? 'Готово на сегодня' : sub}</span></span>${icon('chevron', 14)}</button>`; }

  function renderCourse(code) {
    const level = DATA.curriculum.find(l => l.level === code) || DATA.curriculum[0], meta = DATA.levels.find(l => l.code === level.level), ls = flat.filter(f => f.level === level.level), done = ls.filter(f => isDone(f.lesson.id)).length, pct = Math.round(done / ls.length * 100), ci = nextIndex();
    const syl = meta.syllabus;
    const sylHTML = syl ? `<details class="level-syllabus" data-module="syllabus-${meta.code}" ${ui.openModules.has('syllabus-' + meta.code) ? 'open' : ''}><summary><span class="syllabus-badge">${icon('award', 18)}</span><div class="syllabus-head-text"><h3>${esc(syl.title)}</h3><p>${esc(syl.duration)} · Навыки, грамматика и культурные аспекты</p></div><span class="syllabus-pill">Программа CEFR</span>${icon('down', 17, 'chevron')}</summary><div class="syllabus-body"><p class="syllabus-intro">${esc(syl.intro)}</p><div class="syllabus-grid"><div class="syllabus-col"><h4>${icon('message', 16)}<span>Навыки общения</span></h4><ul>${syl.skills.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div><div class="syllabus-col"><h4>${icon('book', 16)}<span>Грамматические структуры</span></h4><ul>${syl.grammar.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div><div class="syllabus-col syllabus-col-wide"><h4>${icon('sun', 16)}<span>Культурные аспекты</span></h4><ul>${syl.culture.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div></div></div></details>` : '';
    const allOpen = level.units.some(u => !ui.closedModules.has(u.id));
    $('#page').innerHTML = `${pageHeading('Весь путь — перед тобой.', 'От первого ¡hola! к сложным мыслям. В понятном порядке.', `<div class="heading-actions"><button class="btn ${state.settings.freeNav ? 'btn-primary' : 'btn-secondary'}" data-action="toggle-free-nav">${icon('unlock', 15)}${state.settings.freeNav ? 'Свободный режим включён' : 'Открыть доступ ко всем урокам'}</button><button class="btn btn-secondary" data-action="placement">${icon('target', 15)}Проверить свою базу</button></div>`)}<nav class="level-tabs" aria-label="Уровни курса">${DATA.levels.map(l => `<a class="level-tab ${l.code === code ? 'active' : ''}" href="#/course/${l.code}" ${l.code === code ? 'aria-current="page"' : ''}><strong>${l.code}</strong><small>${LEVEL_NAMES[l.code]}</small></a>`).join('')}</nav>
    <section class="course-level-head"><div><div class="eyebrow">ТВОЙ ЯЗЫКОВОЙ МАРШРУТ${meta.hours ? ` · ${esc(meta.hours).toUpperCase()}` : ''}</div><div class="level-title-row"><h2>${meta.code} · ${meta.name}</h2>${meta.hours ? `<span class="level-hours-pill">${icon('clock', 14)}${esc(meta.hours)}</span>` : ''}</div><p>${esc(meta.desc)}</p><ul class="can-do-list">${meta.can.map(c => `<li>${icon('check', 14)}${esc(c)}</li>`).join('')}</ul></div><div class="course-completion"><svg viewBox="0 0 100 100" width="100" height="100" aria-hidden="true"><defs><linearGradient id="courseGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#6366F1"/><stop offset="55%" stop-color="#3B82F6"/><stop offset="100%" stop-color="#10B981"/></linearGradient></defs><circle cx="50" cy="50" r="43" fill="none" stroke="rgba(99,102,241,0.14)" stroke-width="6"/><circle cx="50" cy="50" r="43" fill="none" stroke="url(#courseGrad)" stroke-width="6" stroke-linecap="round" stroke-dasharray="270.18" stroke-dashoffset="${270.18 * (1 - pct / 100)}"/></svg><div>${pct}%<small>${done} из ${ls.length} уроков</small></div></div></section>
    ${sylHTML}
    <div class="course-toolbar"><span class="course-toolbar-count">${level.units.length} ${plural(level.units.length, 'модуль', 'модуля', 'модулей')} · ${ls.length} ${plural(ls.length, 'урок', 'урока', 'уроков')}</span><button type="button" class="text-link" data-action="toggle-all-modules" data-level="${level.level}">${allOpen ? 'Свернуть модули' : 'Развернуть все модули'}</button></div>
    ${level.units.map((unit, i) => {
      const entries = ls.filter(f => f.unit.id === unit.id), d = entries.filter(f => isDone(f.lesson.id)).length, open = !ui.closedModules.has(unit.id);
      return `<details class="course-module" id="mod-${unit.id}" data-module="${unit.id}" ${open ? 'open' : ''}><summary><span class="module-number">${d === entries.length ? icon('check', 19) : String(i + 1).padStart(2, '0')}</span><div><h3>${esc(unit.title)}</h3><p>${esc(unit.goal)}</p></div><span class="module-summary-count">${d} / ${entries.length}</span>${icon('down', 17, 'chevron')}</summary>${entries.map(f => lessonRow(f)).join('')}</details>`;
    }).join('')}
    <div class="info-note course-bottom">${icon('info', 18)}<p>Уровни CEFR здесь — ориентиры для порядка тем, а не сертификат. ${flat.length} продуманных уроков дают крепкую базу лексики и грамматики; для свободного владения нужны также живые диалоги, чтение и аудирование. Ты можешь идти строго по шагам или включить «Свободный режим» сверху, чтобы открыть любую тему сразу.</p></div>`;
  }

  function newAttempt(f, stage = 'theory') {
    const previous = state.progress[f.lesson.id];
    return {
      stage,
      answers: f.lesson.exercises.map(() => null),
      orders: f.lesson.exercises.map(e => {
        const t = e.type || 'choice';
        if (t === 'type') return [];
        if (t === 'order') return shuffleDistinct(e.words.map((_, i) => i));
        if (t === 'match') return shuffleDistinct(e.pairs.map((_, i) => i));
        return shuffle(e.opts.map((_, i) => i));
      }),
      question: 0,
      attempt: (previous?.attempt || 0) + 1,
      finalized: false,
      xpEarned: 0,
      reward: 0,
      wasCompleted: isDone(f.lesson.id)
    };
  }
  function ensureLesson(f) { if (!state.progress[f.lesson.id]) { state.progress[f.lesson.id] = newAttempt(f); save(); } return state.progress[f.lesson.id]; }
  function openLesson(id, review = false) {
    const f = byId[id];
    if (!f) { toast('Такого урока нет в маршруте.', true); return; }
    if (!isUnlocked(f.index)) { toast(`Сначала заверши «${flat[f.index - 1].lesson.title}».`); navigate(`course/${f.level}`); return; }
    resetDrafts();
    if (review && isDone(id)) state.progress[id] = newAttempt(f);
    ensureLesson(f);
    state.activeLesson = id;
    save();
    navigate(`lesson/${id}`);
  }
  function continueCourse() { const ci = nextIndex(); if (ci >= flat.length) { navigate('practice'); return; } openLesson(flat[ci].lesson.id); }
  function lessonStage(id, stage) {
    const f = byId[id];
    if (!f || !isUnlocked(f.index) || !['theory', 'words', 'speak', 'practice'].includes(stage)) return;
    stopReel();
    const s = ensureLesson(f);
    s.stage = stage;
    if (stage === 'practice' && s.answers.every(a => a !== null)) { finalizeLesson(f); s.stage = 'result'; }
    save();
    render();
    window.scrollTo(0, 0);
  }
  function finalizeLesson(f) {
    const s = state.progress[f.lesson.id];
    if (!s || s.answers.some(a => a === null)) return;
    if (s.finalized) { s.stage = 'result'; return; }
    const score = s.answers.reduce((n, a, i) => n + (isCorrect(f.lesson.exercises[i], a) ? 1 : 0), 0), passed = score >= Math.ceil(f.lesson.exercises.length * .6);
    s.finalized = true;
    s.stage = 'result';
    state.quizBest[f.lesson.id] = Math.max(state.quizBest[f.lesson.id] || 0, Math.round(score / f.lesson.exercises.length * 100));
    if (passed && !isDone(f.lesson.id)) {
      state.completed.push(f.lesson.id);
      state.xp += 20;
      s.xpEarned += 20;
      s.reward = 20;
      state.completedAt[f.lesson.id] = new Date().toISOString();
      touchActivity('lessons');
      f.lesson.vocab.forEach(v => { if (!state.review[v.es]) state.review[v.es] = {due: Date.now(), interval: 0, times: 0}; });
    }
    save();
  }
  function answerLesson(id, qi, answer) {
    const f = byId[id];
    if (!f || ui.route.name !== 'lesson' || ui.route.id !== id || !isUnlocked(f.index)) return;
    const s = state.progress[id];
    if (!s || s.stage !== 'practice' || s.finalized || qi !== s.question || s.answers[qi] !== null) return;
    const e = f.lesson.exercises[qi], t = e.type || 'choice';
    if (t === 'type') { if (typeof answer !== 'string' || !answer.trim()) return; }
    else if (t === 'order') { if (!Array.isArray(answer) || answer.length !== e.words.length || new Set(answer).size !== answer.length || !answer.every(x => Number.isInteger(x) && x >= 0 && x < e.words.length)) return; }
    else if (t === 'match') { if (!Array.isArray(answer) || answer.length !== e.pairs.length || new Set(answer).size !== answer.length || !answer.every(x => Number.isInteger(x) && x >= 0 && x < e.pairs.length)) return; }
    else if (!Number.isInteger(answer) || answer < 0 || answer >= e.opts.length) return;
    s.answers[qi] = answer;
    touchActivity('answers');
    if (isCorrect(e, answer) && !state.answerRewards.includes(`${id}:${qi}`)) { state.answerRewards.push(`${id}:${qi}`); state.xp += 5; s.xpEarned += 5; }
    if (s.answers.every(a => a !== null)) { finalizeLesson(f); render(); window.scrollTo(0, 0); }
    else { save(); render({preserveScroll: true}); }
  }
  function nextLessonQuestion(id, qi) {
    const f = byId[id], s = state.progress[id];
    if (!f || !s || s.question !== qi || s.answers[qi] === null) return;
    resetDrafts();
    const next = s.answers.findIndex((a, i) => i > qi && a === null);
    if (next === -1) { finalizeLesson(f); render(); window.scrollTo(0, 0); return; }
    s.question = next;
    save();
    render();
    revealQuestion();
  }
  function retryLesson(id) {
    const f = byId[id];
    if (!f || !isUnlocked(f.index)) return;
    resetDrafts();
    state.progress[id] = newAttempt(f, 'practice');
    save();
    render();
    window.scrollTo(0, 0);
  }
  function isCurrentLessonQuestionAnswered() {
    if (ui.route.name !== 'lesson') return false;
    const s = state.progress[ui.route.id];
    return !s || s.stage !== 'practice' || s.answers[s.question] !== null;
  }

  function renderLesson(id) {
    const f = byId[id];
    if (!f) { renderNotFound(); return; }
    if (!isUnlocked(f.index)) {
      $('#page').innerHTML = `${pageHeading('Сначала — предыдущий шаг.', 'Темы связаны друг с другом, поэтому маршрут идёт по порядку.')}<div class="empty-state">${icon('lock', 38)}<h2>Этот урок пока закрыт</h2><p>Перед ним нужно пройти «${esc(flat[f.index - 1].lesson.title)}».</p><button class="btn btn-primary" data-action="continue">К моему уроку ${icon('right', 15)}</button></div>`;
      return;
    }
    const l = f.lesson, s = ensureLesson(f);
    if (s.stage === 'result' && !s.finalized) finalizeLesson(f);
    const steps = [['theory','Разобраться','book'], ['words','Новые слова','cards'], ['speak','Говорение','mic'], ['practice','Практика','target'], ['result','Готово','check']];
    const stageNumber = Math.max(0, steps.findIndex(x => x[0] === s.stage));
    const stepper = `<nav class="lesson-stepper" aria-label="Этапы урока">${steps.map(([key, label], i) => `${i ? '<span class="stepper-line" aria-hidden="true"></span>' : ''}${key === 'result' ? `<span class="stepper-step ${s.stage === key ? 'active' : ''}"><span>${icon('check', 12)}</span><span>${label}</span></span>` : `<button class="stepper-step ${s.stage === key ? 'active' : stageNumber > i ? 'finished' : ''}" data-action="lesson-stage" data-id="${id}" data-stage="${key}" ${s.stage === key ? 'aria-current="step"' : ''}><span>${stageNumber > i ? icon('check', 12) : i + 1}</span><span>${label}</span></button>`}`).join('')}</nav>`;
    const next = s.stage === 'result' && isDone(id) ? flat[nextIndex()] : flat[f.index + 1];
    $('#page').innerHTML = `<a class="back-link" href="#/course/${f.level}">${icon('left', 14)}К моему маршруту</a><div class="lesson-heading-row"><div class="lesson-header"><div class="lesson-top-badges"><span class="small-badge">${f.level}</span><span class="neutral-badge">МОДУЛЬ ${f.ui + 1} · УРОК ${f.lei + 1}</span>${isDone(id) ? `<span class="neutral-badge done">${icon('check', 11)} ПРОЙДЕНО</span>` : ''}</div><h1>${esc(l.title)}</h1><div class="lesson-meta"><span>${icon('clock', 14)}${l.time}</span><span>${icon('cards', 14)}${l.vocab.length} ${plural(l.vocab.length, 'слово', 'слова', 'слов')}</span><span>${icon('mic', 14)}Говорение + Медиа</span><span>${icon('target', 14)}${l.exercises.length} ${plural(l.exercises.length, 'задание', 'задания', 'заданий')}</span></div>${langToggleHTML()}</div></div>
    <div class="lesson-layout"><div class="lesson-body">${stepper}<div id="lesson-content">${s.stage === 'theory' ? theoryHTML(f) : s.stage === 'words' ? lessonWordsHTML(f) : s.stage === 'speak' ? lessonSpeakHTML(f) : s.stage === 'practice' ? lessonQuestionHTML(f) : lessonResultHTML(f)}</div>${s.stage !== 'result' ? lessonActionsHTML(f) : ''}${lessonNoteHTML(f)}</div>
    <aside class="panel lesson-aside"><h3>В этом уроке</h3>${steps.slice(0, 4).map(([key, label, ic]) => `<button class="outline-item ${s.stage === key ? 'active' : ''}" data-action="lesson-stage" data-id="${id}" data-stage="${key}">${icon(ic, 16)}<span>${label}</span>${s.stage === key ? '<span class="tiny-dot" style="margin-left:auto"></span>' : ''}</button>`).join('')}<hr><div class="aside-next-title">СЛЕДУЮЩИЙ ШАГ</div><p class="aside-next">${next ? esc(next.lesson.title) : 'Повторение и живая практика'}</p><p class="aside-hint">${next ? (isUnlocked(next.index) ? 'Урок открыт и ждёт тебя' : `Откроется после ${Math.ceil(l.exercises.length * .6)} правильных ответов из ${l.exercises.length}`) : 'После завершения этого урока'}</p><div class="aside-note">${icon('shield', 15)}<span>Можно прерваться в любой момент. Мы запомним, где ты остановился.</span></div></aside></div>`;
  }

  function stripTags(h) { return String(h || '').replace(/<[^>]+>/g, ''); }

  function spanishWordPhonetic(rawWord) {
    let w = rawWord.toLowerCase().replace(/[^a-záéíóúüñ]/g, '');
    if (!w) return '';
    if (w === 'y') return 'и';
    let out = '', i = 0;
    while (i < w.length) {
      const two = w.slice(i, i + 2), ch = w[i], next = w[i + 1] || '';
      if (two === 'ch') { out += 'ч'; i += 2; continue; }
      if (two === 'll') { out += 'й'; i += 2; continue; }
      if (two === 'rr') { out += 'рр'; i += 2; continue; }
      if (two === 'qu' && 'eiéí'.includes(w[i + 2] || '')) { out += 'к'; i += 2; continue; }
      if (two === 'gu' && 'eiéí'.includes(w[i + 2] || '')) { out += 'г'; i += 2; continue; }
      if (two === 'gü') { out += 'гу'; i += 2; continue; }
      if (ch === 'h') { i++; continue; }
      if (ch === 'ñ') { out += 'нь'; i++; continue; }
      if (ch === 'j') { out += 'х'; i++; continue; }
      if (ch === 'z') { out += 'с'; i++; continue; }
      if (ch === 'c') { out += 'eiéí'.includes(next) ? 'с' : 'к'; i++; continue; }
      if (ch === 'g') { out += 'eiéí'.includes(next) ? 'х' : 'г'; i++; continue; }
      if (ch === 'v') { out += (i === 0 || 'mn'.includes(w[i - 1] || '')) ? 'б' : 'в'; i++; continue; }
      if (ch === 'b') { out += 'б'; i++; continue; }
      if (ch === 'x') { out += 'кс'; i++; continue; }
      if (ch === 'y') { out += i === w.length - 1 ? 'й' : 'й'; i++; continue; }
      const map = {a:'а', á:'а\u0301', e:'э', é:'э\u0301', i:'и', í:'и\u0301', o:'о', ó:'о\u0301', u:'у', ú:'у\u0301', ü:'у', d:'д', f:'ф', k:'к', l:'л', m:'м', n:'н', p:'п', q:'к', r: i === 0 ? 'рр' : 'р', s:'с', t:'т', w:'у'};
      out += map[ch] || ch;
      i++;
    }
    return out;
  }
  function spanishToRuPhonetics(es) {
    const tokens = String(es || '').split(/\s+/).map(spanishWordPhonetic).filter(Boolean);
    return tokens.length ? `[${tokens.join(' ')}]` : '';
  }

  function splitSentencesHTML(seg) {
    const plain = stripTags(seg).trim();
    if (plain.length <= 155) return [seg.trim()];
    // Split outside HTML tags after sentence-ending punctuation followed by space and uppercase/¡/¿
    const parts = [];
    let depth = 0, start = 0;
    for (let i = 0; i < seg.length - 2; i++) {
      if (seg[i] === '<') depth++;
      else if (seg[i] === '>' && depth > 0) depth--;
      else if (depth === 0 && '.!?'.includes(seg[i]) && seg[i + 1] === ' ') {
        const rest = stripTags(seg.slice(i + 2)).trimStart();
        const curLen = stripTags(seg.slice(start, i + 1)).trim().length;
        if (curLen >= 68 && /^[А-ЯЁA-Z¡¿«]/.test(rest)) {
          parts.push(seg.slice(start, i + 1).trim());
          start = i + 2;
        }
      }
    }
    const tail = seg.slice(start).trim();
    if (tail) parts.push(tail);
    return parts.length ? parts : [seg.trim()];
  }

  function enhanceInlineSpanish(html) {
    return String(html || '').replace(/<i>([^<]{2,85})<\/i>/g, (full, inner) => {
      const clean = inner.replace(/[*✗✓]/g, '').trim();
      if (!/[a-záéíóúüñ]/i.test(clean) || /[а-яё]/i.test(clean) || /^\*|-/.test(inner.trim())) return full;
      const speakTxt = clean.split('/')[0].replace(/\([^)]*\)/g, '').replace(/…/g, '').trim();
      if (speakTxt.length < 2) return full;
      return `<button type="button" class="inline-es-chip" data-action="speak" data-text="${esc(speakTxt)}" title="Нажми, чтобы услышать произношение"><span lang="es">${inner}</span>${icon('volume', 12)}</button>`;
    });
  }

  function formatTheoryRich(rawHtml) {
    if (!rawHtml) return '';
    const blocks = String(rawHtml).split(/<br\s*\/?>|\n+/i).map(s => s.trim()).filter(Boolean);
    const out = [];
    let bullets = [];
    const flushBullets = () => {
      if (bullets.length) {
        out.push(`<div class="theory-bullet-list">${bullets.map(b => `<div class="theory-bullet-card"><span class="theory-bullet-dot"></span><div>${enhanceInlineSpanish(b)}</div></div>`).join('')}</div>`);
        bullets = [];
      }
    };
    for (const block of blocks) {
      if (/^[•▪–]\s*/.test(stripTags(block))) {
        bullets.push(block.replace(/^\s*[•▪–]\s*/, ''));
        continue;
      }
      flushBullets();
      // Detect inline conjugation strip separated by " · " (3+ segments)
      const dotParts = block.split(/\s+·\s+/);
      if (dotParts.length >= 4 && dotParts.every(p => stripTags(p).length < 48)) {
        const chips = dotParts.map(p => {
          const spk = stripTags(p).replace(/\([^)]*\)/g, '').split('/')[0].trim();
          return `<button type="button" class="conj-pill" data-action="speak" data-text="${esc(spk)}"><span lang="es">${p}</span>${icon('volume', 13)}</button>`;
        }).join('');
        out.push(`<div class="conj-pill-grid">${chips}</div>`);
        continue;
      }
      for (const sentenceGroup of splitSentencesHTML(block)) {
        out.push(`<p class="theory-para">${enhanceInlineSpanish(sentenceGroup)}</p>`);
      }
    }
    flushBullets();
    return out.join('');
  }

  function visualWidgetHTML(f) {
    const v = f.lesson.visual;
    if (!v) return '';
    if (v.kind === 'switcher' && Array.isArray(v.tabs) && v.tabs.length) {
      const idx = Math.min(v.tabs.length - 1, Math.max(0, ui.visualTab[f.lesson.id] || 0));
      const cur = v.tabs[idx];
      return `<section class="visual-schema-card" aria-label="Интерактивная схема">
        <div class="visual-schema-head"><span class="schema-kicker">${icon('sparkles', 14)} ИНТЕРАКТИВНАЯ СХЕМА</span><h4>${esc(v.title)}</h4></div>
        <div class="visual-tabs" role="tablist">${v.tabs.map((t, i) => `<button type="button" class="visual-tab ${i === idx ? 'active' : ''}" data-action="visual-tab" data-id="${f.lesson.id}" data-tab="${i}" aria-selected="${i === idx}">${esc(t.label)}</button>`).join('')}</div>
        <div class="visual-stage">
          <div class="formula-blocks">${cur.parts.map((p, pi) => `${pi ? '<span class="formula-plus">+</span>' : ''}<div class="formula-piece tone-${esc(p.tone || 'indigo')}"><small>${esc(p.tag)}</small><strong lang="es">${esc(p.text)}</strong></div>`).join('')}</div>
          <div class="visual-example-bar">
            <div><strong lang="es">${esc(cur.es)}</strong><span class="phonetic-sub">${esc(spanishToRuPhonetics(cur.es))}</span><p>${esc(cur.ru)}</p></div>
            <div class="visual-example-btns">${speakBtn(cur.es, 'Послушать')}<button type="button" class="speak-btn slow-btn" data-action="speak-slow" data-text="${esc(cur.es)}" title="Медленно 0.72×">0.7×</button><button type="button" class="speak-btn mic-mini-btn" data-action="pronounce-modal" data-text="${esc(cur.es)}" data-ru="${esc(cur.ru)}">${icon('mic', 13)}<span>Произнести</span></button></div>
          </div>
        </div>
      </section>`;
    }
    if (v.kind === 'contrast' && Array.isArray(v.cards) && v.cards.length) {
      return `<section class="visual-schema-card" aria-label="Наглядное сравнение">
        <div class="visual-schema-head"><span class="schema-kicker">${icon('sparkles', 14)} НАГЛЯДНАЯ СХЕМА</span><h4>${esc(v.title)}</h4></div>
        <div class="contrast-grid cols-${Math.min(3, v.cards.length)}">${v.cards.map((c, ci) => `<div class="contrast-card tone-${['indigo', 'emerald', 'amber'][ci % 3]}">
          <span class="contrast-badge">${esc(c.badge)}</span>
          <h5 lang="es">${esc(c.title)}</h5>
          <p class="contrast-rule">${esc(c.rule)}</p>
          <div class="contrast-ex"><div lang="es"><strong>${esc(c.es)}</strong><span>${esc(c.ru)}</span></div><div class="contrast-btns"><button type="button" class="icon-button" data-action="speak" data-text="${esc(c.es)}" aria-label="Послушать">${icon('volume', 14)}</button><button type="button" class="icon-button" data-action="pronounce-modal" data-text="${esc(c.es)}" data-ru="${esc(c.ru)}" aria-label="Проверить произношение">${icon('mic', 14)}</button></div></div>
        </div>`).join('')}</div>
      </section>`;
    }
    return '';
  }

  function miniReelHTML(f) {
    const l = f.lesson;
    if (!l.dialogue || !l.dialogue.length) return '';
    const isPlaying = ui.reelPlaying === l.id;
    const sub = ui.reelSub || 'both';
    const sceneTag = l.media?.sceneTag || '🎬 Живая сцена';
    return `<section class="reel-card ${isPlaying ? 'is-playing' : ''}" aria-label="Мини-сценка с озвучкой по ролям">
      <div class="reel-topbar">
        <div class="reel-title-group"><span class="reel-pill">${icon('film', 13)} МИНИ-РИЛС · СЦЕНКА</span><h4>${esc(sceneTag)}</h4></div>
        <div class="reel-controls">
          <button type="button" class="btn ${isPlaying ? 'btn-danger' : 'btn-primary'} btn-small" data-action="toggle-reel" data-id="${l.id}">${icon(isPlaying ? 'stop' : 'play', 13)}${isPlaying ? 'Остановить' : 'Смотреть по ролям'}</button>
          <div class="sub-pills" role="group" aria-label="Субтитры">
            ${[['both','ES + RU'],['es','Только ES'],['none','На слух']].map(([v, lbl]) => `<button type="button" class="sub-pill ${sub === v ? 'active' : ''}" data-action="set-reel-sub" data-value="${v}">${lbl}</button>`).join('')}
          </div>
        </div>
      </div>
      <div class="dialogue-list">${l.dialogue.map((d, di) => {
        const spkName = d.speaker || d.who || 'Hablante';
        const activeLine = isPlaying && ui.reelLine === di;
        const sideRight = di % 2 === 1;
        return `<div class="dialogue-line ${sideRight ? 'is-right' : ''} ${activeLine ? 'is-active-line' : ''}">
          <span class="dialogue-avatar speaker-${di % 2}">${esc(spkName.slice(0, 2).toUpperCase())}</span>
          <div class="dialogue-bubble">
            <span class="dialogue-speaker-tag">${esc(spkName)}</span>
            ${sub === 'none' ? `<p class="sub-hidden-hint">🎧 Попробуй понять реплику на слух (нажми звук справа)</p>` : `<strong lang="es">${esc(d.es)}</strong>`}
            ${sub === 'both' ? `<p>${tr(d.ru, d.en)}</p>` : ''}
          </div>
          <div class="dialogue-actions">
            <button type="button" class="icon-button" data-action="speak" data-text="${esc(d.es)}" aria-label="Послушать реплику">${icon('volume', 15)}</button>
            <button type="button" class="icon-button" data-action="pronounce-modal" data-text="${esc(d.es)}" data-ru="${esc(d.ru || d.en)}" title="Произнести эту реплику вслух" aria-label="Произнести реплику">${icon('mic', 14)}</button>
          </div>
        </div>`;
      }).join('')}</div>
    </section>`;
  }

  function mediaUnlockHTML(f, compact = false) {
    const m = f.lesson.media;
    if (!m || (!m.song && !m.meme)) return '';
    const songKey = `song:${f.lesson.id}`, memeKey = `meme:${f.lesson.id}`;
    const songOpen = ui.mediaReveal.has(songKey), memeOpen = ui.mediaReveal.has(memeKey);
    const ytUrl = m.song?.yt ? `https://www.youtube.com/results?search_query=${encodeURIComponent(m.song.yt)}` : '';
    return `<section class="media-unlock-section" aria-label="Живой испанский: песни и мемы">
      ${compact ? '' : `<div class="media-unlock-head"><div><span class="schema-kicker">${icon('music', 14)} ЖИВОЙ ИСПАНСКИЙ · ТЫ УЖЕ ЭТО ПОНИМАЕШЬ!</span><h3>Открой музыку и фразы для живой практики</h3></div><a class="text-link" href="#/practice/media">Вся медиатека ${icon('right', 13)}</a></div>`}
      <div class="media-cards-grid">
        ${m.song ? `<article class="media-card song-card">
          <div class="media-card-top"><span class="media-badge song-badge${m.song.illustrative ? ' is-illustrative' : ''}" ${m.song.educational ? 'title="Учебная фраза, не цитата из указанной песни"' : m.song.illustrative ? 'title="Учебная фраза в стиле песни, не дословная цитата — оригинал можно послушать по ссылке"' : ''}>${icon('music', 13)} ${m.song.educational ? 'Учебная фраза · не цитата' : m.song.illustrative ? 'Фраза в духе песни' : 'Строчка из хита'}</span><span class="media-artist">${m.song.educational ? 'Для прослушивания: ' : ''}${esc(m.song.artist)} — «${esc(m.song.title)}»</span></div>
          <blockquote class="song-lyric" lang="es">«${esc(m.song.lyric)}»</blockquote>
          <div class="song-phonetic">${esc(spanishToRuPhonetics(m.song.lyric))}</div>
          <div class="song-actions">
            ${speakBtn(m.song.lyric, 'Послушать строчку')}
            <button type="button" class="speak-btn slow-btn" data-action="speak-slow" data-text="${esc(m.song.lyric)}">0.7×</button>
            <button type="button" class="speak-btn mic-mini-btn" data-action="pronounce-modal" data-text="${esc(m.song.lyric)}" data-ru="${esc(m.song.ru)}">${icon('mic', 13)}<span>Произнести</span></button>
            ${ytUrl ? `<a class="yt-link" href="${esc(ytUrl)}" target="_blank" rel="noopener noreferrer">${m.song.illustrative ? 'Найти на YouTube ↗' : 'Клип на YouTube ↗'}</a>` : ''}
          </div>
          <div class="media-spotlight">${icon('sparkles', 14)}<span>${esc(m.song.spotlight)}</span></div>
          ${songOpen ? `<div class="media-revealed"><strong>Перевод:</strong> ${esc(m.song.ru)}</div>` : `<button type="button" class="reveal-pill" data-action="reveal-media" data-key="${songKey}">${icon('eye', 14)}Сначала пойми сам — нажми, чтобы сверить перевод</button>`}
        </article>` : ''}
        ${m.meme ? `<article class="media-card meme-card">
          <div class="media-card-top"><span class="media-badge meme-badge">${icon('smile', 13)} ${m.meme.dialogue ? 'Мини-диалог' : 'Испанский мем'}</span><button type="button" class="icon-button" data-action="speak" data-text="${esc(m.meme.top + '. ' + m.meme.bottom)}" aria-label="${m.meme.dialogue ? 'Озвучить диалог' : 'Озвучить мем'}">${icon('volume', 14)}</button></div>
          <div class="meme-canvas">
            <div class="meme-emoji" aria-hidden="true">${esc(m.meme.emoji || '😄')}</div>
            <p class="meme-top" lang="es">${esc(m.meme.top)}</p>
            <p class="meme-bottom" lang="es">${esc(m.meme.bottom)}</p>
          </div>
          ${memeOpen ? `<div class="media-revealed">${esc(m.meme.ru)}</div>` : `<button type="button" class="reveal-pill" data-action="reveal-media" data-key="${memeKey}">${icon('smile', 14)}${m.meme.dialogue ? 'Понял диалог? Нажми для перевода' : 'Понял шутку? Нажми для перевода и разбора'}</button>`}
        </article>` : ''}
      </div>
    </section>`;
  }

  function trapQuizHTML(f) {
    const raw = (f.lesson.mistakes || []).filter(m => m && (m.wrong || m.ru || typeof m === 'string'));
    if (!raw.length) return '';
    const revealAll = ui.trapRevealAll.has(f.lesson.id);
    const itemsHTML = raw.map((m, idx) => {
      if (typeof m === 'string' || !m.wrong || !m.right) {
        const txt = typeof m === 'string' ? esc(m) : trHTML(m.ru, m.en);
        return txt ? `<div class="mistake-item">${txt}</div>` : '';
      }
      const key = `${f.lesson.id}:${idx}`;
      const picked = revealAll ? 'right' : ui.trapAns[key];
      const swap = (f.index + idx) % 2 === 1;
      const opts = swap ? [['wrong', m.wrong], ['right', m.right]] : [['right', m.right], ['wrong', m.wrong]];
      const canSpeakRight = /[a-záéíóúüñ]/i.test(m.right) && !/[а-яё]/i.test(m.right);
      const spkRight = canSpeakRight ? m.right.split('/')[0].replace(/\([^)]*\)/g, '').trim() : '';
      return `<div class="trap-card ${picked ? 'is-resolved' : ''}">
        <div class="trap-prompt"><span class="trap-num">Ловушка ${idx + 1}</span><span>Какой вариант звучит естественно по-испански?</span></div>
        <div class="trap-options">${opts.map(([kind, label]) => {
          const cls = picked ? (kind === 'right' ? 'is-right' : picked === kind ? 'is-wrong' : 'is-dim') : '';
          return `<button type="button" class="trap-opt ${cls}" data-action="trap-pick" data-key="${key}" data-pick="${kind}" data-speak="${kind === 'right' ? esc(spkRight) : ''}">
            <span class="trap-mark">${picked ? (kind === 'right' ? icon('check', 14) : icon('x', 14)) : '?'}</span>
            <span>${esc(label)}</span>
          </button>`;
        }).join('')}</div>
        ${picked ? `<div class="trap-why ${picked === 'right' ? 'ok' : 'warn'}"><p>${picked === 'right' && !revealAll ? '<strong>Точно!</strong> ' : ''}${esc(m.why_ru || stripTags(m.ru))}</p>${spkRight ? speakBtn(spkRight, 'Послушать верную фразу') : ''}</div>` : ''}
      </div>`;
    }).filter(Boolean).join('');
    if (!itemsHTML) return '';
    return `<section class="trap-quiz-section" aria-label="Интерактивная проверка частых ловушек">
      <div class="trap-head"><div><span class="trap-kicker">${icon('zap', 14)} ПРОВЕРЬ ЧУТЬЁ ЗА 5 СЕКУНД · БЕЗ СКУЧНОЙ ЗУБРЁЖКИ</span><h3>Угадай, где живой испанский, а где частая ловушка</h3></div><button type="button" class="text-link" data-action="trap-reveal-all" data-id="${f.lesson.id}">${revealAll ? 'Снова скрыть ответы' : 'Показать сразу все'}</button></div>
      <div class="trap-list">${itemsHTML}</div>
    </section>`;
  }

  function theoryHTML(f) {
    const l = f.lesson;
    const introHTML = formatTheoryRich(trHTML(l.intro_ru || l.intro, l.intro_en || l.intro));
    const visualHTML = visualWidgetHTML(f);
    const vocabPreview = `<section class="vocab-preview"><h3>${icon('headphones', 17)} Новые слова урока — слушай и пробуй вслух</h3><div class="vocab-preview-grid">${(l.vocab || []).map(v => `<div class="vocab-preview-item"><div><strong lang="es">${esc(v.es)}</strong><span>${tr(v.ru || v.en, v.en)}</span></div><div class="vocab-item-btns">${speakBtn(v.es)}<button type="button" class="icon-button mini-mic" data-action="pronounce-modal" data-text="${esc(v.es.split('/')[0].replace(/\([^)]*\)/g, '').trim())}" data-ru="${esc(v.ru || v.en)}" title="Проверить произношение" aria-label="Произнести ${esc(v.es)}">${icon('mic', 13)}</button></div></div>`).join('')}</div></section>`;
    const rulesCards = (l.rules || []).map((r, ri) => `<section class="theory-rule"><div class="rule-badge-row"><span class="rule-step-pill">Шаг ${ri + 1}</span><h3>${esc(r.h)}</h3></div><div class="theory-rich-body">${formatTheoryRich(trHTML(r.ru || r.en, r.en))}</div>${(r.ex || []).length ? `<div class="examples-stack">${(r.ex || []).map(e => `<div class="example"><div><strong lang="es">${esc(e.es)}</strong><span class="phonetic-sub">${esc(spanishToRuPhonetics(e.es))}</span><p>${tr(e.ru || e.en, e.en)}</p></div><div class="example-btns"><button class="icon-button" data-action="speak" data-text="${esc(e.es)}" aria-label="Послушать: ${esc(e.es)}">${icon('volume', 15)}</button><button class="icon-button" data-action="pronounce-modal" data-text="${esc(e.es)}" data-ru="${esc(e.ru || e.en)}" title="Произнести вслух" aria-label="Произнести: ${esc(e.es)}">${icon('mic', 14)}</button></div></div>`).join('')}</div>` : ''}</section>`);
    const reelHTML = miniReelHTML(f);
    const mediaHTML = mediaUnlockHTML(f);
    const trapsHTML = trapQuizHTML(f);
    const summaryHTML = (l.summary_ru || l.summary_en) ? `<section class="summary-block"><h3>${icon('checkCircle', 17)} Итог: что ты уже умеешь</h3><div class="theory-rich-body">${formatTheoryRich(trHTML(l.summary_ru, l.summary_en))}</div></section>` : '';

    const modeBar = `<div class="theory-mode-bar"><div class="theory-mode-hint">${icon('sparkles', 15)}<span>Нажимай на любые испанские слова и схемы — они звучат!</span></div><div class="lang-pill-group" role="group" aria-label="Формат теории"><button type="button" class="lang-btn ${!ui.theoryFocus ? 'active' : ''}" data-action="set-theory-focus" data-value="all">Все карточки</button><button type="button" class="lang-btn ${ui.theoryFocus ? 'active' : ''}" data-action="set-theory-focus" data-value="step">По 1 шагу (без прокрутки)</button></div></div>`;

    if (ui.theoryFocus) {
      const deck = [
        `<div class="lesson-objective">${icon('target', 21)}<div><strong>ЦЕЛЬ УРОКА</strong><p>${esc(l.goal)}</p></div></div><div class="intro">${introHTML}</div>${visualHTML}`,
        ...rulesCards,
        reelHTML,
        mediaHTML,
        trapsHTML,
        `${vocabPreview}${summaryHTML}`
      ].filter(Boolean);
      const stepIdx = Math.min(deck.length - 1, Math.max(0, ui.theoryStep[l.id] || 0));
      return `<article class="lesson-paper">${modeBar}<div class="focus-deck-nav"><span>Карточка ${stepIdx + 1} из ${deck.length}</span>${progressBar((stepIdx + 1) / deck.length * 100)}<div class="focus-deck-btns"><button type="button" class="btn btn-secondary btn-small" data-action="theory-step" data-id="${l.id}" data-dir="-1" ${stepIdx === 0 ? 'disabled' : ''}>${icon('left', 13)}Назад</button><button type="button" class="btn btn-primary btn-small" data-action="theory-step" data-id="${l.id}" data-dir="1" ${stepIdx >= deck.length - 1 ? 'disabled' : ''}>Дальше ${icon('right', 13)}</button></div></div><div class="focus-card-slot">${deck[stepIdx]}</div></article>`;
    }

    return `<article class="lesson-paper">${modeBar}<div class="lesson-objective">${icon('target', 21)}<div><strong>ПОСЛЕ ЭТОГО УРОКА ТЫ СМОЖЕШЬ</strong><p>${esc(l.goal)}</p></div></div><div class="intro">${introHTML}</div>${visualHTML}${rulesCards.join('')}${reelHTML}${mediaHTML}${trapsHTML}${vocabPreview}${summaryHTML}</article>`;
  }

  function speakingCardHTML(item, key, indexLabel = '') {
    const res = ui.speakResults[key];
    const isListening = ui.speakListening === key;
    const isRec = ui.speakRecording === key;
    const recUrl = ui.speakAudioUrl[key];
    const hasSR = !!('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);
    return `<article class="speak-studio-card ${res ? (res.score >= 80 ? 'is-great' : res.score >= 55 ? 'is-close' : 'is-retry') : ''}">
      <div class="speak-card-top">
        <span class="neutral-badge">${esc(indexLabel || item.context || 'Живая фраза')}</span>
        ${res ? `<span class="pron-score-pill ${res.score >= 80 ? 'good' : res.score >= 55 ? 'mid' : 'low'}">${res.manual ? 'Отмечено вслух ✓' : `Совпадение текста: ${res.score}%`}</span>` : ''}
      </div>
      <p class="speak-cue">Скажи по-испански: <strong>${esc(item.ru)}</strong></p>
      <div class="speak-target-box">
        <div class="speak-target-words" lang="es">${res && res.words ? res.words.map(w => `<button type="button" class="pron-word ${w.status}" data-action="speak-slow" data-text="${esc(w.raw)}" title="Нажми, чтобы услышать слово медленно">${esc(w.raw)}</button>`).join(' ') : esc(item.es)}</div>
        <div class="phonetic-sub">${esc(spanishToRuPhonetics(item.es))}</div>
      </div>
      <div class="speak-controls-row">
        ${speakBtn(item.es, 'Слушать эталон')}
        <button type="button" class="speak-btn slow-btn" data-action="speak-slow" data-text="${esc(item.es)}">🐢 Медленно 0.7×</button>
        <button type="button" class="btn ${isListening ? 'btn-danger' : 'btn-primary'} btn-small speak-mic-cta" data-action="start-pronounce" data-key="${esc(key)}" data-text="${esc(item.es)}">${icon(isListening ? 'stop' : 'mic', 15)}${isListening ? 'Слушаю… Говори!' : 'Проверить произношение'}</button>
        <button type="button" class="btn btn-secondary btn-small" data-action="record-voice" data-key="${esc(key)}">${icon(isRec ? 'stop' : 'headphones', 14)}${isRec ? 'Стоп записи' : 'Записать себя'}</button>
        ${recUrl ? `<button type="button" class="speak-btn" data-action="play-recorded" data-key="${esc(key)}">${icon('play', 12)}<span>Мой голос</span></button>` : ''}
      </div>
      ${isListening ? `<div class="live-speech-wave" role="status"><span class="wave-bars"><i></i><i></i><i></i><i></i></span><span>Говори чётко по-испански… ${ui.speakInterim ? `«${esc(ui.speakInterim)}»` : ''}</span></div>` : ''}
      ${res ? `<div class="pron-feedback">
        ${res.error ? `<p class="pron-Fallback-msg">${esc(res.error)} <a class="text-link" href="${esc(location.href)}" target="_blank" rel="noopener">Открыть в отдельной вкладке Chrome ↗</a></p>` : res.heard ? `<p class="pron-heard">Распознано: <strong lang="es">«${esc(res.heard)}»</strong> ${res.score >= 80 ? '— фраза распознана! ¡Bravo!' : '— нажми на подсвеченные слова выше, чтобы услышать их по отдельности.'}</p>` : ''}
        ${res.tips?.length ? `<ul class="pron-tips">${res.tips.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
        ${(!hasSR || res.error) && !res.manual ? `<div class="manual-pron-row"><span>Проговорил фразу вслух за диктором?</span><button type="button" class="btn btn-secondary btn-small" data-action="mark-pronounced" data-key="${esc(key)}" data-text="${esc(item.es)}">${icon('check', 14)}Да, произнёс уверенно</button></div>` : ''}
      </div>` : (!hasSR ? `<p class="pron-browser-hint">${icon('info', 14)}Для автоматического распознавания речи открой сайт в Google Chrome / Safari — или тренируйся методом «теневого повтора» (слушай эталон → записывай свой голос и сравнивай!).</p>` : '')}
    </article>`;
  }

  // Lesson content is static for this app version; progress/results remain separate.
  const speakingItemsCache = new WeakMap();
  // Keep existing entries and their keys stable, then add unique translated lines from the same lesson.
  function lessonSpeakingItems(f) {
    if (speakingItemsCache.has(f.lesson)) return speakingItemsCache.get(f.lesson);
    const items = [...(f.lesson.speaking || [])], seen = new Set(items.map(s => s.es.trim().toLocaleLowerCase('es')));
    const add = (s, context) => {
      if (!s || typeof s.es !== 'string' || !s.es.trim() || typeof s.ru !== 'string' || !s.ru.trim() || s.es.length > 180) return;
      const key = s.es.trim().toLocaleLowerCase('es');
      if (!seen.has(key)) { seen.add(key); items.push({es:s.es, ru:s.ru, context}); }
    };
    (f.lesson.dialogue || []).forEach(d => add(d, 'Реплика из диалога'));
    (f.lesson.rules || []).forEach(r => (r.ex || []).forEach(e => add(e, 'Пример из теории')));
    speakingItemsCache.set(f.lesson, items);
    return items;
  }
  function lessonSpeakHTML(f) {
    const items = lessonSpeakingItems(f);
    return `<div class="lesson-objective">${icon('mic', 22)}<div><strong>ГОВОРИ ВСЛУХ И ПРОВЕРЯЙ ПРОИЗНОШЕНИЕ</strong><p>Здесь ${items.length} фраз из этого урока. Слушай, повторяй и проверяй себя; ещё больше фраз разных уровней — в <a class="text-link" href="#/practice/speak">общем тренажёре</a>.</p></div></div>
    <div class="speak-studio-list">${items.map((it, idx) => speakingCardHTML(it, `les:${f.lesson.id}:${idx}`, `Фраза ${idx + 1} из ${items.length} · ${it.context || 'Практика речи'}`)).join('')}</div>`;
  }

  function wordCard(w) {
    const known = knownIndex().has(w.es);
    return `<article class="word-card" data-word-card="${w.index}"><div class="word-card-top"><span class="neutral-badge">${w.level}</span><div class="word-card-icons"><button class="icon-button" data-action="pronounce-modal" data-text="${esc(w.es.split('/')[0].replace(/\([^)]*\)/g, '').trim())}" data-ru="${esc(w.ru || w.en)}" title="Проверить произношение" aria-label="Произнести: ${esc(w.es)}">${icon('mic', 14)}</button><button class="icon-button" data-action="speak" data-text="${esc(w.es)}" aria-label="Послушать: ${esc(w.es)}">${icon('volume', 15)}</button></div></div><h3 lang="es">${esc(w.es)}</h3><p class="word-en">${tr(w.ru || w.en, w.en)}</p><p class="word-ex" lang="es">${esc(w.ex || '')}</p>${w.ex ? `<div class="word-ex-row">${speakBtn(w.ex, 'Послушать пример')}</div>` : ''}<button class="known-btn ${known ? 'is-known' : ''}" data-action="toggle-known" data-word="${w.index}" aria-pressed="${known}">${icon(known ? 'checkCircle' : 'check', 14)}${known ? 'Уже знаю' : 'Отметить как знакомое'}</button></article>`;
  }
  function lessonWordsHTML(f) { return `<div class="lesson-objective">${icon('headphones', 22)}<div><strong>СЛУШАЙ, ПОВТОРЯЙ, ЗАПОМИНАЙ</strong><p>Отметь знакомые слова, а новые произнеси вслух (иконка микрофона проверит произношение). Отметки не сбрасывают упражнения.</p></div></div><div class="vocab-grid lesson-vocab-grid">${f.lesson.vocab.map(v => wordCard({...wordMap.get(v.es), ...v, level:f.level})).join('')}</div>`; }
  function lessonNoteHTML(f) { return `${f.lesson.writing ? `<div class="info-note mt-20"><p><strong>Письменная практика · самостоятельно:</strong> ${esc(f.lesson.writing)} Ответ можно записать в заметке ниже. Автоматической проверки свободного текста нет.</p></div>` : ''}<details class="note-details" ${state.notes[f.lesson.id] ? 'open' : ''}><summary>${icon('pen', 14)}Моя заметка к уроку</summary><textarea data-note="${f.lesson.id}" aria-label="Заметка к уроку" maxlength="10000" placeholder="Запиши пример или правило своими словами…">${esc(state.notes[f.lesson.id] || '')}</textarea><p class="note-hint">Сохраняется автоматически на этом устройстве.</p></details>`; }

  function questionHTML(ex, order, answer, actionAttrs, number, total, score, source = '', attemptKey = 0) {
    const t = exType(ex), answered = answer !== null && answer !== undefined, correct = answered && isCorrect(ex, answer);
    const qKey = `${actionAttrs}|${number}|${attemptKey}`;
    if (ui._qKey !== qKey) {
      ui._qKey = qKey;
      ui.orderDraft = [];
      ui.matchDraft = ex.pairs ? ex.pairs.map(() => null) : [];
      ui.matchSel = null;
      ui.matchSelRight = null;
      ui.typeDraft = '';
    }
    const head = `<div class="question-meta"><span>ЗАДАНИЕ ${number} ИЗ ${total} · ${TYPE_LABEL[t] || 'Задание'}${source ? ' · ' + esc(source) : ''}</span><strong>${score} ${plural(score, 'верный ответ', 'верных ответа', 'верных ответов')}</strong></div>${progressBar((number - 1 + (answered ? 1 : 0)) / total * 100)}<h2>${esc(ex.q)}</h2>`;
    const spk = speakableCorrect(ex);
    const feedback = answered ? `<div class="answer-feedback ${correct ? '' : 'is-wrong'}" role="status"><strong>${icon(correct ? 'checkCircle' : 'info', 18)}${correct ? 'Всё верно. ¡Muy bien!' : 'Не страшно. Разберёмся.'}</strong><p>${tr(ex.why_ru || ex.why, ex.why)}</p><p class="feedback-correct">Правильно: <b lang="es">${esc(correctText(ex))}</b> ${speakBtn(spk, 'Послушать правильный ответ')} ${spk ? `<button type="button" class="speak-btn mic-mini-btn" data-action="pronounce-modal" data-text="${esc(spk)}" data-ru="${esc(ex.q)}">${icon('mic', 13)}<span>Произнести</span></button>` : ''}</p></div>` : '';
    let body = '';
    if (t === 'type') {
      const val = answered ? String(answer) : (ui.typeDraft || '');
      body = `<div class="type-task"><label class="type-label" for="type-input"><span>Напиши по-испански</span>${ex.hint ? `<span class="type-hint">${esc(ex.hint)}</span>` : ''}</label><div class="type-row"><input id="type-input" class="type-input ${answered ? (correct ? 'correct' : 'wrong') : ''}" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Например: buenos días" value="${esc(val)}" ${answered ? 'disabled' : ''} data-type-input><button class="btn btn-primary" data-action="type-submit" ${actionAttrs} ${answered ? 'disabled' : ''}>Проверить ${icon('check', 15)}</button></div>${answered ? '' : `<div class="accent-bar" role="group" aria-label="Испанские символы">${ACCENT_CHARS.map(ch => `<button type="button" class="accent-key" data-action="type-char" data-char="${ch}" aria-label="Вставить ${ch}">${ch}</button>`).join('')}</div><p class="question-note">${icon('info', 14)}${ex.strictAccent ? 'Ударения и ñ учитываются; регистр и знаки препинания — нет.' : 'Регистр и знаки препинания не влияют на проверку.'} Нажми Enter или «Проверить».</p>`}</div>`;
    } else if (t === 'order') {
      const draft = answered ? answer : (ui.orderDraft || []);
      const used = new Set(draft);
      const bank = (order || []).filter(i => !used.has(i));
      body = `<div class="order-task"><div class="order-sentence ${answered ? (correct ? 'correct' : 'wrong') : ''}" aria-label="Твоё предложение">${draft.length ? draft.map((wi, pos) => `<button type="button" class="order-word" data-action="order-remove" data-pos="${pos}" ${answered ? 'disabled' : ''} lang="es">${esc(ex.words[wi])}</button>`).join('') : `<span class="order-placeholder">Нажимай на слова ниже, чтобы собрать предложение…</span>`}</div><div class="order-bank">${bank.map(wi => `<button type="button" class="order-bank-word" data-action="order-pick" data-word="${wi}" ${answered ? 'disabled' : ''} lang="es">${esc(ex.words[wi])}</button>`).join('')}</div><div class="order-actions">${answered ? '' : `<button type="button" class="btn btn-secondary" data-action="order-clear" ${draft.length ? '' : 'disabled'}>Сбросить</button><button type="button" class="btn btn-primary" data-action="order-check" ${actionAttrs} ${draft.length !== ex.words.length ? 'disabled' : ''}>Проверить предложение ${icon('check', 15)}</button>`}<span class="order-count">${draft.length} / ${ex.words.length} слов</span></div>${answered ? '' : `<p class="question-note">${icon('info', 14)}Нажми на слово в собранной строке, чтобы вернуть его обратно в банк.</p>`}</div>`;
    } else if (t === 'match') {
      const draft = answered ? answer : (ui.matchDraft || []);
      const sel = answered ? null : ui.matchSel;
      const selRight = answered ? null : ui.matchSelRight;
      body = `<div class="match-task"><div class="match-instructions"><span class="match-step-number">1</span><span>Выбери слово слева</span><span class="match-instruction-arrow">→</span><span class="match-step-number">2</span><span>Соедини с переводом справа</span></div><div class="match-cols"><div class="match-col">${ex.pairs.map((pr, li) => {
        const matched = draft[li] !== null && draft[li] !== undefined;
        return `<div class="match-left ${sel === li ? 'selected' : ''} ${matched ? 'matched pair-tone-' + li + (answered ? (draft[li] === li ? ' pair-correct' : ' pair-wrong') : '') : ''}" data-action="match-left" data-left="${li}" role="button" tabindex="${answered ? '-1' : '0'}" aria-disabled="${answered}" aria-label="${matched ? `Пара ${li + 1}: ${pr.left}` : `Выбрать ${pr.left}`}"><span class="pair-marker ${matched ? 'visible' : ''}">${matched ? li + 1 : '·'}</span><span class="match-left-es" lang="es">${esc(pr.left)}</span>${speakBtn(pr.left, 'Послушать')}</div>`;
      }).join('')}</div><div class="match-col">${(order || []).map(ri => {
        const matchedBy = draft.findIndex(v => v === ri);
        const isSel = selRight === ri || (sel !== null && sel !== undefined && draft[sel] === ri);
        return `<div class="match-right ${matchedBy >= 0 ? 'matched pair-tone-' + matchedBy + (answered ? (matchedBy === ri ? ' pair-correct' : ' pair-wrong') : '') : ''} ${isSel ? 'selected' : ''}" data-action="match-right" data-right="${ri}" role="button" tabindex="${answered ? '-1' : '0'}" aria-disabled="${answered}" aria-label="${matchedBy >= 0 ? `Перевод ${ex.pairs[ri].right}, пара ${matchedBy + 1}` : `Выбрать перевод ${ex.pairs[ri].right}`}"><span class="pair-marker ${matchedBy >= 0 ? 'visible' : ''}">${matchedBy >= 0 ? matchedBy + 1 : '·'}</span><span>${esc(ex.pairs[ri].right)}</span></div>`;
      }).join('')}</div></div><div class="match-status"><span class="match-status-dot"></span><span>${draft.filter(x => x !== null && x !== undefined).length} из ${ex.pairs.length} пар собрано</span><span class="match-status-note">Одинаковый номер и цвет показывают связанную пару</span></div>${answered ? '' : `<div class="order-actions"><button type="button" class="btn btn-secondary" data-action="match-clear" ${draft.some(x => x !== null && x !== undefined) ? '' : 'disabled'}>Сбросить всё</button><button type="button" class="btn btn-primary" data-action="match-check" ${actionAttrs} ${draft.some(x => x === null || x === undefined) ? 'disabled' : ''}>Проверить пары ${icon('check', 15)}</button></div>`}<p class="question-note">${icon('info', 14)}${answered ? 'Зелёные пары отмечены верно, красные стоит повторить.' : 'Нажми на уже соединённую карточку, если хочешь изменить пару.'}</p></div>`;
    } else {
      const isListen = t === 'listen';
      const listenBlock = isListen ? `<div class="listen-block"><button type="button" class="listen-btn" data-action="speak" data-text="${esc(ex.audio || ex.q)}">${icon('headphones', 22)}<span>Послушать фразу</span></button><p class="listen-hint">Внимательно прослушай испанскую фразу и выбери верный перевод. Слушать можно сколько угодно раз.</p></div>` : '';
      body = `${listenBlock}<div class="answer-options">${order.map((original, i) => {
        const optText = ex.opts[original];
        const canSpeak = isSpanishOption(optText, ex);
        return `<div class="answer-option-row"><button class="answer-option ${answered ? (original === ex.a ? 'correct' : original === answer ? 'wrong' : '') : ''}" ${actionAttrs} data-answer="${original}" ${answered ? 'disabled' : ''}><span class="answer-letter">${String.fromCharCode(65 + i)}</span><span>${esc(optText)}</span>${answered && original === ex.a ? icon('check', 18) : answered && original === answer ? icon('x', 18) : ''}</button>${canSpeak ? `<button type="button" class="opt-speak" data-action="speak" data-text="${esc(optText)}" aria-label="Послушать вариант: ${esc(optText)}">${icon('volume', 15)}</button>` : ''}</div>`;
      }).join('')}</div>${answered ? '' : `<p class="question-note">${icon('info', 14)}Выбери один вариант ответа — сразу появится подробный разбор.</p>`}`;
    }
    return `<div class="practice-question">${head}${body}${feedback}</div>`;
  }

  function lessonQuestionHTML(f) {
    const s = state.progress[f.lesson.id], i = s.question, es = f.lesson.exercises, score = s.answers.reduce((n, a, j) => n + (isCorrect(es[j], a) ? 1 : 0), 0);
    return questionHTML(es[i], s.orders[i], s.answers[i], `data-action="lesson-answer" data-id="${f.lesson.id}" data-q="${i}"`, i + 1, es.length, score, '', s.attempt);
  }
  const lbl = (long, short) => short ? `<span class="lbl-long">${long}</span><span class="lbl-short">${short}</span>` : `<span>${long}</span>`;
  function lessonActionsHTML(f) {
    const s = state.progress[f.lesson.id], id = f.lesson.id, stage = s.stage;
    if (stage === 'theory') return `<div class="lesson-action-bar" data-bar="theory"><span class="step-helper">Интерактивная теория + медиа</span><div class="lesson-action-right"><button class="text-link" data-action="lesson-stage" data-id="${id}" data-stage="speak">${icon('mic', 14)}<span>Говорение</span></button><button class="text-link hide-sm" data-action="lesson-stage" data-id="${id}" data-stage="practice">К практике</button><button class="btn btn-primary" data-action="lesson-stage" data-id="${id}" data-stage="words">${lbl('К новым словам', 'К словам')} ${icon('right', 15)}</button></div></div>`;
    if (stage === 'words') return `<div class="lesson-action-bar" data-bar="words"><button class="btn btn-secondary" data-action="lesson-stage" data-id="${id}" data-stage="theory">${icon('left', 14)}<span>Теория</span></button><div class="lesson-action-right"><button class="btn btn-secondary btn-icon-sm" data-action="lesson-stage" data-id="${id}" data-stage="speak" aria-label="Говорение">${icon('mic', 15)}<span class="hide-sm-text">Говорение</span></button><button class="btn btn-primary" data-action="lesson-stage" data-id="${id}" data-stage="practice">${lbl('Потренироваться', 'Практика')} ${icon('right', 15)}</button></div></div>`;
    if (stage === 'speak') return `<div class="lesson-action-bar" data-bar="speak"><button class="btn btn-secondary" data-action="lesson-stage" data-id="${id}" data-stage="words">${icon('left', 14)}<span>К словам</span></button><button class="btn btn-primary" data-action="lesson-stage" data-id="${id}" data-stage="practice">${lbl('Перейти к заданиям', 'К заданиям')} ${icon('right', 15)}</button></div>`;
    const answered = s.answers[s.question] !== null;
    return `<div class="lesson-action-bar" data-bar="practice"><button class="btn btn-secondary" data-action="lesson-stage" data-id="${id}" data-stage="words">${icon('left', 14)}<span>К словам</span></button><span class="step-helper action-counter">${s.question + 1} / ${s.answers.length}</span><button class="btn btn-primary" data-action="lesson-next-question" data-id="${id}" data-q="${s.question}" ${answered ? '' : 'disabled'}>${lbl('Следующее задание', 'Дальше')} ${icon('right', 15)}</button></div>`;
  }
  function lessonResultHTML(f) {
    const s = state.progress[f.lesson.id], es = f.lesson.exercises, score = s.answers.reduce((n, a, i) => n + (isCorrect(es[i], a) ? 1 : 0), 0), passed = score >= Math.ceil(es.length * .6), next = flat[nextIndex()], canNext = next && next.lesson.id !== f.lesson.id && isUnlocked(next.index), already = s.wasCompleted, moduleDone = flat.filter(x => x.unit.id === f.unit.id).every(x => isDone(x.lesson.id));
    const title = passed ? 'Урок пройден. ¡Muy bien!' : already ? 'Повторение завершено' : 'Давай закрепим ещё раз.';
    return `<section class="result-card" data-result="${passed ? 'passed' : 'retry'}"><div class="result-icon">${icon(passed ? 'check' : 'refresh', 34)}</div><h2>${title}</h2><p class="result-sub">${passed ? 'Ещё один понятный шаг в твоём испанском.' : `Для завершения нужно минимум ${Math.ceil(es.length * .6)} верных из ${es.length}. Разбор ниже поможет спокойно разобраться.`}</p><div class="result-stats"><div class="result-stat"><strong>${score} / ${es.length}</strong><span>верных ответов</span></div><div class="result-stat"><strong>+${s.xpEarned}</strong><span>XP за эту попытку</span></div><div class="result-stat"><strong>${Math.round(score / es.length * 100)}%</strong><span>результат</span></div></div>
      ${passed || already ? (canNext ? `<button class="btn btn-primary" data-action="open-lesson" data-id="${next.lesson.id}">${already ? 'Продолжить курс' : 'К следующему уроку'} ${icon('right', 17)}</button><p class="next-lesson-preview">Дальше: ${esc(next.lesson.title)}</p>` : `<button class="btn btn-primary" data-action="practice">К закреплению знаний ${icon('right', 17)}</button><p class="next-lesson-preview">Отличный момент, чтобы закрепить материал в практике.</p>`) : `<button class="btn btn-primary" data-action="retry-lesson" data-id="${f.lesson.id}">Попробовать ещё раз ${icon('refresh', 16)}</button>`}
      <div class="result-save">${icon('shield', 14)}${storageOK ? (passed ? 'Результат сохранён' + (canNext ? ' · следующий урок открыт' : '') : already ? 'Урок остаётся пройденным · результат повторения сохранён' : 'Ответы сохранены · можно вернуться к объяснению') : 'Результат в памяти · скачай копию в настройках'}</div>
      ${moduleDone && passed ? `<div class="module-finished">${icon('award', 18)}Модуль «${esc(f.unit.title)}» завершён!</div>` : ''}
      <div class="result-secondary"><button class="text-link" data-action="lesson-stage" data-id="${f.lesson.id}" data-stage="theory">${icon('book', 14)}Вернуться к теории</button><a class="text-link" href="#/course/${f.level}">${icon('route', 14)}К маршруту</a>${passed || already ? `<button class="text-link" data-action="retry-lesson" data-id="${f.lesson.id}">${icon('refresh', 14)}Повторить практику</button>` : ''}</div></section>
      <details class="answer-review" ${passed ? '' : 'open'}><summary>Разобрать ответы · ${score} из ${es.length} верно</summary>${es.map((e, i) => {
        const spk = speakableCorrect(e);
        return `<div class="answer-review-item"><h4>${icon(isCorrect(e, s.answers[i]) ? 'checkCircle' : 'info', 15)} <span>${i + 1}. ${esc(e.q)}</span> <span class="ex-type-tag">${TYPE_LABEL[exType(e)] || ''}</span></h4><p>Твой ответ: <strong>${esc(answerText(e, s.answers[i]))}</strong></p>${!isCorrect(e, s.answers[i]) ? `<p class="review-answer">Правильно: ${esc(correctText(e))}</p>` : ''}<p>${tr(e.why_ru || e.why, e.why)}</p>${spk ? `<div class="review-speak">${speakBtn(spk, 'Послушать правильный ответ')}</div>` : ''}</div>`;
      }).join('')}</details>`;
  }

  function toggleKnown(index) {
    const w = words[index];
    if (!w) return;
    const known = knownIndex().has(w.es);
    if (known) {
      state.known = state.known.filter(v => v !== w.es);
      state.review[w.es] = {due: Date.now(), interval: 0, times: state.review[w.es]?.times || 0};
    } else {
      state.known.push(w.es);
      if (!state.wordRewards.includes(w.es)) { state.wordRewards.push(w.es); state.xp += 2; }
      state.review[w.es] = {due: Date.now() + DAY, interval: 1, times: (state.review[w.es]?.times || 0) + 1};
      touchActivity('words');
    }
    save();
    if (ui.route.name === 'vocab') renderWordList();
    else render({preserveScroll: true});
  }
  const wordSearchKeys = new WeakMap();
  const foldSearch = value => value.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function filteredWords() {
    const q = foldSearch(ui.vocabQuery).trim(), known = knownIndex(), now = Date.now();
    const base = ui.vocabLevel === 'available' ? availableWords() : ui.vocabLevel === 'all' ? words : words.filter(w => w.level === ui.vocabLevel);
    return base.filter(w => {
      if (ui.vocabStatus === 'known' && !known.has(w.es)) return false;
      if (ui.vocabStatus === 'new' && known.has(w.es)) return false;
      if (ui.vocabStatus === 'due' && (!state.review[w.es] || state.review[w.es].due > now)) return false;
      if (q) {
        if (!wordSearchKeys.has(w)) wordSearchKeys.set(w, foldSearch(`${w.es} ${w.en} ${w.ru || ''}`));
        if (!wordSearchKeys.get(w).includes(q)) return false;
      }
      return true;
    });
  }
  function renderVocab() {
    $('#page').innerHTML = `${pageHeading('Слова становятся твоими.', 'Слушай, узнавай в примерах и возвращайся к ним вовремя.', `<div class="heading-actions"><button class="btn btn-primary" data-action="review" data-filtered="true">${icon('cards', 16)}Повторить карточки</button></div>`)}<div class="toolbar"><label class="search-field">${icon('search', 17)}<input type="search" data-filter="query" placeholder="Найти слово или перевод…" value="${esc(ui.vocabQuery)}" aria-label="Найти слово или перевод"></label><select class="filter-select" data-filter="level" aria-label="Уровень словаря"><option value="available" ${ui.vocabLevel === 'available' ? 'selected' : ''}>Доступные мне</option><option value="all" ${ui.vocabLevel === 'all' ? 'selected' : ''}>Все уровни</option>${DATA.levels.map(l => `<option value="${l.code}" ${ui.vocabLevel === l.code ? 'selected' : ''}>${l.code} · ${LEVEL_NAMES[l.code]}</option>`).join('')}</select><select class="filter-select" data-filter="status" aria-label="Статус изучения"><option value="all" ${ui.vocabStatus === 'all' ? 'selected' : ''}>Все слова</option><option value="new" ${ui.vocabStatus === 'new' ? 'selected' : ''}>Новые</option><option value="known" ${ui.vocabStatus === 'known' ? 'selected' : ''}>Уже знаю</option><option value="due" ${ui.vocabStatus === 'due' ? 'selected' : ''}>Пора повторить</option></select></div><div class="list-meta" id="vocab-meta" aria-live="polite" tabindex="-1"></div><div id="vocab-pages-top"></div><div class="vocab-grid" id="vocab-list"></div><div id="vocab-pages"></div>`;
    renderWordList();
  }
  const VOCAB_PAGE_SIZE = 48, MEDIA_PAGE_SIZE = 12;
  function pageControls(action, page, pages) {
    if (pages <= 1) return '';
    return `<nav class="catalog-pagination" aria-label="Страницы каталога"><button type="button" class="btn btn-secondary btn-small" data-action="${action}" data-dir="-1" ${page === 0 ? 'disabled' : ''}>${icon('left', 14)} Назад</button><span>Страница ${page + 1} из ${pages}</span><button type="button" class="btn btn-primary btn-small" data-action="${action}" data-dir="1" ${page >= pages - 1 ? 'disabled' : ''}>Дальше ${icon('right', 14)}</button></nav>`;
  }
  function renderWordList() {
    const list = filteredWords();
    if (!$('#vocab-list')) return;
    const pages = Math.max(1, Math.ceil(list.length / VOCAB_PAGE_SIZE));
    ui.vocabPage = Math.max(0, Math.min(ui.vocabPage, pages - 1));
    const start = ui.vocabPage * VOCAB_PAGE_SIZE, shown = list.slice(start, start + VOCAB_PAGE_SIZE);
    $('#vocab-meta').innerHTML = `<span>${list.length} ${plural(list.length, 'слово', 'слова', 'слов')} ${ui.vocabLevel === 'available' ? 'из открытых уроков' : 'в этой подборке'}${list.length > VOCAB_PAGE_SIZE ? ` · показаны ${start + 1}–${start + shown.length}` : ''}</span><span>${icon('checkCircle', 14)}Знакомо: ${state.known.length}</span>`;
    $('#vocab-list').innerHTML = shown.map(wordCard).join('') || `<div class="empty-state">${icon('search', 34)}<h2>Пока ничего не нашлось</h2><p>Попробуй другой запрос или убери фильтры.</p><button class="btn btn-secondary" data-action="clear-filters">Сбросить фильтры</button></div>`;
    $('#vocab-pages-top').innerHTML = $('#vocab-pages').innerHTML = pageControls('vocab-page', ui.vocabPage, pages);
    const b = $('[data-action="review"][data-filtered]');
    if (b) b.disabled = !list.length;
  }

  function startReview(filtered = false, restart = false) {
    if (!restart && state.reviewSession && state.reviewSession.index < state.reviewSession.deck.length && !filtered) { navigate('review'); return; }
    let source = filtered ? filteredWords() : dueWords();
    if (!source.length && !filtered) source = availableWords().filter(w => !knownIndex().has(w.es) && !state.review[w.es]);
    if (!source.length && !filtered) source = availableWords();
    if (!source.length) { toast('В этой подборке пока нет слов. Измени фильтры.'); return; }
    const deck = shuffle(source).slice(0, 20).map(w => w.es);
    state.reviewSession = {deck, index: 0, flipped: false, good: 0, again: 0};
    save();
    navigate('review');
  }
  function renderReview() {
    const s = state.reviewSession;
    if (!s) {
      $('#page').innerHTML = `${pageHeading('Вспомнить — значит закрепить.', 'Короткие повторения помогают словам остаться с тобой.')}<div class="empty-state">${icon('cards', 38)}<h2>Твоя первая колода готова</h2><p>Карточки собраны из открытых тебе уроков. Сначала вспомни перевод, затем переверни карточку.</p><button class="btn btn-primary" data-action="review" data-restart="true">Начать повторение ${icon('right', 16)}</button></div>`;
      return;
    }
    if (s.index >= s.deck.length) {
      $('#page').innerHTML = `${pageHeading('Вспомнить — значит закрепить.', 'Повторение завершено. Хорошая работа!')}<div class="review-layout"><section class="result-card"><div class="result-icon">${icon('cards', 32)}</div><h2>Слова стали чуть ближе.</h2><p class="result-sub">Знакомые слова вернутся позже. Сложные — через 10 минут.</p><div class="result-stats"><div class="result-stat"><strong>${s.good}</strong><span>удалось вспомнить</span></div><div class="result-stat"><strong>${s.again}</strong><span>повторим ещё</span></div><div class="result-stat"><strong>${s.deck.length}</strong><span>всего карточек</span></div></div><button class="btn btn-primary" data-action="continue">Продолжить обучение ${icon('right', 16)}</button><div class="result-secondary"><button class="text-link" data-action="review" data-restart="true">${icon('refresh', 14)}Новая подборка</button><a href="#/vocab" class="text-link">К словарю</a></div><div class="result-save">${icon('shield', 14)}Результаты повторения сохранены${storageOK ? ' на устройстве' : ' в памяти'}</div></section></div>`;
      return;
    }
    const w = wordMap.get(s.deck[s.index]);
    $('#page').innerHTML = `${pageHeading('Вспомнить — значит закрепить.', 'Не подглядывай сразу. Дай себе несколько секунд.')}<div class="review-layout"><div class="review-session-header"><a href="#/vocab" class="text-link">${icon('left', 14)}К словарю</a><span>Карточка ${s.index + 1} из ${s.deck.length}</span></div>${progressBar(s.index / s.deck.length * 100)}<div class="flash-container mt-20"><button class="icon-button review-sound" data-action="speak" data-text="${esc(w.es)}" aria-label="Послушать: ${esc(w.es)}">${icon('volume', 16)}</button><button class="flash-card ${s.flipped ? 'is-flipped' : ''}" data-action="flip-card" aria-label="${s.flipped ? 'Показать слово' : 'Показать перевод'}"><span class="flash-label">${s.flipped ? (lang() === 'en' ? 'ENGLISH TRANSLATION' : lang() === 'both' ? 'ПЕРЕВОД · RU + EN' : 'ПЕРЕВОД') : 'ESPAÑOL · ' + w.level}</span><span class="flash-word" lang="${s.flipped ? (lang() === 'en' ? 'en' : 'ru') : 'es'}">${s.flipped ? tr(w.ru || w.en, w.en) : esc(w.es)}</span>${s.flipped && w.ex ? `<span class="flash-example" lang="es">${esc(w.ex)}</span>` : ''}<span class="flash-hint">${icon('flip', 14)}${s.flipped ? 'Насколько легко удалось вспомнить?' : 'Нажми, чтобы перевернуть карточку'}</span></button></div><div class="flash-controls">${s.flipped ? `<button class="btn btn-secondary" data-action="rate-card" data-rating="again" data-index="${s.index}">${icon('refresh', 15)}Повторить ещё</button><button class="btn btn-primary" data-action="rate-card" data-rating="good" data-index="${s.index}">${icon('check', 16)}Помню уверенно</button>` : `<button class="btn btn-primary" data-action="flip-card">Показать перевод ${icon('flip', 16)}</button>`}</div><p class="review-spaced-note">${icon('clock', 13)}Уверенные ответы возвращаются через 1, 3, 7 и 14 дней.<br>Если трудно — слово появится раньше. Это нормально.</p><div class="review-stats-strip"><span>${icon('checkCircle', 15)}Вспомнил: ${s.good}</span><span>${icon('refresh', 15)}Повторить: ${s.again}</span></div></div>`;
  }
  function rateCard(rating, index) {
    const s = state.reviewSession;
    if (!s || !s.flipped || s.index !== index || s.index >= s.deck.length || !['again', 'good'].includes(rating)) return;
    const es = s.deck[s.index], old = state.review[es] || {interval: 0, times: 0};
    if (rating === 'good') {
      s.good++;
      const interval = old.interval < 1 ? 1 : old.interval < 3 ? 3 : old.interval < 7 ? 7 : old.interval < 14 ? 14 : 30;
      state.review[es] = {interval, due: Date.now() + interval * DAY, times: old.times + 1};
      if (!knownIndex().has(es)) state.known.push(es);
      if (!state.wordRewards.includes(es)) { state.wordRewards.push(es); state.xp += 2; }
    } else {
      s.again++;
      state.review[es] = {interval: 0, due: Date.now() + 600000, times: old.times + 1};
      state.known = state.known.filter(w => w !== es);
    }
    s.index++;
    s.flipped = false;
    touchActivity('reviews');
    save();
    render();
    window.scrollTo(0, 0);
  }

  function grammarHTML() {
    const entries = [
      ['Ser y estar', '<b>Ser</b>: кто это, происхождение, профессия, характер, время. <i>Soy estudiante. Es lunes.</i><br><b>Estar</b>: где находится, как дела, текущее состояние. <i>Estoy en casa. Está cansada.</i> Ловушка: <i>Madrid está en España</i> — место всегда через estar!', '<b>Ser</b>: identity, origin, profession, characteristics and time. <i>Soy estudiante. Es lunes.</i><br><b>Estar</b>: location and state. <i>Estoy en casa. Está cansada.</i> Location always uses estar: <i>Madrid está en España</i>.'],
      ['Presente · правильные глаголы', '<b>-ar:</b> hablo, hablas, habla, hablamos, habláis, hablan.<br><b>-er:</b> como, comes, come, comemos, coméis, comen.<br><b>-ir:</b> vivo, vives, vive, vivimos, vivís, viven.', '<b>-ar:</b> hablo, hablas, habla, hablamos, habláis, hablan.<br><b>-er:</b> como, comes, come, comemos, coméis, comen.<br><b>-ir:</b> vivo, vives, vive, vivimos, vivís, viven.'],
      ['Pretérito vs Imperfecto', '<b>Pretérito:</b> завершённое событие в прошлом. <i>Ayer compré pan.</i><br><b>Imperfecto:</b> фон, привычки, описания. <i>Cuando era niño, jugaba mucho.</i><br>Вместе: <i>Mientras dormía, sonó el teléfono.</i>', '<b>Pretérito:</b> a bounded, completed past event. <i>Ayer compré pan.</i><br><b>Imperfecto:</b> background, habits, descriptions. <i>Cuando era niño, jugaba mucho.</i><br><i>Mientras dormía, sonó el teléfono.</i>'],
      ['Por y para', '<b>Para:</b> цель, получатель, направление, дедлайн. <i>para aprender, para Ana, para mañana.</i><br><b>Por:</b> причина, обмен, движение сквозь место. <i>Gracias por tu ayuda. Camino por el parque.</i><br>Транспорт — предлог <b>en</b>: <i>en autobús.</i>', '<b>Para:</b> purpose, recipient, destination, deadline. <i>para aprender, para Ana, para mañana.</i><br><b>Por:</b> cause, exchange, movement through a place. <i>Gracias por tu ayuda. Camino por el parque.</i><br>Transport uses <b>en</b>: <i>en autobús.</i>'],
      ['Gustar · нравиться', '<b>Me gusta</b> + ед. ч. или инфинитив: <i>Me gusta el café. Me gusta leer.</i><br><b>Me gustan</b> + мн. ч.: <i>Me gustan los libros.</i><br>Местоимения: me, te, le, nos, os, les.', '<b>Me gusta</b> + singular noun or infinitive: <i>Me gusta el café. Me gusta leer.</i><br><b>Me gustan</b> + plural noun: <i>Me gustan los libros.</i><br>Pronouns: me, te, le, nos, os, les.'],
      ['Subjuntivo · главные шаблоны', 'При смене подлежащего после желания/сомнения: <i>Quiero que estudies.</i> Если субъект один — инфинитив: <i>Quiero estudiar.</i><br>Уверенность <i>creo que</i> → indicativo; сомнение <i>no creo que</i> → subjuntivo.', 'With a change of subject: <i>Quiero que estudies.</i> Same subject: <i>Quiero estudiar</i>.<br>Affirmative <i>creo que</i> takes indicative; <i>no creo que</i> takes subjunctive.']
    ];
    return `<div class="section-heading"><h2>Шпаргалка по грамматике</h2><span class="muted">${lang() === 'en' ? 'Quick reference · EN' : lang() === 'both' ? 'Кратко · RU + EN' : 'Кратко · на русском'}</span></div><div class="grammar-grid">${entries.map(([h, ru, en]) => `<details class="grammar-item"><summary>${h}</summary><p>${trHTML(ru, en)}</p></details>`).join('')}</div>`;
  }

  function quizPool() {
    const complete = flat.filter(f => isDone(f.lesson.id));
    const source = complete.length ? complete : [flat[Math.min(nextIndex(), flat.length - 1)]];
    return source.flatMap(f =>
      f.lesson.exercises
        .map((e, i) => ({e, i}))
        .filter(({e}) => ['choice', 'listen'].includes(exType(e)) && Array.isArray(e.opts))
        .map(({e, i}) => ({lid: f.lesson.id, ei: i, order: shuffle(e.opts.map((_, j) => j))}))
    );
  }
  function startQuiz() {
    resetDrafts();
    const items = shuffle(quizPool()).slice(0, 10);
    state.practiceSession = {kind: 'quiz', items, answers: items.map(() => null), index: 0, finished: false, reward: 0};
    save();
    navigate('practice/quiz');
  }
  function startConjugation() {
    resetDrafts();
    const verb = ui.conjVerb, time = ui.conjTime;
    const all = [...new Set(Object.values(DATA.conjugations[verb]).flat())];
    const items = shuffle([0, 1, 2, 3, 4, 5]).map(pi => {
      const correct = DATA.conjugations[verb][time][pi];
      return {verb, time, pi, options: shuffle([correct, ...shuffle(all.filter(o => o !== correct)).slice(0, 3)])};
    });
    state.practiceSession = {kind: 'conj', items, answers: items.map(() => null), index: 0, finished: false, reward: 0};
    save();
    navigate('practice/conj');
  }
  function practiceQuestion(item, kind) {
    if (kind === 'quiz') {
      const source = byId[item.lid].lesson.exercises[item.ei];
      return {type: source.type || 'choice', audio: source.audio, q: source.q, opts: item.order.map(i => source.opts[i]), a: item.order.indexOf(source.a), why: source.why, why_ru: source.why_ru || source.why};
    }
    const correct = DATA.conjugations[item.verb][item.time][item.pi];
    return {
      type: 'choice',
      audio: `${PRONOUN_SPEAK[item.pi]} ${correct}`,
      q: `${PRONOUNS[item.pi]} + ${item.verb} · ${TIMES[item.time]} = ?`,
      opts: item.options,
      a: item.options.indexOf(correct),
      why: `${PRONOUNS[item.pi]} ${correct}. ${TIMES[item.time]} · ${item.verb}. Accents are part of the spelling.`,
      why_ru: `${PRONOUNS[item.pi]} ${correct} — форма времени ${TIMES[item.time]} глагола ${item.verb}. Обращай внимание на ударения.`
    };
  }
  const speakRowsCache = new WeakMap(), speakPools = new Map();
  let speakProgressSet, speakProgressStart = -1, speakProgressPool;
  function speakRows(f) {
    if (!speakRowsCache.has(f.lesson)) speakRowsCache.set(f.lesson, lessonSpeakingItems(f).map((s, idx) => ({...s, lid:f.lesson.id, level:f.level, lessonTitle:f.lesson.title, key:`prac:${f.lesson.id}:${idx}`})));
    return speakRowsCache.get(f.lesson);
  }
  function speakPracticePool() {
    const filter = ui.speakFilter || currentLevel();
    if (filter === 'progress') {
      const done = completedIndex(), start = state.startIndex;
      if (speakProgressSet !== done || speakProgressStart !== start) {
        const next = nextIndex();
        speakProgressSet = done; speakProgressStart = start;
        speakProgressPool = flat.filter(f => done.has(f.lesson.id) || f.index <= next).flatMap(speakRows);
      }
      return speakProgressPool;
    }
    if (!speakPools.has(filter)) speakPools.set(filter, flat.filter(f => filter === 'all' || f.level === filter).flatMap(speakRows));
    return speakPools.get(filter);
  }
  function renderSpeakPracticePage() {
    const filter = ui.speakFilter || currentLevel(), pool = speakPracticePool(), size = 6;
    const pages = Math.max(1, Math.ceil(pool.length / size));
    ui.speakPage = Math.max(0, Math.min(ui.speakPage, pages - 1));
    const items = pool.slice(ui.speakPage * size, (ui.speakPage + 1) * size);
    const doneCount = items.filter(it => (ui.speakResults[it.key]?.score || 0) >= 65).length;
    const awardKey = dayString() + ':speak';
    if (doneCount >= Math.min(3, items.length) && items.length > 0 && !state.practiceAwards[awardKey]) {
      state.practiceAwards[awardKey] = true;
      state.xp += 10;
      touchActivity('practice');
      save();
      toast('Отличная разговорная разминка! +10 XP');
    }
    const navigation = `<div class="speak-pagination" aria-label="Навигация по наборам фраз"><button type="button" class="btn btn-secondary btn-small" data-action="speak-page" data-dir="-1" ${ui.speakPage === 0 ? 'disabled' : ''}>${icon('left', 14)}Назад</button><span>Набор ${ui.speakPage + 1} из ${pages}</span><button type="button" class="btn btn-primary btn-small" data-action="speak-page" data-dir="1" ${ui.speakPage >= pages - 1 ? 'disabled' : ''}>Ещё фразы ${icon('right', 14)}</button></div>`;
    $('#page').innerHTML = `<a class="back-link" href="#/practice">${icon('left', 14)}К практике</a>
    ${pageHeading('Тренажёр говорения и произношения', 'Выбирай уровень, слушай и повторяй фразы из диалогов и теории. Здесь можно тренироваться независимо от открытия уроков.')}
    <div class="media-filter-bar speak-filters" role="group" aria-label="Выбор фраз для говорения">${[['progress','Мой прогресс'], ['all','Все уровни'], ...DATA.levels.map(l => [l.code,l.code])].map(([v,label]) => `<button type="button" class="visual-tab ${filter === v ? 'active' : ''}" data-action="speak-filter" data-value="${v}" aria-pressed="${filter === v}">${esc(label)}</button>`).join('')}</div>
    <div class="info-note mb-18">${icon('mic', 18)}<p><strong>${pool.length} фраз</strong> в выбранном разделе · показаны ${pool.length ? ui.speakPage * size + 1 : 0}–${ui.speakPage * size + items.length}. В наборе зачтено: ${doneCount} из ${items.length}. За 3 фразы от 65% в одном наборе — +10 XP один раз в день${state.practiceAwards[awardKey] ? ' · сегодня получен ✓' : ''}. Процент показывает совпадение распознанного текста, а не оценку акцента; результат зависит от браузера.</p></div>
    ${navigation}<div class="speak-studio-list">${items.map((it, i) => speakingCardHTML(it, it.key, `${it.level} · ${it.lessonTitle} · Фраза ${ui.speakPage * size + i + 1}`)).join('')}</div>${navigation}`;
  }
  // Song titles identify the listening material. Practice sentences are original, not lyrics.
  const SHAKIRA_PRACTICE = [
    {title:'Estoy aquí', titleRu:'Я здесь', focus:'Estar здесь выражает местонахождение: estoy = «я нахожусь».', es:'Estoy aquí y quiero aprender contigo.', ru:'Я здесь и хочу учиться вместе с тобой.'},
    {title:'Pies descalzos, sueños blancos', titleRu:'Босые ноги, белые мечты', focus:'Pies и sueños — множественное число; прилагательные согласуются с существительными.', es:'Caminamos descalzos y soñamos en grande.', ru:'Мы идём босиком и мечтаем о большом.'},
    {title:'Antología', titleRu:'Антология', focus:'Ударение в antología отмечено графически: í.', es:'Esta antología reúne recuerdos de muchos años.', ru:'Эта антология собирает воспоминания многих лет.'},
    {title:'Ojos así', titleRu:'Такие глаза', focus:'Así означает «так» или «такой / такие» в контексте.', es:'Nunca había visto unos ojos así.', ru:'Я никогда прежде не видел таких глаз.'},
    {title:'Suerte', titleRu:'Удача', focus:'Suerte — существительное женского рода: la suerte; ¡buena suerte! — пожелание удачи.', es:'Te deseo mucha suerte en tu viaje.', ru:'Желаю тебе большой удачи в путешествии.'},
    {title:'Día de enero', titleRu:'Январский день', focus:'Día — существительное мужского рода; названия месяцев пишутся со строчной буквы.', es:'Un día de enero empezamos una nueva aventura.', ru:'Однажды в январе мы начали новое приключение.'},
    {title:'Si te vas', titleRu:'Если ты уйдёшь', focus:'После si в реальном условии используется настоящее: si te vas…', es:'Si te vas temprano, llegarás a tiempo.', ru:'Если ты уйдёшь рано, ты успеешь вовремя.'},
    {title:'Inevitable', titleRu:'Неизбежный / неизбежная', focus:'Прилагательное inevitable одинаково для мужского и женского рода в единственном числе.', es:'A veces el cambio es inevitable.', ru:'Иногда перемены неизбежны.'},
    {title:'La bicicleta', titleRu:'Велосипед', focus:'La bicicleta — слово женского рода; en bicicleta — «на велосипеде».', es:'Vamos a la playa en bicicleta.', ru:'Поедем на пляж на велосипеде.'},
    {title:'Chantaje', titleRu:'Шантаж', focus:'Chantaje — существительное мужского рода: el chantaje.', es:'No acepto el chantaje; prefiero hablar con calma.', ru:'Я не принимаю шантаж; предпочитаю спокойно поговорить.'},
    {title:'Me enamoré', titleRu:'Я влюбилась / влюбился', focus:'Me enamoré — прошедшее время indefinido глагола enamorarse.', es:'Me enamoré de esta ciudad la primera vez que la vi.', ru:'Я влюбился в этот город, когда впервые его увидел.'},
    {title:'Te felicito', titleRu:'Поздравляю тебя', focus:'Te — местоимение «тебя» перед глаголом felicito.', es:'Te felicito por haber terminado el curso.', ru:'Поздравляю тебя с окончанием курса.'},
    {title:'Monotonía', titleRu:'Монотонность', focus:'Monotonía — женского рода; ударение на í.', es:'Queremos romper la monotonía con algo nuevo.', ru:'Мы хотим разбавить однообразие чем-то новым.'},
    {title:'Acróstico', titleRu:'Акростих', focus:'Acróstico — слово с ударением на третьем слоге с конца, поэтому есть знак ударения.', es:'Escribí un acróstico con las letras de tu nombre.', ru:'Я написал акростих из букв твоего имени.'}
  ];
  function renderShakiraPage() {
    $('#page').innerHTML = `<a class="back-link" href="#/practice/media">${icon('left', 14)}К медиатеке</a>
      ${pageHeading('Испанский с Shakira', 'Разбирай названия песен, слушай оригиналы и тренируй полезные конструкции.')}
      <div class="info-note mb-18">${icon('info', 18)}<p>Название песни — настоящий материал для разбора. Фразы для тренировки ниже специально составлены для урока, <strong>это не цитаты из песен</strong>. Ссылки ведут к поиску оригинальных записей на YouTube.</p></div>
      <div class="shakira-grid">${SHAKIRA_PRACTICE.map((x, i) => `<article class="media-card song-card shakira-card">
        <div class="media-card-top"><span class="media-badge song-badge">${icon('music',13)} Песня ${i + 1} из ${SHAKIRA_PRACTICE.length}</span></div>
        <h2 lang="es">${esc(x.title)}</h2><p class="shakira-translation">${esc(x.titleRu)}</p>
        <div class="media-spotlight">${icon('sparkles',14)}<span>${esc(x.focus)}</span></div>
        <p class="shakira-label">УЧЕБНАЯ ФРАЗА · НЕ ЦИТАТА</p><p class="shakira-phrase" lang="es">${esc(x.es)}</p><p class="shakira-translation">${esc(x.ru)}</p>
        <div class="song-actions">${speakBtn(x.es, 'Послушать учебную фразу')}<button type="button" class="speak-btn slow-btn" data-action="speak-slow" data-text="${esc(x.es)}">🐢 Медленно</button><button type="button" class="speak-btn mic-mini-btn" data-action="pronounce-modal" data-text="${esc(x.es)}" data-ru="${esc(x.ru)}">${icon('mic', 13)}<span>Произнести</span></button><a class="yt-link" href="https://www.youtube.com/results?search_query=${encodeURIComponent('Shakira ' + x.title)}" target="_blank" rel="noopener noreferrer">Найти песню ↗</a></div>
      </article>`).join('')}</div>`;
  }
  function renderMediaHubPage() {
    const flt = ui.mediaFilter || 'unlocked';
    const list = flat.filter(f => flt === 'unlocked' ? (isUnlocked(f.index) || f.index <= nextIndex()) : flt === 'all' ? true : f.level === flt);
    const pages = Math.max(1, Math.ceil(list.length / MEDIA_PAGE_SIZE));
    ui.mediaPage = Math.max(0, Math.min(ui.mediaPage, pages - 1));
    const start = ui.mediaPage * MEDIA_PAGE_SIZE, shown = list.slice(start, start + MEDIA_PAGE_SIZE);
    $('#page').innerHTML = `<a class="back-link" href="#/practice">${icon('left', 14)}К практике</a>
    ${pageHeading('Живой испанский: песни, мемы и сценки', 'Музыка, учебные фразы, юмор и мини-диалоги в понятном контексте.', `<a class="btn btn-primary btn-small" href="#/practice/shakira">${icon('music', 14)}Подборка Shakira ${icon('right', 14)}</a>`)}
    <div class="media-filter-bar" role="tablist">
      ${[['unlocked', 'Уже по силам мне'], ['all', `Все ${flat.length} уроков`], ...DATA.levels.map(l => [l.code, l.code])].map(([v, lbl]) => `<button type="button" class="visual-tab ${flt === v ? 'active' : ''}" data-action="set-media-filter" data-value="${v}">${esc(lbl)}</button>`).join('')}
    </div>
    <div class="list-meta" aria-live="polite"><span>Материалы ${list.length ? start + 1 : 0}–${start + shown.length} из ${list.length}</span></div>${pageControls('media-page', ui.mediaPage, pages)}
    <div class="media-hub-stack">${shown.map(f => `<section class="media-hub-lesson">
      <div class="media-hub-lesson-head">
        <div><span class="small-badge">${f.level}</span> <strong>${esc(f.lesson.title)}</strong></div>
        <button type="button" class="btn btn-secondary btn-small" data-action="open-lesson" data-id="${f.lesson.id}">К уроку ${icon('right', 13)}</button>
      </div>
      ${mediaUnlockHTML(f, true)}
    </section>`).join('')}</div>${pageControls('media-page', ui.mediaPage, pages)}`;
  }

  function renderPractice(mode) {
    if (mode === 'speak') { renderSpeakPracticePage(); return; }
    if (mode === 'media') { renderMediaHubPage(); return; }
    if (mode === 'shakira') { renderShakiraPage(); return; }
    if (mode) {
      if (!state.practiceSession || state.practiceSession.kind !== mode) {
        $('#page').innerHTML = `${pageHeading(mode === 'quiz' ? 'Вспомним изученное?' : 'Глаголы в твоём ритме.', 'Немного практики, чтобы знания стали увереннее.')}<div class="empty-state">${icon('target', 38)}<h2>Всё готово к тренировке</h2><p>${mode === 'quiz' ? 'Вопросы будут только из пройденных уроков. Если ты ещё не начинал курс — из первого открытого урока.' : 'Шесть форм одного глагола. Можно выбрать другой глагол и время на странице практики.'}</p><button class="btn btn-primary" data-action="${mode === 'quiz' ? 'start-quiz' : 'start-conj'}">Начать ${icon('right', 15)}</button></div>`;
        return;
      }
      renderPracticePlayer();
      return;
    }
    const pool = quizPool(), s = state.practiceSession;
    $('#page').innerHTML = `${pageHeading('Не просто знать. Уметь.', 'Закрепляй пройденное, тренируй произношение вслух и проверяй себя на реальных песнях и мемах.')}${s && !s.finished ? `<div class="info-note practice-resume-banner">${icon('clock', 18)}<p>У тебя есть незаконченная тренировка. <a class="text-link" href="#/practice/${s.kind}">Продолжить с задания ${s.index + 1} ${icon('right', 13)}</a></p></div>` : ''}<div class="practice-cards">
      <article class="practice-mode-card"><div class="mode-icon">${icon('mic', 24)}</div><h2>Говорение и произношение</h2><p>Произноси живые испанские фразы в микрофон: умный разбор подсветит каждое слово, покажет транскрипцию и даст записать свой голос.</p><div class="lesson-meta"><span>${icon('mic', 14)}Распознавание речи</span><span>${icon('star', 14)}+10 XP в день</span></div><a class="btn btn-primary" href="#/practice/speak">Тренировать речь ${icon('right', 16)}</a></article>
      <article class="practice-mode-card"><div class="mode-icon mode-icon-warm">${icon('music', 24)}</div><h2>Песни, мемы и сценки</h2><p>Музыка, учебные фразы, понятные мемы и озвученные сценки к каждому уроку — убедись, сколько ты уже понимаешь!</p><div class="lesson-meta"><span>${icon('music', 14)}${flat.length} хитов и мемов</span><span>${icon('film', 14)}Живой контекст</span></div><a class="btn btn-secondary" href="#/practice/media">Открыть медиатеку ${icon('right', 16)}</a></article>
      <article class="practice-mode-card"><div class="mode-icon mode-icon-warm">${icon('music', 24)}</div><h2>Испанский с Shakira</h2><p>14 песен: разбор названий, учебные фразы, озвучка и тренировка произношения.</p><a class="btn btn-secondary" href="#/practice/shakira">Открыть подборку ${icon('right', 16)}</a></article>
      <article class="practice-mode-card"><div class="mode-icon">${icon('target', 24)}</div><h2>Проверка по пройденному</h2><p>Только знакомые темы из завершённых уроков: выбор ответа и аудирование. После каждого шага — понятный разбор.</p><div class="lesson-meta"><span>${icon('clock', 14)}3–5 мин</span><span>${icon('checkCircle', 14)}${Math.min(pool.length, 10)} заданий</span></div><button class="btn btn-primary" data-action="start-quiz">Проверить себя ${icon('right', 16)}</button></article>
      <article class="practice-mode-card"><div class="mode-icon mode-icon-warm">${icon('pen', 23)}</div><h2>Глаголы без запинки</h2><p>Один глагол, одно время, все шесть лиц подряд с озвучкой. Лучший способ довести спряжения до автоматизма.</p><div class="mode-controls"><label>Глагол<select class="filter-select" data-conj="verb">${Object.entries(VERBS).map(([v, label]) => `<option value="${v}" ${ui.conjVerb === v ? 'selected' : ''}>${label}</option>`).join('')}</select></label><label>Время<select class="filter-select" data-conj="time">${Object.entries(TIMES).map(([t, label]) => `<option value="${t}" ${ui.conjTime === t ? 'selected' : ''}>${label}</option>`).join('')}</select></label></div><button class="btn btn-secondary" data-action="start-conj">Потренироваться ${icon('right', 16)}</button></article>
    </div><div class="info-note">${icon('info', 18)}<p>За успешную тренировку начисляется +10 XP один раз в день для каждого режима. Повторять можно сколько угодно.</p></div>${grammarHTML()}`;
  }
  function finishPractice() {
    const s = state.practiceSession;
    if (!s || s.finished || s.answers.some(a => a === null)) return;
    s.finished = true;
    const score = s.answers.reduce((n, a, i) => n + (a === practiceQuestion(s.items[i], s.kind).a ? 1 : 0), 0), key = dayString() + ':' + s.kind;
    if (score >= Math.ceil(s.items.length * .6) && !state.practiceAwards[key]) { state.practiceAwards[key] = true; state.xp += 10; s.reward = 10; }
    touchActivity('practice');
    save();
  }
  function renderPracticePlayer() {
    const s = state.practiceSession;
    if (s.answers.every(a => a !== null) && !s.finished) finishPractice();
    const score = s.answers.reduce((n, a, i) => n + (a === practiceQuestion(s.items[i], s.kind).a ? 1 : 0), 0);
    const h = s.kind === 'quiz' ? 'Проверка по пройденному' : 'Глаголы без запинки';
    if (s.finished) {
      $('#page').innerHTML = `<a class="back-link" href="#/practice">${icon('left', 14)}К практике</a>${pageHeading(h, 'Каждое повторение делает знания прочнее.')}<div class="practice-player"><section class="result-card"><div class="result-icon">${icon(score >= Math.ceil(s.items.length * .6) ? 'check' : 'refresh', 33)}</div><h2>Тренировка завершена.</h2><p class="result-sub">${score >= Math.ceil(s.items.length * .6) ? 'Отличная работа. Теперь можно двигаться дальше.' : 'Есть, что повторить. Разбор ответов — ниже.'}</p><div class="result-stats"><div class="result-stat"><strong>${score} / ${s.items.length}</strong><span>верных ответов</span></div><div class="result-stat"><strong>+${s.reward}</strong><span>XP за тренировку</span></div></div><button class="btn btn-primary" data-action="continue">Продолжить курс ${icon('right', 16)}</button><div class="result-secondary"><button class="text-link" data-action="${s.kind === 'quiz' ? 'start-quiz' : 'start-conj'}">${icon('refresh', 14)}Ещё раз</button><a class="text-link" href="#/practice">Другой режим</a></div><div class="result-save">${icon('shield', 14)}${s.reward ? 'Бонус начислен автоматически' : 'Бонус: 60% верных, один раз в день в каждом режиме'}</div></section><details class="answer-review"><summary>Разобрать ${s.items.length} ответов</summary>${s.items.map((it, i) => {
        const e = practiceQuestion(it, s.kind);
        const spk = speakableCorrect(e);
        return `<div class="answer-review-item"><h4>${icon(s.answers[i] === e.a ? 'checkCircle' : 'info', 15)} <span>${esc(e.q)}</span></h4><p>Твой ответ: <strong>${esc(e.opts[s.answers[i]])}</strong></p><p class="review-answer">Правильно: ${esc(e.opts[e.a])}</p><p>${tr(e.why_ru || e.why, e.why)}</p>${spk ? `<div class="review-speak">${speakBtn(spk, 'Послушать правильный ответ')}</div>` : ''}</div>`;
      }).join('')}</details></div>`;
      return;
    }
    const i = s.index, q = practiceQuestion(s.items[i], s.kind), answered = s.answers[i] !== null;
    $('#page').innerHTML = `<a class="back-link" href="#/practice">${icon('left', 14)}К практике</a>${pageHeading(h, s.kind === 'quiz' ? 'Знакомые темы, новые уверенные ответы.' : 'Обрати внимание на лицо, время и ударение.')}<div class="practice-player">${questionHTML(q, q.opts.map((_, j) => j), s.answers[i], `data-action="practice-answer" data-q="${i}"`, i + 1, s.items.length, score)}<div class="lesson-action-bar" data-bar="practice"><span class="step-helper">Ответы сохраняются автоматически</span><button class="btn btn-primary" data-action="practice-next" data-q="${i}" ${answered ? '' : 'disabled'}>${lbl('Следующее задание', 'Дальше')} ${icon('right', 15)}</button></div></div>`;
  }
  function answerPractice(qi, answer) {
    const s = state.practiceSession;
    if (!s || s.finished || s.index !== qi || s.answers[qi] !== null) return;
    const q = practiceQuestion(s.items[qi], s.kind);
    if (!Number.isInteger(answer) || answer < 0 || answer >= q.opts.length) return;
    s.answers[qi] = answer;
    touchActivity('answers');
    if (s.answers.every(a => a !== null)) finishPractice();
    else save();
    render({preserveScroll: !s.finished});
    if (s.finished) window.scrollTo(0, 0);
  }
  function nextPractice(qi) {
    const s = state.practiceSession;
    if (!s || s.finished || s.index !== qi || s.answers[qi] === null) return;
    const i = s.answers.findIndex((a, j) => j > qi && a === null);
    if (i < 0) { finishPractice(); render(); window.scrollTo(0, 0); return; }
    s.index = i;
    save();
    render();
    revealQuestion();
  }

  function renderProgress() {
    const days = Array.from({length: 7}, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - (6 - i));
      return {key: dayString(d), label: new Intl.DateTimeFormat('ru-RU', {weekday: 'short'}).format(d)};
    });
    const maxSeconds = Math.max(state.settings.goal * 60, ...days.map(d => state.activity[d.key]?.seconds || 0));
    const achievements = [
      {ic:'leaf', title:'Первый шаг', desc:'Завершить первый урок', ok:state.completed.length >= 1},
      {ic:'star', title:'Появляется привычка', desc:'Набрать первые 100 XP', ok:state.xp >= 100},
      {ic:'cards', title:'Слова с тобой', desc:'Отметить 25 знакомых слов', ok:state.known.length >= 25},
      {ic:'flame', title:'Неделя для себя', desc:'Учиться 7 дней подряд', ok:streak() >= 7},
      {ic:'award', title:'Основы позади', desc:'Пройти все уроки маршрута A1', ok:flat.filter(f => f.level === 'A1').every(f => isDone(f.lesson.id))}
    ];
    const metrics = [
      ['book', `${state.completed.length}<span class="metric-total"> / ${flat.length}</span>`, 'уроков пройдено'],
      ['cards', state.known.length, 'знакомых слов'],
      ['star', state.xp, 'опыта · XP'],
      ['flame', streak(), plural(streak(), 'день подряд', 'дня подряд', 'дней подряд')]
    ];
    $('#page').innerHTML = `${pageHeading('Посмотри, сколько уже позади.', 'Прогресс — это не скорость. Это шаги, которые ты делаешь.')}<div class="metric-grid">${metrics.map(([ic, v, label]) => `<div class="metric-card">${icon(ic, 22)}<div class="metric-value">${v}</div><div class="metric-label">${label}</div></div>`).join('')}</div><div class="progress-grid"><div><section class="panel"><div class="panel-header"><h3>Твой маршрут по уровням</h3>${icon('route', 19)}</div>${DATA.levels.map(l => {
      const ls = flat.filter(f => f.level === l.code), n = ls.filter(f => isDone(f.lesson.id)).length;
      return `<div class="level-progress-row"><div><a href="#/course/${l.code}"><strong>${l.code} · ${l.name}</strong></a><span>${n} / ${ls.length} уроков · ${Math.round(n / ls.length * 100)}%</span></div>${progressBar(n / ls.length * 100)}</div>`;
    }).join('')}</section><section class="panel backup-panel"><h3>Синхронизация и резервная копия</h3><p>${cloud.enabled ? `Подключено облако для профиля <strong>${esc(cloud.user)}</strong> (${cloud.mode === 'sheets' ? 'Google Таблица' : 'Сервер Render / Cloudflare'}). Твои уроки, слова и заметки синхронизируются между телефоном и компьютером.` : 'Подключи бесплатную Google Таблицу или сервер по логину и паролю, чтобы заниматься с телефона и компьютера без потери прогресса.'}</p><div class="backup-buttons"><button class="btn btn-primary" data-action="sync-modal">${icon('cloud', 15)}${cloud.enabled ? 'Настройки синхронизации' : 'Подключить облако'}</button><button class="btn btn-secondary" data-action="export">${icon('download', 15)}Скачать JSON</button><button class="btn btn-secondary" data-action="import">${icon('upload', 15)}Из файла</button></div></section><div class="info-note mt-20">${icon('info', 18)}<p>Процент показывает пройденные уроки маршрута, а не официальный экзамен CEFR. Навыки растут вместе с разговорной практикой, чтением и аудированием.</p></div></div><div><section class="panel"><h3>Последние 7 дней</h3><p class="activity-subtitle">Время активного обучения · минуты</p><div class="week-chart">${days.map(d => {
      const seconds = state.activity[d.key]?.seconds || 0;
      return `<div class="chart-day ${d.key === dayString() ? 'today' : ''}"><span class="chart-value">${seconds ? Math.floor(seconds / 60) : '—'}</span><div class="chart-bar-track" title="${d.key}: ${Math.floor(seconds / 60)} мин"><div class="chart-bar" style="height:${seconds ? Math.max(6, seconds / maxSeconds * 100) : 0}%"></div></div><small>${d.label}</small></div>`;
    }).join('')}</div></section><section class="panel mt-20"><h3>Маленькие победы</h3><div class="badge-list">${achievements.map(a => `<div class="achievement ${a.ok ? 'earned' : ''}"><span class="achievement-icon">${icon(a.ic, 20)}</span><div><h4>${a.title}</h4><p>${a.desc}</p></div>${a.ok ? icon('check', 16) : ''}</div>`).join('')}</div></section></div></div>`;
  }

  function modal(title, content) {
    const dialog = $('#modal');
    $('#modal-content').innerHTML = `<div class="modal-content"><div class="modal-header"><h2 id="modal-title">${title}</h2><button class="icon-button" data-action="close-modal" aria-label="Закрыть">${icon('x', 17)}</button></div>${content}</div>`;
    dialog.setAttribute('aria-labelledby', 'modal-title');
    if (!dialog.open) dialog.showModal();
  }
  function closeModal() { const d = $('#modal'); if (d.open) d.close(); $('#modal-content').innerHTML = ''; ui.pendingImport = null; ui.activeModalPron = null; }

  const GS_SCRIPT = `function sha256Hex_(t){var r=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,t,Utilities.Charset.UTF_8),o='';for(var i=0;i<r.length;i++){var b=(r[i]<0?r[i]+256:r[i]).toString(16);o+=(b.length===1?'0':'')+b;}return o;}
function ensureSheets_(){var ss=SpreadsheetApp.getActiveSpreadsheet(),d=ss.getSheetByName('Дашборд');if(!d){d=ss.insertSheet('Дашборд');d.appendRow(['Логин','Обновлено (UTC)','Урок','Пройдено уроков','Слов','XP','Дней подряд','Устройство']);}var s=ss.getSheetByName('Хранилище');if(!s){s=ss.insertSheet('Хранилище');s.appendRow(['user','pass_hash','updated_at','state_json']);}return {dash:d,store:s};}
function jsonOut_(o){return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);}
function doGet(){return jsonOut_({ok:true,service:'Ruta Google Sheets Sync'});}
function doPost(e){var lock=LockService.getScriptLock();lock.waitLock(15000);try{var body=JSON.parse((e&&e.postData&&e.postData.contents)||'{}'),user=String(body.user||'').trim().toLowerCase().replace(/[^a-z0-9а-яё_.-]/gi,'').slice(0,48),token=String(body.token||''),action=String(body.action||'sync');if(!user||user.length<2)return jsonOut_({ok:false,error:'Укажите логин (от 2 символов).'});if(!token||token.length<4)return jsonOut_({ok:false,error:'Укажите пароль (от 4 символов).'});var passHash=sha256Hex_('ruta:'+user+':'+token),sh=ensureSheets_(),rows=sh.store.getDataRange().getValues(),ri=-1,ex=null;for(var i=1;i<rows.length;i++){if(String(rows[i][0])===user){ri=i+1;ex={passHash:String(rows[i][1]||''),updatedAt:Number(rows[i][2]||0),state:rows[i][3]?JSON.parse(String(rows[i][3])):null};break;}}if(ex&&ex.passHash!==passHash)return jsonOut_({ok:false,error:'Неверный пароль для этого логина.'});if(action==='pull')return jsonOut_({ok:true,state:ex?ex.state:null,updatedAt:ex?ex.updatedAt:0});if(body.state&&typeof body.state==='object'){var st=body.state,ts=Number(st.updatedAt||Date.now()),raw=JSON.stringify(st);if(ri===-1)sh.store.appendRow([user,passHash,ts,raw]);else sh.store.getRange(ri,2,1,3).setValues([[passHash,ts,raw]]);var dr=sh.dash.getDataRange().getValues(),di=-1;for(var j=1;j<dr.length;j++){if(String(dr[j][0])===user){di=j+1;break;}}var row=[user,new Date().toISOString().slice(0,19).replace('T',' '),String(st.activeLesson||'a1u1l1'),(st.completed||[]).length,(st.known||[]).length,Number(st.xp||0),Number(st.streak||0),String(body.device||'web')];if(di===-1)sh.dash.appendRow(row);else sh.dash.getRange(di,1,1,8).setValues([row]);return jsonOut_({ok:true,saved:true,updatedAt:ts,state:st});}return jsonOut_({ok:true,state:ex?ex.state:null,updatedAt:ex?ex.updatedAt:0});}catch(err){return jsonOut_({ok:false,error:String(err.message||err)});}finally{lock.releaseLock();}}`;

  function syncModal(modeOverride = null) {
    if (modeOverride) cloud.mode = modeOverride;
    const isSheets = cloud.mode === 'sheets';
    const lastStr = cloud.lastSync ? new Intl.DateTimeFormat('ru-RU', {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'}).format(new Date(cloud.lastSync)) : 'ещё не выполнялась';
    modal('Синхронизация между устройствами', `<p>Занимайся с телефона и компьютера под своим логином и паролем — прогресс, выученные слова и заметки объединяются автоматически и не попадают в GitHub.</p>
    <div class="sync-mode-tabs" role="tablist"><button type="button" class="goal-option ${isSheets ? 'selected' : ''}" data-action="sync-mode" data-value="sheets">${icon('cards', 14)}Google Таблица (бесплатно)</button><button type="button" class="goal-option ${!isSheets ? 'selected' : ''}" data-action="sync-mode" data-value="server">${icon('cloud', 14)}Сервер Render / Cloudflare</button></div>
    ${isSheets ? `<details class="sync-guide"><summary>${icon('info', 15)}<span>Как за 2 минуты подключить свою Google Таблицу</span>${icon('down', 15, 'chevron')}</summary><div class="sync-guide-body"><ol><li>Открой <strong>sheets.new</strong> (новая пустая таблица в твоём Google Диске).</li><li>В верхнем меню выбери <strong>Расширения → Apps Script</strong>.</li><li>Нажми кнопку ниже <strong>«Скопировать скрипт»</strong>, вставь его вместо пустого кода и нажми Сохранить.</li><li>Нажми <strong>Начать развертывание → Новое развертывание → Веб-приложение</strong>, выбери <em>Доступ: Все (Anyone)</em> и скопируй ссылку <code>…/exec</code> сюда.</li></ol><button type="button" class="btn btn-secondary btn-small" data-action="copy-gs-script">${icon('copy', 14)}Скопировать готовый скрипт для Google Таблицы</button></div></details>` : `<div class="modal-info">Если сайт развёрнут на <strong>Render</strong> (через встроенный <code>server.js</code>) или <strong>Cloudflare Pages + KV</strong>, поле адреса можно оставить пустым — используется встроенный <code>/api/sync</code>.</div>`}
    <div class="sync-form">
      ${isSheets ? `<label class="sync-label">URL веб-приложения Google Apps Script (…/exec)<input class="sync-input" id="sync-url" type="url" placeholder="https://script.google.com/macros/s/.../exec" value="${esc(cloud.url)}" autocomplete="off"></label>` : `<label class="sync-label">Адрес сервера (необязательно, по умолчанию /api/sync)<input class="sync-input" id="sync-url" type="text" placeholder="/api/sync или https://твой-сайт.onrender.com/api/sync" value="${esc(cloud.url)}" autocomplete="off"></label>`}
      <div class="sync-row-2">
        <label class="sync-label">Твой логин (профиль)<input class="sync-input" id="sync-user" type="text" placeholder="например: alex" value="${esc(cloud.user)}" autocomplete="username"></label>
        <label class="sync-label">Пароль / секретный токен<input class="sync-input" id="sync-token" type="password" placeholder="минимум 4 символа" value="${esc(cloud.token)}" autocomplete="current-password"></label>
      </div>
      <div class="settings-row mt-12"><div><h3>Автосинхронизация</h3><p>Отправлять изменения после каждого урока и слова (${lastStr})</p></div><button type="button" class="toggle" role="switch" aria-checked="${cloud.auto}" data-action="toggle-sync-auto" aria-label="Автосинхронизация"></button></div>
    </div>
    <div class="settings-actions sync-actions">${cloud.enabled ? `<button type="button" class="danger-link" data-action="sync-disconnect">Отключить на этом устройстве</button>` : `<span></span>`}<div class="backup-buttons"><button type="button" class="btn btn-primary" data-action="sync-save-run">${icon('refresh', 15)}${syncBusy ? 'Синхронизация…' : 'Сохранить и синхронизировать'}</button></div></div>`);
  }

  async function installApp() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice.catch(() => null);
      if (choice?.outcome === 'accepted') { deferredInstallPrompt = null; toast('Приложение Ruta установлено!'); }
      return;
    }
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent);
    modal('Установить Ruta как приложение', `<p>Сайт настроен как полноценное PWA-приложение: он открывается на весь экран без адресной строки и работает даже офлайн в дороге.</p>
    ${isIOS ? `<div class="help-step"><span>iOS</span><div><h3>На iPhone / iPad (Safari или Chrome)</h3><p>Нажми кнопку <strong>«Поделиться»</strong> (квадрат со стрелкой вверх внизу экрана) и выбери пункт <strong>«На экран „Домой“»</strong>.</p></div></div>` : `<div class="help-step"><span>01</span><div><h3>В Google Chrome (телефон или компьютер)</h3><p>Открой меню браузера <strong>⋮</strong> (три точки в правом верхнем углу) или значок установки в адресной строке и нажми <strong>«Установить приложение» / «Добавить на главный экран»</strong>.</p></div></div>`}
    <div class="help-step"><span>TG</span><div><h3>Быстрый запуск через Telegram-бота</h3><p>В BotFather отправь команду <code>/newapp</code> или настрой кнопку меню (Menu Button), указав ссылку на свой сайт на Render или Cloudflare — Ruta будет мгновенно открываться прямо внутри Telegram!</p></div></div>
    <button class="btn btn-primary btn-full" data-action="close-modal">Понятно ${icon('check', 15)}</button>`);
  }

  function settingsModal() {
    modal('Твой ритм и приложение', `<p>Здесь нет гонки за очками. Настрой удобный темп, синхронизацию и доступ к урокам.</p>
    <section class="settings-group"><div class="settings-row"><div><h3>Облачная синхронизация</h3><p>${cloud.enabled ? `Активен профиль «${esc(cloud.user)}» (${cloud.mode === 'sheets' ? 'Google Таблица' : 'Сервер'})` : 'Google Таблица или сервер по логину и паролю'}</p></div><button class="btn btn-secondary btn-small" data-action="sync-modal">${icon('cloud', 14)}${cloud.enabled ? 'Открыть' : 'Подключить'}</button></div></section>
    <section class="settings-group"><div class="settings-row"><div><h3>Установить как приложение</h3><p>Запуск с главного экрана через Chrome, iOS или Telegram</p></div><button class="btn btn-secondary btn-small" data-action="install-app">${icon('smartphone', 14)}Установить</button></div></section>
    <section class="settings-group"><div class="settings-row"><div><h3>Свободный доступ ко всем урокам</h3><p>Открывать любые темы A1–C2 сразу, не проходя предыдущие</p></div><button class="toggle" role="switch" aria-checked="${!!state.settings.freeNav}" aria-label="Свободный доступ ко всем урокам" data-action="toggle-free-nav"></button></div></section>
    <section class="settings-group"><h3>Ежедневная цель</h3><p>Считаем время, когда ты читаешь урок или отвечаешь на задания.</p><div class="goal-options">${[10, 15, 20, 30].map(n => `<button class="goal-option ${state.settings.goal === n ? 'selected' : ''}" data-action="set-goal" data-value="${n}" aria-pressed="${state.settings.goal === n}">${n} минут</button>`).join('')}</div></section><section class="settings-group"><h3>Язык объяснений</h3><p>На каком языке показывать грамматику, переводы слов и разбор ответов на всех уровнях A1–C2.</p><div class="goal-options lang-options">${[['ru','Русский'],['en','English'],['both','RU + EN']].map(([v, t]) => `<button class="goal-option ${lang() === v ? 'selected' : ''}" data-action="set-lang" data-value="${v}" aria-pressed="${lang() === v}">${t}</button>`).join('')}</div></section><section class="settings-group"><div class="settings-row"><div><h3>Озвучка по нажатию</h3><p>Произношение испанскими голосами браузера</p></div><button class="toggle" role="switch" aria-checked="${state.settings.audio}" aria-label="Разрешить озвучку" data-action="toggle-audio"></button></div><select class="filter-select setting-select" data-setting="voice" aria-label="Вариант испанского произношения"><option value="es-ES" ${state.settings.voice === 'es-ES' ? 'selected' : ''}>Испания · español de España</option><option value="es-MX" ${state.settings.voice === 'es-MX' ? 'selected' : ''}>Мексика · español de México</option></select><select class="filter-select setting-select" data-setting="rate" aria-label="Скорость произношения"><option value="0.75" ${state.settings.rate === .75 ? 'selected' : ''}>Медленно · 0,75×</option><option value="0.9" ${state.settings.rate === .9 ? 'selected' : ''}>Спокойно · 0,9×</option><option value="1" ${state.settings.rate === 1 ? 'selected' : ''}>Обычная скорость · 1×</option></select></section><section class="settings-group"><h3>Резервная копия JSON</h3><p>Дополнительно можно в любой момент сохранить прогресс файлом.</p><div class="backup-buttons mt-20"><button class="btn btn-secondary btn-small" data-action="export">${icon('download', 14)}Скачать</button><button class="btn btn-secondary btn-small" data-action="import">${icon('upload', 14)}Восстановить</button></div></section><div class="settings-actions"><button class="danger-link" data-action="reset-confirm">Сбросить прогресс…</button><button class="btn btn-primary btn-small" data-action="close-settings">Готово ${icon('check', 14)}</button></div>`);
  }
  function helpModal() {
    modal('Un paso a la vez.', `<p>Один шаг за раз. Ruta помогает учить испанский последовательно, без хаоса и угадываний.</p><div class="help-step"><span>01</span><div><h3>Следуй одному маршруту</h3><p>На обзоре всегда ждёт твой следующий урок: понятная теория с примерами и озвучкой, новые слова и разнообразная практика.</p></div></div><div class="help-step"><span>02</span><div><h3>Закончил — двигайся дальше</h3><p>После последнего ответа результат сохраняется сам. Набери не менее 60% и нажми «К следующему уроку» — он откроется сразу.</p></div></div><div class="help-step"><span>03</span><div><h3>Возвращайся к важному</h3><p>Тренируй карточки по интервалам, спряжения глаголов и пройденные темы. Текущий этап и ответы сохраняются после каждого клика.</p></div></div><div class="modal-info">Прогресс хранится локально в твоём браузере. Для переноса на другое устройство скачай JSON-копию в настройках.</div><button class="btn btn-primary btn-full" data-action="help-continue">Понятно. Продолжим ${icon('right', 16)}</button>`);
  }
  function resetConfirm() {
    modal('Начать маршрут заново?', `<p>Это удалит завершённые уроки, слова, ответы и заметки из этого браузера. Сначала можно скачать резервную копию.</p><button class="btn btn-secondary btn-small mt-20" data-action="export">${icon('download', 14)}Скачать копию</button><div class="modal-info">Чтобы подтвердить, введи <strong>СБРОСИТЬ</strong>. Ничего не удалится до подтверждения.</div><input class="reset-input" id="reset-input" type="text" autocomplete="off" placeholder="СБРОСИТЬ" aria-label="Подтверждение сброса"><div class="settings-actions"><button class="btn btn-secondary" data-action="settings">Отмена</button><button class="btn btn-danger" data-action="reset" id="reset-button" disabled>Сбросить прогресс</button></div>`);
  }
  function exportProgress() {
    try {
      const blob = new Blob([JSON.stringify({...state, exportedAt: new Date().toISOString(), app: 'Ruta Español'}, null, 2)], {type: 'application/json'});
      const url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url;
      a.download = `ruta-progress-${dayString()}.json`;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 3000);
      toast('Копия прогресса подготовлена к скачиванию.');
    } catch (error) { toast('Не удалось создать копию. Попробуй ещё раз.', true); }
  }
  async function prepareImport(file) {
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) { toast('Файл слишком большой. Выбери JSON-копию Ruta до 3 МБ.', true); return; }
    try {
      const raw = JSON.parse(await file.text());
      if (!Array.isArray(raw.completed) || !Array.isArray(raw.known) || !('xp' in raw)) throw new Error('Not a Ruta backup');
      const imported = normalize(raw);
      ui.pendingImport = imported;
      modal('Восстановить твою копию?', `<p>В файле: <strong>${imported.completed.length} уроков</strong>, <strong>${imported.known.length} слов</strong> и <strong>${imported.xp} XP</strong>.</p><div class="modal-info">Текущий прогресс в этом браузере будет заменён данными из файла. Сначала можно скачать текущую копию.</div><div class="backup-buttons"><button class="btn btn-secondary btn-small" data-action="export">${icon('download', 14)}Скачать текущий</button></div><div class="settings-actions"><button class="btn btn-secondary" data-action="close-modal">Отмена</button><button class="btn btn-primary" data-action="confirm-import">Восстановить ${icon('check', 15)}</button></div>`);
    } catch (error) { toast('Это не копия прогресса Ruta. Текущие данные не изменены.', true); }
    finally { $('#import-input').value = ''; }
  }
  function placementStart() { ui.placement = {index: 0, answers: [], selected: null, orders: DATA.placement.map(e => shuffle(e.opts.map((_, i) => i))), finished: false, recommendation: 0}; renderPlacement(); }
  function renderPlacement() {
    const p = ui.placement;
    if (!p) return;
    if (p.index >= DATA.placement.length) {
      const score = p.answers.reduce((n, a, i) => n + (a === DATA.placement[i].a ? 1 : 0), 0);
      p.recommendation = score >= 8 ? flat.findIndex(f => f.level === 'B1') : score >= 6 ? flat.findIndex(f => f.level === 'A2') : score >= 4 ? Math.max(0, flat.findIndex(f => f.unit.id === 'a1u3')) : 0;
      p.finished = true;
      const f = flat[p.recommendation];
      modal('Точка, с которой удобно начать', `<div class="placement-result"><div class="level-badge">${f.level}</div><h3>${score} из ${DATA.placement.length} верно</h3><p>Предлагаем начать с темы «${esc(f.lesson.title)}». Это короткая проверка грамматики, чтобы подобрать комфортный старт.</p><button class="btn btn-primary btn-full" data-action="placement-apply">Начать с этой темы ${icon('right', 16)}</button><button class="text-link mt-20" data-action="close-modal">Оставить текущий маршрут</button></div><div class="modal-info">Предыдущие темы останутся открытыми для повторения. Они не будут отмечены пройденными автоматически, а уже завершённые уроки и заметки сохранятся.</div>`);
      return;
    }
    const e = DATA.placement[p.index];
    modal('Проверим знакомые основы', `<p>Посмотрим, какие темы тебе уже знакомы. Если не уверен — смело пропускай.</p><div class="placement-question"><div class="placement-counter mt-20">ВОПРОС ${p.index + 1} ИЗ ${DATA.placement.length}</div>${progressBar(p.index / DATA.placement.length * 100)}<h3>${esc(e.q)}</h3><div class="answer-options">${p.orders[p.index].map((original, i) => `<button class="answer-option ${p.selected === original ? 'selected' : ''}" data-action="placement-select" data-answer="${original}" aria-pressed="${p.selected === original}"><span class="answer-letter">${String.fromCharCode(65 + i)}</span><span>${esc(e.opts[original])}</span></button>`).join('')}</div><button class="btn btn-primary btn-full mt-20" data-action="placement-next" ${p.selected === null ? 'disabled' : ''}>${p.index === DATA.placement.length - 1 ? 'Посмотреть рекомендацию' : 'Следующий вопрос'} ${icon('right', 15)}</button><button class="placement-skip" data-action="placement-skip">Пока не знаю — пропустить</button></div>`);
  }

  let reelTimer = null;
  function stopReel() {
    if (reelTimer) { clearTimeout(reelTimer); reelTimer = null; }
    if (ui.reelPlaying) {
      ui.reelPlaying = null;
      ui.reelLine = -1;
      if ('speechSynthesis' in window) speechSynthesis.cancel();
    }
  }
  function toggleReel(lessonId) {
    const f = byId[lessonId];
    if (!f || !f.lesson.dialogue?.length) return;
    if (ui.reelPlaying === lessonId) { stopReel(); render({preserveScroll: true}); return; }
    stopReel();
    ui.reelPlaying = lessonId;
    ui.reelLine = 0;
    render({preserveScroll: true});
    const playLine = idx => {
      if (ui.reelPlaying !== lessonId) return;
      const lines = f.lesson.dialogue || [];
      if (idx >= lines.length) {
        stopReel();
        render({preserveScroll: true});
        return;
      }
      ui.reelLine = idx;
      render({preserveScroll: true});
      const pitch = idx % 2 === 0 ? 0.98 : 1.09;
      const started = speak(lines[idx].es, null, state.settings.rate, pitch, () => {
        if (ui.reelPlaying !== lessonId) return;
        reelTimer = setTimeout(() => playLine(idx + 1), 420);
      });
      if (!started) {
        reelTimer = setTimeout(() => playLine(idx + 1), 1700);
      }
    };
    playLine(0);
  }

  function speak(text, button, customRate = null, customPitch = 1, onEnd = null) {
    if (!state.settings.audio) { toast('Озвучка выключена. Её можно включить в настройках.'); return false; }
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      if (!onEnd) toast('Этот браузер не поддерживает озвучку. Текст и переводы доступны без неё.', true);
      return false;
    }
    try {
      speechSynthesis.cancel();
      document.querySelectorAll('.is-speaking').forEach(b => b.classList.remove('is-speaking'));
      const utterance = new SpeechSynthesisUtterance(String(text).slice(0, 700));
      utterance.lang = state.settings.voice;
      utterance.rate = customRate || state.settings.rate;
      utterance.pitch = customPitch || 1;
      const voices = speechSynthesis.getVoices();
      const voice = voices.find(v => v.lang === state.settings.voice) || voices.find(v => v.lang.toLowerCase().startsWith('es'));
      if (voice) utterance.voice = voice;
      const clear = () => { button?.classList.remove('is-speaking'); button?.removeAttribute('aria-busy'); };
      utterance.onstart = () => { button?.classList.add('is-speaking'); button?.setAttribute('aria-busy', 'true'); };
      utterance.onend = () => { clear(); if (typeof onEnd === 'function') onEnd(); };
      utterance.onerror = e => {
        clear();
        if (!['canceled', 'interrupted'].includes(e.error) && !onEnd) toast('Испанский голос сейчас недоступен в браузере. Попробуй другой вариант в настройках.', true);
        if (typeof onEnd === 'function') onEnd();
      };
      speechSynthesis.speak(utterance);
      return true;
    } catch (error) {
      if (!onEnd) toast('Не удалось включить голос браузера. Текст урока доступен полностью.', true);
      return false;
    }
  }

  const NUM_WORDS_ES = {'0':'cero','1':'uno','2':'dos','3':'tres','4':'cuatro','5':'cinco','6':'seis','7':'siete','8':'ocho','9':'nueve','10':'diez','11':'once','12':'doce','13':'trece','14':'catorce','15':'quince','20':'veinte','30':'treinta'};
  function normPronToken(s) {
    let w = String(s || '').toLowerCase().trim();
    if (NUM_WORDS_ES[w]) w = NUM_WORDS_ES[w];
    return w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '')
      .replace(/^h/, '').replace(/v/g, 'b').replace(/ll/g, 'y').replace(/z/g, 's').replace(/c([ei])/g, 's$1');
  }
  function levenshtein(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    const dp = Array.from({length: m + 1}, (_, i) => i);
    for (let j = 1; j <= n; j++) {
      let prev = dp[0];
      dp[0] = j;
      for (let i = 1; i <= m; i++) {
        const tmp = dp[i];
        dp[i] = a[i - 1] === b[j - 1] ? prev : 1 + Math.min(prev, dp[i], dp[i - 1]);
        prev = tmp;
      }
    }
    return dp[m];
  }
  function buildPronunciationTips(targetEs, wordsAnalysis) {
    const low = targetEs.toLowerCase();
    const missAny = wordsAnalysis.some(w => w.status !== 'ok');
    const tips = [];
    if (!missAny) return ['Отличная чёткость! Испанские гласные прозвучали ровно и без редукции.'];
    if (/\bh[a-záéíóú]/i.test(low)) tips.push('Буква <b>h</b> в испанском всегда немая — начинай сразу с гласной (<i>hola → ола, hablo → абло</i>).');
    if (/ll/.test(low)) tips.push('Сочетание <b>ll</b> звучит мягко, как русское «й» или лёгкое «джь» (<i>me llamo → мэ йамо</i>).');
    if (/[j]|g[eiéí]/i.test(low)) tips.push('Звуки <b>j / ge / gi</b> произносятся как энергичное русское «х» (<i>trabajo → трабахо, gente → хэнтэ</i>).');
    if (/qu[eiéí]/i.test(low)) tips.push('В <b>que / qui</b> буква «u» не читается: произноси просто «ке / ки» (<i>quiero → кьеро</i>).');
    if (/ñ/.test(low)) tips.push('Буква <b>ñ</b> звучит слитно как мягкое «нь» в слове «няня».');
    if (!tips.length) tips.push('Секрет испанского ритма: произноси безударное <b>o</b> именно как «о» (не превращая в русское «а»).');
    return tips.slice(0, 2);
  }
  function scorePronunciation(targetEs, spokenEs) {
    const rawTargetWords = String(targetEs || '').trim().split(/\s+/).filter(Boolean);
    const spokenTokens = String(spokenEs || '').trim().split(/\s+/).map(normPronToken).filter(Boolean);
    const used = new Set();
    let totalSim = 0;
    const wordsAnalysis = rawTargetWords.map(raw => {
      const nt = normPronToken(raw);
      if (!nt) return {raw, status: 'ok', sim: 1};
      let bestIdx = -1, bestSim = 0;
      spokenTokens.forEach((st, si) => {
        if (used.has(si)) return;
        const dist = levenshtein(nt, st);
        const sim = 1 - dist / Math.max(nt.length, st.length, 1);
        if (sim > bestSim) { bestSim = sim; bestIdx = si; }
      });
      if (bestIdx >= 0 && bestSim >= 0.45) used.add(bestIdx);
      const status = bestSim >= 0.82 ? 'ok' : bestSim >= 0.52 ? 'near' : 'miss';
      totalSim += bestSim;
      return {raw, status, sim: bestSim};
    });
    const fullTarget = rawTargetWords.map(normPronToken).join('');
    const fullSpoken = spokenTokens.join('');
    const charSim = fullTarget.length ? (1 - levenshtein(fullTarget, fullSpoken) / Math.max(fullTarget.length, fullSpoken.length, 1)) : 0;
    const wordAvg = rawTargetWords.length ? totalSim / rawTargetWords.length : 0;
    const score = Math.max(0, Math.min(100, Math.round((wordAvg * 0.65 + charSim * 0.35) * 100)));
    return {score, words: wordsAnalysis, tips: buildPronunciationTips(targetEs, wordsAnalysis)};
  }

  let activeRecognizer = null;
  function stopPronunciationCheck() {
    if (activeRecognizer) {
      try { activeRecognizer.stop(); } catch {}
      activeRecognizer = null;
    }
    ui.speakListening = null;
    ui.speakInterim = '';
  }
  function refreshSpeakSurfaces() {
    if ($('#modal')?.open && ui.activeModalPron) {
      renderPronounceModalBody();
    } else {
      render({preserveScroll: true});
    }
  }
  function startPronunciationCheck(key, targetEs) {
    if (ui.speakListening === key) { stopPronunciationCheck(); refreshSpeakSurfaces(); return; }
    stopPronunciationCheck();
    stopReel();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      ui.speakResults[key] = {score: 0, heard: '', error: 'Этот браузер не поддерживает прямое распознавание речи. Используй Google Chrome или запиши свой голос кнопкой «Записать себя» для самопроверки!', tips: buildPronunciationTips(targetEs, [{status:'miss'}])};
      refreshSpeakSurfaces();
      return;
    }
    try {
      const rec = new SR();
      activeRecognizer = rec;
      rec.lang = state.settings.voice || 'es-ES';
      rec.interimResults = true;
      rec.maxAlternatives = 4;
      rec.continuous = false;
      ui.speakListening = key;
      ui.speakInterim = '';
      refreshSpeakSurfaces();
      let gotFinal = false;
      rec.onresult = ev => {
        let interim = '';
        const finals = [];
        for (let i = 0; i < ev.results.length; i++) {
          const r = ev.results[i];
          if (r.isFinal) {
            for (let a = 0; a < r.length; a++) finals.push(r[a].transcript);
          } else {
            interim += r[0].transcript + ' ';
          }
        }
        if (interim.trim()) {
          ui.speakInterim = interim.trim();
          refreshSpeakSurfaces();
        }
        if (finals.length) {
          gotFinal = true;
          let best = null;
          for (const alt of finals) {
            const scored = scorePronunciation(targetEs, alt);
            if (!best || scored.score > best.score) best = {...scored, heard: alt.trim()};
          }
          ui.speakResults[key] = best;
          if (best.score >= 75) {
            const rwKey = 'pron:' + key;
            if (!state.answerRewards.includes(rwKey)) {
              state.answerRewards.push(rwKey);
              state.xp += 3;
              touchActivity('practice');
              save();
            }
          }
          stopPronunciationCheck();
          refreshSpeakSurfaces();
        }
      };
      rec.onerror = ev => {
        const code = ev.error || '';
        let msg = 'Не удалось расслышать фразу. Попробуй произнести чуть громче и ближе к микрофону.';
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          msg = 'Доступ к микрофону закрыт браузером или встроенным превью-окном. Разреши микрофон в адресной строке или открой страницу в отдельной вкладке:';
        } else if (code === 'no-speech') {
          msg = 'Речь не уловлена — нажми кнопку и сразу начинай говорить по-испански.';
        }
        ui.speakResults[key] = {score: 0, heard: '', error: msg, tips: buildPronunciationTips(targetEs, [{status:'miss'}])};
        stopPronunciationCheck();
        refreshSpeakSurfaces();
      };
      rec.onend = () => {
        if (ui.speakListening === key && !gotFinal) {
          if (ui.speakInterim) {
            const best = scorePronunciation(targetEs, ui.speakInterim);
            ui.speakResults[key] = {...best, heard: ui.speakInterim};
          }
          stopPronunciationCheck();
          refreshSpeakSurfaces();
        }
      };
      rec.start();
    } catch (e) {
      ui.speakResults[key] = {score: 0, heard: '', error: 'Не удалось запустить микрофон в этом окне. Открой сайт в отдельной вкладке Chrome или запиши голос для сравнения:', tips: []};
      stopPronunciationCheck();
      refreshSpeakSurfaces();
    }
  }

  let mediaRec = null, mediaChunks = [], mediaStream = null;
  async function toggleVoiceRecord(key) {
    if (ui.speakRecording === key && mediaRec) {
      try { mediaRec.stop(); } catch {}
      return;
    }
    stopPronunciationCheck();
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      toast('Запись звука недоступна в этом окне. Открой сайт в отдельной вкладке браузера.', true);
      return;
    }
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({audio: true});
      mediaChunks = [];
      mediaRec = new MediaRecorder(mediaStream);
      ui.speakRecording = key;
      refreshSpeakSurfaces();
      mediaRec.ondataavailable = e => { if (e.data && e.data.size > 0) mediaChunks.push(e.data); };
      mediaRec.onstop = () => {
        const blob = new Blob(mediaChunks, {type: mediaRec.mimeType || 'audio/webm'});
        if (ui.speakAudioUrl[key]) URL.revokeObjectURL(ui.speakAudioUrl[key]);
        ui.speakAudioUrl[key] = URL.createObjectURL(blob);
        ui.speakRecording = null;
        if (mediaStream) { mediaStream.getTracks().forEach(t => t.stop()); mediaStream = null; }
        refreshSpeakSurfaces();
        playRecordedVoice(key);
      };
      mediaRec.start();
      setTimeout(() => { if (ui.speakRecording === key && mediaRec?.state === 'recording') mediaRec.stop(); }, 9000);
    } catch {
      ui.speakRecording = null;
      toast('Разреши доступ к микрофону или открой приложение в отдельной вкладке браузера.', true);
      refreshSpeakSurfaces();
    }
  }
  function playRecordedVoice(key) {
    const url = ui.speakAudioUrl[key];
    if (!url) return;
    try { const a = new Audio(url); a.play().catch(() => {}); } catch {}
  }

  function renderPronounceModalBody() {
    const p = ui.activeModalPron;
    if (!p) return;
    modal('Тренировка произношения', `<p>Послушай эталон, обрати внимание на русскую фонетическую подсказку и произнеси фразу вслух:</p>${speakingCardHTML({es: p.es, ru: p.ru || 'Произнеси чётко по-испански', context: 'Живой тренажёр'}, p.key, 'Проверка произношения')}`);
  }
  function openPronounceModal(es, ru) {
    if (!es) return;
    const key = 'modal:' + es.toLowerCase().slice(0, 48);
    ui.activeModalPron = {es, ru, key};
    renderPronounceModalBody();
  }
  function renderNotFound() { $('#page').innerHTML = `<div class="empty-state not-found">${icon('route', 40)}<h1>Немного сбились с маршрута.</h1><p>Такой страницы нет, но твой прогресс на месте. Вернёмся к понятному следующему шагу.</p><button class="btn btn-primary" data-action="home">К обзору ${icon('right', 16)}</button></div>`; }
  function focusQuestion() { const h = $('.practice-question h2'); if (h) { h.tabIndex = -1; h.focus({preventScroll: true}); } }

  document.addEventListener('click', event => {
    if (event.target.closest('.nav-link,.mobile-tab,.course-switch,.brand')) closeMenu();
    const b = event.target.closest('[data-action]');
    if (!b || b.disabled) return;
    const action = b.dataset.action;
    if (action === 'settings' || action === 'help' || action === 'sync-modal') closeMenu();
    switch (action) {
      case 'home': navigate('home'); break;
      case 'show-progress': navigate('progress'); break;
      case 'vocab': navigate('vocab'); break;
      case 'practice': navigate('practice'); break;
      case 'continue': continueCourse(); break;
      case 'open-lesson': openLesson(b.dataset.id, b.dataset.review === 'true'); break;
      case 'jump-module': {
        const modId = b.dataset.module, lvl = b.dataset.level || currentLevel();
        if (modId) ui.closedModules.delete(modId);
        navigate(`course/${lvl}`);
        setTimeout(() => { document.getElementById('mod-' + modId)?.scrollIntoView({behavior: 'smooth', block: 'start'}); }, 40);
        break;
      }
      case 'toggle-all-modules': {
        const lvl = DATA.curriculum.find(l => l.level === b.dataset.level);
        if (lvl) {
          const someOpen = lvl.units.some(u => !ui.closedModules.has(u.id));
          lvl.units.forEach(u => { if (someOpen) ui.closedModules.add(u.id); else ui.closedModules.delete(u.id); });
          render({preserveScroll: true});
        }
        break;
      }
      case 'toggle-free-nav':
        state.settings.freeNav = !state.settings.freeNav;
        save();
        if ($('#modal').open) settingsModal();
        else render({preserveScroll: true});
        toast(state.settings.freeNav ? `Свободный доступ включён: все ${flat.length} уроков открыты!` : 'Включён последовательный режим по шагам.');
        break;
      case 'sync-modal': syncModal(); break;
      case 'sync-mode':
        cloud.url = $('#sync-url')?.value.trim() ?? cloud.url;
        cloud.user = ($('#sync-user')?.value || cloud.user).trim().toLowerCase();
        cloud.token = $('#sync-token')?.value ?? cloud.token;
        syncModal(b.dataset.value === 'server' ? 'server' : 'sheets');
        break;
      case 'toggle-sync-auto':
        cloud.url = $('#sync-url')?.value.trim() ?? cloud.url;
        cloud.user = ($('#sync-user')?.value || cloud.user).trim().toLowerCase();
        cloud.token = $('#sync-token')?.value ?? cloud.token;
        cloud.auto = !cloud.auto;
        saveCloud();
        syncModal();
        break;
      case 'copy-gs-script':
        if (navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(GS_SCRIPT).then(() => toast('Скрипт скопирован! Вставь его в Расширения → Apps Script.')).catch(() => toast('Не удалось скопировать автоматически — открой файл cloud/google-sheets-sync.gs.', true));
        } else toast('Код лежит в файле cloud/google-sheets-sync.gs.', true);
        break;
      case 'sync-save-run': {
        cloud.url = ($('#sync-url')?.value || '').trim();
        cloud.user = ($('#sync-user')?.value || '').trim().toLowerCase().replace(/[^a-z0-9а-яё_.-]/gi, '');
        cloud.token = $('#sync-token')?.value || '';
        saveCloud();
        syncNow({silent: false}).then(ok => { if (ok && $('#modal').open) closeModal(); });
        break;
      }
      case 'sync-disconnect':
        cloud = {enabled:false, mode:cloud.mode, url:cloud.url, user:'', token:'', auto:true, lastSync:0};
        saveCloud();
        closeModal();
        render({preserveScroll: true});
        toast('Облачная синхронизация на этом устройстве отключена. Локальный прогресс сохранён.');
        break;
      case 'install-app': installApp(); break;
      case 'lesson-stage': lessonStage(b.dataset.id, b.dataset.stage); break;
      case 'lesson-answer':
        answerLesson(b.dataset.id, Number(b.dataset.q), Number(b.dataset.answer));
        if (state.progress[b.dataset.id]?.stage === 'practice') $('[data-action="lesson-next-question"]')?.focus({preventScroll: true});
        else { $('.result-card h2')?.setAttribute('tabindex', '-1'); $('.result-card h2')?.focus({preventScroll: true}); }
        break;
      case 'lesson-next-question': nextLessonQuestion(b.dataset.id, Number(b.dataset.q)); focusQuestion(); break;
      case 'retry-lesson': retryLesson(b.dataset.id); focusQuestion(); break;
      case 'toggle-known': toggleKnown(Number(b.dataset.word)); $(`[data-word-card="${b.dataset.word}"] .known-btn`)?.focus({preventScroll: true}); break;
      case 'clear-filters': ui.vocabQuery = ''; ui.vocabLevel = 'all'; ui.vocabStatus = 'all'; ui.vocabPage = 0; render({preserveScroll: true}); break;
      case 'review': startReview(b.dataset.filtered === 'true', b.dataset.restart === 'true'); break;
      case 'flip-card': if (state.reviewSession && state.reviewSession.index < state.reviewSession.deck.length) { state.reviewSession.flipped = !state.reviewSession.flipped; save(); render({preserveScroll: true}); } break;
      case 'rate-card': rateCard(b.dataset.rating, Number(b.dataset.index)); break;
      case 'start-quiz': startQuiz(); break;
      case 'start-conj':
        if (ui.route.name === 'practice' && ui.route.mode === 'conj' && state.practiceSession?.kind === 'conj') {
          ui.conjVerb = state.practiceSession.items[0].verb;
          ui.conjTime = state.practiceSession.items[0].time;
        }
        startConjugation();
        break;
      case 'practice-answer': answerPractice(Number(b.dataset.q), Number(b.dataset.answer)); if (!state.practiceSession?.finished) $('[data-action="practice-next"]')?.focus({preventScroll: true}); break;
      case 'practice-next': nextPractice(Number(b.dataset.q)); focusQuestion(); break;
      case 'placement': placementStart(); break;
      case 'placement-select': if (ui.placement && !ui.placement.finished) { ui.placement.selected = Number(b.dataset.answer); renderPlacement(); $('[data-action="placement-next"]')?.focus({preventScroll: true}); } break;
      case 'placement-next':
      case 'placement-skip':
        if (ui.placement && !ui.placement.finished && (action === 'placement-skip' || ui.placement.selected !== null)) {
          ui.placement.answers.push(action === 'placement-skip' ? -1 : ui.placement.selected);
          ui.placement.index++;
          ui.placement.selected = null;
          renderPlacement();
        }
        break;
      case 'placement-apply':
        if (ui.placement?.finished) {
          const start = ui.placement.recommendation;
          state.startIndex = start;
          state.activeLesson = flat[start].lesson.id;
          save();
          closeModal();
          openLesson(flat[start].lesson.id);
          toast('Стартовая точка обновлена. Пройденные уроки и заметки сохранены.');
        }
        break;
      case 'settings': settingsModal(); break;
      case 'close-settings': closeModal(); render({preserveScroll: true}); break;
      case 'close-modal': closeModal(); break;
      case 'help': helpModal(); break;
      case 'help-continue': closeModal(); continueCourse(); break;
      case 'set-goal': { const n = Number(b.dataset.value); if ([10, 15, 20, 30].includes(n)) { state.settings.goal = n; save(); settingsModal(); } break; }
      case 'set-lang': {
        const v = b.dataset.value;
        if (['ru', 'en', 'both'].includes(v)) {
          state.settings.lang = v;
          save();
          if ($('#modal').open) settingsModal();
          else render({preserveScroll: true});
          toast(v === 'ru' ? 'Объяснения теперь на русском.' : v === 'en' ? 'Explanations in English.' : 'Объяснения: русский + английский.');
        }
        break;
      }
      case 'toggle-audio': state.settings.audio = !state.settings.audio; if (!state.settings.audio && 'speechSynthesis' in window) speechSynthesis.cancel(); save(); settingsModal(); break;
      case 'reset-confirm': resetConfirm(); break;
      case 'reset':
        if ($('#reset-input')?.value.trim().toUpperCase() === 'СБРОСИТЬ') {
          state = defaultState();
          resetDrafts();
          ui.openModules.clear();
          ui.vocabQuery = '';
          ui.vocabLevel = 'available';
          ui.vocabStatus = 'all';
          save();
          closeModal();
          navigate('home');
          toast('Маршрут начат заново. ¡Vamos!');
        }
        break;
      case 'export': exportProgress(); break;
      case 'import': $('#import-input').click(); break;
      case 'confirm-import':
        if (ui.pendingImport) {
          const imported = ui.pendingImport;
          try { localStorage.setItem('ruta_progress_before_import', JSON.stringify(state)); } catch (e) {}
          state = imported;
          resetDrafts();
          save();
          closeModal();
          navigate('home');
          toast('Прогресс восстановлен. Можно продолжать обучение.');
        }
        break;
      case 'order-pick': {
        if (isCurrentLessonQuestionAnswered()) break;
        const wi = Number(b.dataset.word);
        if (!ui.orderDraft.includes(wi)) { ui.orderDraft.push(wi); render({preserveScroll: true}); }
        break;
      }
      case 'order-remove': {
        if (isCurrentLessonQuestionAnswered()) break;
        const pos = Number(b.dataset.pos);
        ui.orderDraft.splice(pos, 1);
        render({preserveScroll: true});
        break;
      }
      case 'order-clear':
        if (isCurrentLessonQuestionAnswered()) break;
        ui.orderDraft = [];
        render({preserveScroll: true});
        break;
      case 'order-check': {
        const id = b.dataset.id || ui.route.id, qi = Number(b.dataset.q);
        if (ui.orderDraft.length) {
          const draft = [...ui.orderDraft];
          ui.orderDraft = [];
          answerLesson(id, qi, draft);
        }
        break;
      }
      case 'match-left': {
        if (isCurrentLessonQuestionAnswered()) break;
        const li = Number(b.dataset.left);
        if (ui.matchSelRight !== null && ui.matchSelRight !== undefined) {
          const ri = ui.matchSelRight;
          const prevOwner = ui.matchDraft.findIndex(v => v === ri);
          if (prevOwner >= 0) ui.matchDraft[prevOwner] = null;
          ui.matchDraft[li] = ri;
          ui.matchSel = null;
          ui.matchSelRight = null;
        } else if (ui.matchSel === li) {
          ui.matchSel = null;
        } else {
          if (ui.matchDraft[li] !== null && ui.matchDraft[li] !== undefined) ui.matchDraft[li] = null;
          ui.matchSel = li;
          ui.matchSelRight = null;
        }
        render({preserveScroll: true});
        break;
      }
      case 'match-right': {
        if (isCurrentLessonQuestionAnswered()) break;
        const ri = Number(b.dataset.right);
        if (ui.matchSel !== null && ui.matchSel !== undefined) {
          const prevOwner = ui.matchDraft.findIndex((v, i) => i !== ui.matchSel && v === ri);
          if (prevOwner >= 0) ui.matchDraft[prevOwner] = null;
          ui.matchDraft[ui.matchSel] = ri;
          ui.matchSel = null;
          ui.matchSelRight = null;
        } else {
          const owner = ui.matchDraft.findIndex(v => v === ri);
          if (owner >= 0) {
            ui.matchDraft[owner] = null;
            ui.matchSelRight = ri;
          } else {
            ui.matchSelRight = ui.matchSelRight === ri ? null : ri;
          }
        }
        render({preserveScroll: true});
        break;
      }
      case 'match-clear': {
        if (isCurrentLessonQuestionAnswered()) break;
        const ex = byId[ui.route.id]?.lesson.exercises[state.progress[ui.route.id]?.question];
        ui.matchDraft = ex ? ex.pairs.map(() => null) : [];
        ui.matchSel = null;
        ui.matchSelRight = null;
        render({preserveScroll: true});
        break;
      }
      case 'match-check': {
        const id = b.dataset.id || ui.route.id, qi = Number(b.dataset.q);
        if (ui.matchDraft.every(x => x !== null && x !== undefined)) {
          const draft = [...ui.matchDraft];
          ui.matchDraft = [];
          ui.matchSel = null;
          ui.matchSelRight = null;
          answerLesson(id, qi, draft);
        }
        break;
      }
      case 'type-char': {
        if (isCurrentLessonQuestionAnswered()) break;
        const inp = $('[data-type-input]');
        const ch = b.dataset.char || '';
        if (inp && !inp.disabled && ch) {
          const start = inp.selectionStart ?? inp.value.length;
          const end = inp.selectionEnd ?? inp.value.length;
          inp.value = inp.value.slice(0, start) + ch + inp.value.slice(end);
          ui.typeDraft = inp.value;
          inp.focus();
          inp.setSelectionRange(start + ch.length, start + ch.length);
        }
        break;
      }
      case 'type-submit': {
        const id = b.dataset.id || ui.route.id, qi = Number(b.dataset.q);
        const inp = $('[data-type-input]');
        const val = inp ? inp.value : '';
        ui.typeDraft = val;
        if (val.trim()) answerLesson(id, qi, val.trim());
        else toast('Напиши ответ по-испански.');
        break;
      }
      case 'speak': stopReel(); speak(b.dataset.text || '', b); break;
      case 'speak-slow': stopReel(); speak(b.dataset.text || '', b, 0.72); break;
      case 'visual-tab': {
        const lid = b.dataset.id;
        ui.visualTab[lid] = Number(b.dataset.tab) || 0;
        render({preserveScroll: true});
        const v = byId[lid]?.lesson.visual;
        const tabObj = v?.tabs?.[ui.visualTab[lid]];
        if (tabObj?.es && state.settings.audio) speak(tabObj.es, null);
        break;
      }
      case 'toggle-reel': toggleReel(b.dataset.id); break;
      case 'set-reel-sub':
        if (['both', 'es', 'none'].includes(b.dataset.value)) {
          ui.reelSub = b.dataset.value;
          render({preserveScroll: true});
        }
        break;
      case 'reveal-media':
        if (b.dataset.key) {
          ui.mediaReveal.add(b.dataset.key);
          render({preserveScroll: true});
        }
        break;
      case 'trap-pick': {
        const k = b.dataset.key, pick = b.dataset.pick;
        if (k && ['wrong', 'right'].includes(pick)) {
          ui.trapAns[k] = pick;
          render({preserveScroll: true});
          if (b.dataset.speak && state.settings.audio) speak(b.dataset.speak, null);
        }
        break;
      }
      case 'trap-reveal-all': {
        const lid = b.dataset.id;
        if (lid) {
          if (ui.trapRevealAll.has(lid)) ui.trapRevealAll.delete(lid);
          else ui.trapRevealAll.add(lid);
          render({preserveScroll: true});
        }
        break;
      }
      case 'set-theory-focus':
        ui.theoryFocus = b.dataset.value === 'step';
        render({preserveScroll: true});
        break;
      case 'theory-step': {
        const lid = b.dataset.id, dir = Number(b.dataset.dir) || 0;
        if (lid) {
          ui.theoryStep[lid] = Math.max(0, (ui.theoryStep[lid] || 0) + dir);
          render({preserveScroll: true});
        }
        break;
      }
      case 'pronounce-modal': openPronounceModal(b.dataset.text || '', b.dataset.ru || ''); break;
      case 'start-pronounce': startPronunciationCheck(b.dataset.key || '', b.dataset.text || ''); break;
      case 'mark-pronounced': {
        const k = b.dataset.key || '', txt = b.dataset.text || '';
        if (k) {
          ui.speakResults[k] = {
            score: 88,
            manual: true,
            heard: txt,
            words: txt.trim().split(/\s+/).filter(Boolean).map(raw => ({raw, status: 'ok', sim: 1})),
            tips: ['Отмечено! Проговаривание вслух закрепляет мышечную память речи.']
          };
          const rwKey = 'pron:' + k;
          if (!state.answerRewards.includes(rwKey)) { state.answerRewards.push(rwKey); state.xp += 2; touchActivity('practice'); save(); }
          refreshSpeakSurfaces();
        }
        break;
      }
      case 'record-voice': toggleVoiceRecord(b.dataset.key || ''); break;
      case 'play-recorded': playRecordedVoice(b.dataset.key || ''); break;
      case 'speak-filter':
        if (['all','progress',...DATA.levels.map(l => l.code)].includes(b.dataset.value)) { stopPronunciationCheck(); ui.speakFilter = b.dataset.value; ui.speakPage = 0; render(); }
        break;
      case 'speak-page':
        stopPronunciationCheck(); ui.speakPage += Number(b.dataset.dir) || 0; render(); window.scrollTo(0, 0); break;
      case 'vocab-page': ui.vocabPage += Number(b.dataset.dir) || 0; renderWordList(); $('#vocab-meta')?.scrollIntoView({block:'start'}); $('#vocab-meta')?.focus({preventScroll:true}); break;
      case 'media-page': ui.mediaPage += Number(b.dataset.dir) || 0; render(); window.scrollTo(0, 0); $('#page h1')?.setAttribute('tabindex', '-1'); $('#page h1')?.focus({preventScroll:true}); break;
      case 'set-media-filter': ui.mediaFilter = b.dataset.value || 'unlocked'; ui.mediaPage = 0; render({preserveScroll: true}); break;
      case 'menu': document.body.classList.toggle('menu-open'); b.setAttribute('aria-expanded', String(document.body.classList.contains('menu-open'))); break;
      case 'close-menu': closeMenu(); break;
    }
  });

  document.addEventListener('keydown', event => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.matches?.('[role="button"][data-action^="match-"]')) {
      event.preventDefault();
      event.target.click();
    }
  });
  document.addEventListener('input', event => {
    const el = event.target;
    if (el.matches('[data-filter="query"]')) { ui.vocabQuery = el.value; ui.vocabPage = 0; renderWordList(); }
    if (el.matches('[data-type-input]')) ui.typeDraft = el.value;
    if (el.matches('[data-note]') && byId[el.dataset.note]) { state.notes[el.dataset.note] = el.value.slice(0, 10000); save(); }
    if (el.id === 'reset-input') $('#reset-button').disabled = el.value.trim().toUpperCase() !== 'СБРОСИТЬ';
  });
  document.addEventListener('change', event => {
    const el = event.target;
    if (el.matches('[data-filter="level"]')) { ui.vocabLevel = el.value; ui.vocabPage = 0; renderWordList(); }
    if (el.matches('[data-filter="status"]')) { ui.vocabStatus = el.value; ui.vocabPage = 0; renderWordList(); }
    if (el.matches('[data-conj="verb"]') && VERBS[el.value]) ui.conjVerb = el.value;
    if (el.matches('[data-conj="time"]') && TIMES[el.value]) ui.conjTime = el.value;
    if (el.matches('[data-setting="voice"]') && ['es-ES', 'es-MX'].includes(el.value)) { state.settings.voice = el.value; save(); }
    if (el.matches('[data-setting="rate"]') && [.75, .9, 1].includes(Number(el.value))) { state.settings.rate = Number(el.value); save(); }
    if (el.id === 'import-input') prepareImport(el.files?.[0]);
  });
  document.addEventListener('toggle', event => {
    const el = event.target;
    if (el.matches?.('details.course-module[data-module]')) {
      if (el.open) ui.closedModules.delete(el.dataset.module);
      else ui.closedModules.add(el.dataset.module);
    } else if (el.matches?.('details[data-module]')) {
      if (el.open) ui.openModules.add(el.dataset.module);
      else ui.openModules.delete(el.dataset.module);
    }
  }, true);
  document.addEventListener('keydown', event => {
    lastInteraction = Date.now();
    if (event.key === 'Escape') closeMenu();
    if (event.key === 'Enter' && event.target.matches?.('[data-type-input]')) {
      event.preventDefault();
      $('[data-action="type-submit"]')?.click();
    }
    if (event.key === 'Enter' && event.target.matches?.('#sync-url,#sync-user,#sync-token')) {
      event.preventDefault();
      $('[data-action="sync-save-run"]')?.click();
    }
  });
  document.addEventListener('pointerdown', () => { lastInteraction = Date.now(); }, {passive: true});
  document.addEventListener('scroll', () => { lastInteraction = Date.now(); }, {passive: true});
  $('#modal').addEventListener('click', event => {
    if (event.target === $('#modal')) {
      const r = $('#modal').getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeModal();
    }
  });
  $('#modal').addEventListener('close', () => { ui.pendingImport = null; ui.activeModalPron = null; stopPronunciationCheck(); if (routeReady) render({preserveScroll: true}); });
  window.addEventListener('hashchange', () => {
    stopReel();
    stopPronunciationCheck();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    closeMenu();
    ui.route = routeFromHash();
    render();
    window.scrollTo(0, 0);
    $('#page').focus({preventScroll: true});
    lastInteraction = Date.now();
  });
  window.addEventListener('storage', event => {
    if (event.key === CLOUD_KEY) { cloud = loadCloud(); renderChrome(); return; }
    if (event.key !== STORAGE_KEY) return;
    try {
      state = event.newValue ? normalize(JSON.parse(event.newValue)) : defaultState();
      render({preserveScroll: true});
      toast('Прогресс обновлён в другой вкладке.');
    } catch (e) {}
  });
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredInstallPrompt = event;
  });
  window.addEventListener('online', () => { if (cloud.enabled && cloud.auto) syncNow({silent: true}); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && cloud.enabled && cloud.auto && Date.now() - (cloud.lastSync || 0) > 25000) {
      syncNow({silent: true});
    }
  });
  setInterval(() => {
    const r = ui.route;
    if (document.visibilityState !== 'visible' || Date.now() - lastInteraction > 150000 || !(r.name === 'lesson' || r.name === 'review' && state.reviewSession?.index < state.reviewSession?.deck.length || r.name === 'practice' && r.mode && !state.practiceSession?.finished)) return;
    const a = state.activity[dayString()] ||= {seconds:0, answers:0, lessons:0, reviews:0, practice:0, words:0};
    a.seconds += 15;
    save();
  }, 15000);

  if (window.Telegram?.WebApp) {
    try { window.Telegram.WebApp.ready(); window.Telegram.WebApp.expand(); } catch {}
  }
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && document.querySelector('link[rel="manifest"]')) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); });
  }

  save(true);
  installPagePatcher();
  ui.route = routeFromHash();
  routeReady = true;
  render();
  if (cloud.enabled && navigator.onLine !== false) setTimeout(() => syncNow({silent: true}), 300);
  if (initialMessage) setTimeout(() => toast(initialMessage, true), 500);
})();
