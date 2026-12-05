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
    copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'
  };
  function icon(name, size = 20, cls = '') { return `<svg width="${size}" height="${size}" class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.book}</svg>`; }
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
  function isCorrect(e, ans) {
    if (ans === null || ans === undefined) return false;
    const t = exType(e);
    if (t === 'type') { const acc = (e.accept || [e.answer]).map(normText); return acc.includes(normText(ans)); }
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
  const niceDate = () => { const s = new Intl.DateTimeFormat('ru-RU', {weekday:'long', day:'numeric', month:'long'}).format(new Date()); return s[0].toUpperCase() + s.slice(1); };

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
    return {version:3, completed:[], xp:0, known:[], streak:0, lastDate:null, quizBest:{}, progress:{}, answerRewards:[], wordRewards:[], review:{}, reviewSession:null, practiceSession:null, practiceAwards:{}, activity:{}, notes:{}, completedAt:{}, settings:{goal:20, audio:true, voice:'es-ES', rate:.9, lang:'ru', freeNav:false}, startIndex:0, activeLesson:null, updatedAt:0};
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
    s.startIndex = Math.floor(num(raw.startIndex, 0, flat.length - 1));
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
          stage: ['theory', 'words', 'practice', 'result'].includes(old.stage) ? old.stage : 'theory',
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
    Object.entries(raw.practiceAwards || {}).slice(-800).forEach(([k, v]) => { if (/^\d{4}-\d\d-\d\d:(quiz|conj)$/.test(k) && v) s.practiceAwards[k] = true; });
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
  const ui = {route:{name:'home'}, vocabQuery:'', vocabLevel:'available', vocabStatus:'all', openModules:new Set(), closedModules:new Set(), placement:null, pendingImport:null, conjVerb:'hablar', conjTime:'presente', _qKey:null, orderDraft:[], matchDraft:[], matchSel:null, matchSelRight:null, typeDraft:''};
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

  function resetDrafts() { ui._qKey = null; ui.orderDraft = []; ui.matchDraft = []; ui.matchSel = null; ui.matchSelRight = null; ui.typeDraft = ''; }
  function isDone(id) { return state.completed.includes(id); }
  function nextIndex() { for (let i = state.startIndex; i < flat.length; i++) if (!isDone(flat[i].lesson.id)) return i; return flat.length; }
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
    $('#main-nav').innerHTML = links.map(([name, ic, label]) => {
      const active = route === name || (route === 'lesson' && name === 'course') || (route === 'review' && name === 'vocab');
      return `<a class="nav-link ${active ? 'active' : ''}" href="#/${name}${name === 'course' ? '/' + level : ''}" ${active ? 'aria-current="page"' : ''}>${icon(ic, 20)}<span>${label}</span>${name === 'course' ? `<span class="nav-badge">${level} · ${lvlCount}</span>` : name === 'vocab' && state.known.length ? `<span class="nav-count">${state.known.length}</span>` : ''}</a>`;
    }).join('');
    const mobileNav = $('#mobile-bottom-nav');
    if (mobileNav) {
      const mLinks = [['home','grid','Обзор'], ['course','book','Курс'], ['vocab','cards','Словарь'], ['practice','target','Практика'], ['progress','chart','Прогресс']];
      mobileNav.innerHTML = mLinks.map(([name, ic, label]) => {
        const active = route === name || (route === 'lesson' && name === 'course') || (route === 'review' && name === 'vocab');
        return `<a class="mobile-tab ${active ? 'active' : ''}" href="#/${name}${name === 'course' ? '/' + level : ''}" ${active ? 'aria-current="page"' : ''}>${icon(ic, 20)}<span>${label}</span></a>`;
      }).join('');
    }
    const names = {home:'Обзор', course:'Мой курс', lesson:'Мой курс', vocab:'Словарь', review:'Повторение', practice:'Практика', progress:'Мой прогресс', notfound:'Страница не найдена'};
    $('#breadcrumbs').innerHTML = `<span class="crumb-parent">Моё обучение</span>${icon('chevron', 13, 'crumb-separator')}<span class="crumb-current">${names[route] || 'Обзор'}</span>${route === 'lesson' ? `${icon('chevron', 13)}<span class="crumb-level">${byId[ui.route.id]?.level || 'A1'}</span>` : ''}`;
    const status = $('#save-status');
    let text;
    if (!storageOK) text = `${icon('info', 14)}<span>Нет сохранения</span>`;
    else if (syncBusy) text = `${icon('refresh', 14, 'spin-icon')}<span>Синхронизация…</span>`;
    else if (cloud.enabled && syncError) text = `${icon('cloud', 14)}<span>Офлайн · ${esc(cloud.user)}</span>`;
    else if (cloud.enabled) text = `${icon('cloud', 14)}<span>Облако · ${esc(cloud.user)}</span>`;
    else text = `${icon('cloud', 14)}<span>Синхронизация</span>`;
    if (status.innerHTML !== text) status.innerHTML = text;
    status.classList.toggle('warning', !storageOK);
    status.classList.toggle('synced', storageOK && cloud.enabled && !syncError);
    const syncBtn = $('#sync-btn');
    if (syncBtn) syncBtn.innerHTML = icon('cloud', 19) + `<span>${cloud.enabled ? `Облако (${esc(cloud.user)})` : 'Синхронизация'}</span>`;
    const avatar = $('.avatar');
    if (avatar) avatar.innerHTML = `${esc((cloud.user ? cloud.user[0] : 'Я').toUpperCase())}<span></span>`;
    const xpEl = $('#xp-badge');
    if (xpEl) xpEl.innerHTML = `${icon('star', 15)}<span>${state.xp} XP</span>`;
    const n = streak();
    $('#streak-badge').innerHTML = `${icon('flame', 16)}<span>${n} ${plural(n, 'день', 'дня', 'дней')}</span>`;
    $('#settings-btn').innerHTML = icon('settings', 19) + '<span>Настройки</span>';
    $('.mobile-menu').innerHTML = icon('menu', 21);
    $('.mobile-menu').setAttribute('aria-expanded', String(document.body.classList.contains('menu-open')));
    document.title = `${names[route] || 'Ruta'} — Ruta · Испанский шаг за шагом`;
    $('.course-switch').href = `#/course/${level}`;
  }
  function routeFromHash() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const name = parts[0] || 'home';
    if (['home', 'progress', 'review'].includes(name)) return {name};
    if (name === 'course') return {name, level: DATA.levels.some(l => l.code === parts[1]) ? parts[1] : currentLevel()};
    if (name === 'lesson') return {name, id: parts[1]};
    if (name === 'vocab') return {name};
    if (name === 'practice') return {name, mode: ['quiz', 'conj'].includes(parts[1]) ? parts[1] : null};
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
    const due = dueWords(), available = availableWords(), reviewCount = due.length || (!state.completed.length ? Math.min(available.length, 20) : available.filter(w => !state.known.includes(w.es) && !state.review[w.es]).length);
    const moduleLessons = flat.filter(x => x.unit.id === f.unit.id), moduleDone = moduleLessons.filter(x => isDone(x.lesson.id)).length;
    const nextUnit = flat.find(x => x.index > f.index && x.unit.id !== f.unit.id);
    const dailyWord = DAILY_WORDS[Math.floor(Date.now() / DAY) % DAILY_WORDS.length];

    $('#page').innerHTML = `${pageHeading(`¡Hola! Продолжим? <span class="heading-sun">${icon('sun', 28)}</span>`, 'Маленькие шаги. Понятный план. Твой испанский.', `<button class="goal-label" data-action="settings">${icon('target', 15)} Твоя цель <strong>${state.settings.goal} мин в день</strong></button>`)}
    <div class="home-quick-bar" role="region" aria-label="Быстрые действия">
      <a class="btn btn-secondary btn-small" href="#/course/${f.level}">${icon('book', 15)}Все ${levelLessons.length} ${plural(levelLessons.length, 'урок', 'урока', 'уроков')} ${f.level} (${levelCurriculum.units.length} модулей)</a>
      <button type="button" class="btn ${state.settings.freeNav ? 'btn-primary' : 'btn-secondary'} btn-small" data-action="toggle-free-nav">${icon('unlock', 15)}${state.settings.freeNav ? 'Все уроки открыты' : 'Открыть доступ ко всем урокам'}</button>
      <button type="button" class="btn btn-secondary btn-small" data-action="sync-modal">${icon('cloud', 15)}${cloud.enabled ? `Облако: ${esc(cloud.user)}` : 'Синхронизация (Google / Сервер)'}</button>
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
    if (!f || !isUnlocked(f.index) || !['theory', 'words', 'practice'].includes(stage)) return;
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
    if (next === -1) finalizeLesson(f);
    else { s.question = next; save(); }
    render();
    window.scrollTo(0, 0);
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
    const steps = [['theory','Разобраться','book'], ['words','Новые слова','cards'], ['practice','Практика','target'], ['result','Готово','check']];
    const stageNumber = Math.max(0, steps.findIndex(x => x[0] === s.stage));
    const stepper = `<nav class="lesson-stepper" aria-label="Этапы урока">${steps.map(([key, label], i) => `${i ? '<span class="stepper-line" aria-hidden="true"></span>' : ''}${key === 'result' ? `<span class="stepper-step ${s.stage === key ? 'active' : ''}"><span>${icon('check', 12)}</span><span>${label}</span></span>` : `<button class="stepper-step ${s.stage === key ? 'active' : stageNumber > i ? 'finished' : ''}" data-action="lesson-stage" data-id="${id}" data-stage="${key}" ${s.stage === key ? 'aria-current="step"' : ''}><span>${stageNumber > i ? icon('check', 12) : i + 1}</span><span>${label}</span></button>`}`).join('')}</nav>`;
    const next = s.stage === 'result' && isDone(id) ? flat[nextIndex()] : flat[f.index + 1];
    $('#page').innerHTML = `<a class="back-link" href="#/course/${f.level}">${icon('left', 14)}К моему маршруту</a><div class="lesson-heading-row"><div class="lesson-header"><div class="lesson-top-badges"><span class="small-badge">${f.level}</span><span class="neutral-badge">МОДУЛЬ ${f.ui + 1} · УРОК ${f.lei + 1}</span>${isDone(id) ? `<span class="neutral-badge done">${icon('check', 11)} ПРОЙДЕНО</span>` : ''}</div><h1>${esc(l.title)}</h1><div class="lesson-meta"><span>${icon('clock', 14)}${l.time}</span><span>${icon('cards', 14)}${l.vocab.length} ${plural(l.vocab.length, 'слово', 'слова', 'слов')}</span><span>${icon('target', 14)}${l.exercises.length} ${plural(l.exercises.length, 'задание', 'задания', 'заданий')}</span></div>${langToggleHTML()}</div></div>
    <div class="lesson-layout"><div class="lesson-body">${stepper}<div id="lesson-content">${s.stage === 'theory' ? theoryHTML(f) : s.stage === 'words' ? lessonWordsHTML(f) : s.stage === 'practice' ? lessonQuestionHTML(f) : lessonResultHTML(f)}</div>${s.stage !== 'result' ? lessonActionsHTML(f) : ''}${lessonNoteHTML(f)}</div>
    <aside class="panel lesson-aside"><h3>В этом уроке</h3>${steps.slice(0, 3).map(([key, label, ic]) => `<button class="outline-item ${s.stage === key ? 'active' : ''}" data-action="lesson-stage" data-id="${id}" data-stage="${key}">${icon(ic, 16)}<span>${label}</span>${s.stage === key ? '<span class="tiny-dot" style="margin-left:auto"></span>' : ''}</button>`).join('')}<hr><div class="aside-next-title">СЛЕДУЮЩИЙ ШАГ</div><p class="aside-next">${next ? esc(next.lesson.title) : 'Повторение и живая практика'}</p><p class="aside-hint">${next ? (isUnlocked(next.index) ? 'Урок открыт и ждёт тебя' : `Откроется после ${Math.ceil(l.exercises.length * .6)} правильных ответов из ${l.exercises.length}`) : 'После завершения этого урока'}</p><div class="aside-note">${icon('shield', 15)}<span>Можно прерваться в любой момент. Мы запомним, где ты остановился.</span></div></aside></div>`;
  }

  function theoryHTML(f) {
    const l = f.lesson;
    const introHTML = trHTML(l.intro_ru || l.intro, l.intro_en || l.intro);
    const dialogueHTML = (l.dialogue && l.dialogue.length) ? `<section class="dialogue-block"><h3>${icon('message', 17)} Диалог — читай и слушай вслух</h3><div class="dialogue-list">${l.dialogue.map(d => `<div class="dialogue-line"><span class="dialogue-speaker">${esc(d.speaker)}</span><div class="dialogue-bubble"><strong lang="es">${esc(d.es)}</strong><p>${tr(d.ru, d.en)}</p></div><button class="icon-button" data-action="speak" data-text="${esc(d.es)}" aria-label="Послушать: ${esc(d.es)}">${icon('volume', 15)}</button></div>`).join('')}</div></section>` : '';
    const mistakesHTML = (l.mistakes && l.mistakes.length) ? `<section class="mistakes-block"><h3>${icon('info', 17)} Типичные ошибки</h3>${l.mistakes.map(m => `<div class="mistake-item">${trHTML(m.ru, m.en)}</div>`).join('')}</section>` : '';
    const summaryHTML = (l.summary_ru || l.summary_en) ? `<section class="summary-block"><h3>${icon('checkCircle', 17)} Что ты теперь умеешь</h3><p>${trHTML(l.summary_ru, l.summary_en)}</p></section>` : '';
    const vocabPreview = `<section class="vocab-preview"><h3>${icon('headphones', 17)} Новые слова урока — слушай и повторяй</h3><div class="vocab-preview-grid">${(l.vocab || []).map(v => `<div class="vocab-preview-item"><div><strong lang="es">${esc(v.es)}</strong><span>${tr(v.ru || v.en, v.en)}</span></div>${speakBtn(v.es)}</div>`).join('')}</div></section>`;
    return `<article class="lesson-paper"><div class="lesson-objective">${icon('target', 21)}<div><strong>ПОСЛЕ ЭТОГО УРОКА ТЫ СМОЖЕШЬ</strong><p>${esc(l.goal)}</p></div></div><div class="intro">${introHTML}</div>${vocabPreview}${dialogueHTML}${l.rules.map(r => `<section class="theory-rule"><h3>${esc(r.h)}</h3><p>${trHTML(r.ru || r.en, r.en)}</p>${(r.ex || []).map(e => `<div class="example"><div><strong lang="es">${esc(e.es)}</strong><p>${tr(e.ru || e.en, e.en)}</p></div><button class="icon-button" data-action="speak" data-text="${esc(e.es)}" aria-label="Послушать: ${esc(e.es)}">${icon('volume', 15)}</button></div>`).join('')}</section>`).join('')}${mistakesHTML}${summaryHTML}</article>`;
  }

  function wordCard(w) {
    const known = state.known.includes(w.es);
    return `<article class="word-card" data-word-card="${w.index}"><div class="word-card-top"><span class="neutral-badge">${w.level}</span><button class="icon-button" data-action="speak" data-text="${esc(w.es)}" aria-label="Послушать: ${esc(w.es)}">${icon('volume', 15)}</button></div><h3 lang="es">${esc(w.es)}</h3><p class="word-en">${tr(w.ru || w.en, w.en)}</p><p class="word-ex" lang="es">${esc(w.ex || '')}</p>${w.ex ? `<div class="word-ex-row">${speakBtn(w.ex, 'Послушать пример')}</div>` : ''}<button class="known-btn ${known ? 'is-known' : ''}" data-action="toggle-known" data-word="${w.index}" aria-pressed="${known}">${icon(known ? 'checkCircle' : 'check', 14)}${known ? 'Уже знаю' : 'Отметить как знакомое'}</button></article>`;
  }
  function lessonWordsHTML(f) { return `<div class="lesson-objective">${icon('headphones', 22)}<div><strong>СЛУШАЙ, ПОВТОРЯЙ, ЗАПОМИНАЙ</strong><p>Отметь знакомые слова, а новые произнеси вслух. Отметки не сбрасывают упражнения.</p></div></div><div class="vocab-grid lesson-vocab-grid">${f.lesson.vocab.map(v => wordCard(wordMap.get(v.es))).join('')}</div>`; }
  function lessonNoteHTML(f) { return `<details class="note-details" ${state.notes[f.lesson.id] ? 'open' : ''}><summary>${icon('pen', 14)}Моя заметка к уроку</summary><textarea data-note="${f.lesson.id}" aria-label="Заметка к уроку" maxlength="10000" placeholder="Запиши пример или правило своими словами…">${esc(state.notes[f.lesson.id] || '')}</textarea><p class="note-hint">Сохраняется автоматически на этом устройстве.</p></details>`; }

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
    const feedback = answered ? `<div class="answer-feedback ${correct ? '' : 'is-wrong'}" role="status"><strong>${icon(correct ? 'checkCircle' : 'info', 18)}${correct ? 'Всё верно. ¡Muy bien!' : 'Не страшно. Разберёмся.'}</strong><p>${tr(ex.why_ru || ex.why, ex.why)}</p><p class="feedback-correct">Правильно: <b lang="es">${esc(correctText(ex))}</b> ${speakBtn(spk, 'Послушать правильный ответ')}</p></div>` : '';
    let body = '';
    if (t === 'type') {
      const val = answered ? String(answer) : (ui.typeDraft || '');
      body = `<div class="type-task"><label class="type-label" for="type-input"><span>Напиши по-испански</span>${ex.hint ? `<span class="type-hint">${esc(ex.hint)}</span>` : ''}</label><div class="type-row"><input id="type-input" class="type-input ${answered ? (correct ? 'correct' : 'wrong') : ''}" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Например: buenos días" value="${esc(val)}" ${answered ? 'disabled' : ''} data-type-input><button class="btn btn-primary" data-action="type-submit" ${actionAttrs} ${answered ? 'disabled' : ''}>Проверить ${icon('check', 15)}</button></div>${answered ? '' : `<div class="accent-bar" role="group" aria-label="Испанские символы">${ACCENT_CHARS.map(ch => `<button type="button" class="accent-key" data-action="type-char" data-char="${ch}" aria-label="Вставить ${ch}">${ch}</button>`).join('')}</div><p class="question-note">${icon('info', 14)}Регистр и знаки препинания не влияют на проверку. Нажми Enter или «Проверить».</p>`}</div>`;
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
  function lessonActionsHTML(f) {
    const s = state.progress[f.lesson.id], id = f.lesson.id, stage = s.stage;
    if (stage === 'theory') return `<div class="lesson-action-bar"><span class="step-helper">Шаг 1 из 3 · Понятная теория</span><div class="lesson-action-right"><button class="text-link" data-action="lesson-stage" data-id="${id}" data-stage="practice">Уже знаю — к практике</button><button class="btn btn-primary" data-action="lesson-stage" data-id="${id}" data-stage="words">К новым словам ${icon('right', 15)}</button></div></div>`;
    if (stage === 'words') return `<div class="lesson-action-bar"><button class="btn btn-secondary" data-action="lesson-stage" data-id="${id}" data-stage="theory">${icon('left', 14)}Теория</button><button class="btn btn-primary" data-action="lesson-stage" data-id="${id}" data-stage="practice">Потренироваться ${icon('right', 15)}</button></div>`;
    const answered = s.answers[s.question] !== null;
    return `<div class="lesson-action-bar"><button class="btn btn-secondary" data-action="lesson-stage" data-id="${id}" data-stage="words">${icon('left', 14)}К словам</button><button class="btn btn-primary" data-action="lesson-next-question" data-id="${id}" data-q="${s.question}" ${answered ? '' : 'disabled'}>Следующее задание ${icon('right', 15)}</button></div>`;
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
    const known = state.known.includes(w.es);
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
  function filteredWords() {
    const q = ui.vocabQuery.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    const base = ui.vocabLevel === 'available' ? availableWords() : ui.vocabLevel === 'all' ? words : words.filter(w => w.level === ui.vocabLevel);
    return base.filter(w => {
      if (ui.vocabStatus === 'known' && !state.known.includes(w.es)) return false;
      if (ui.vocabStatus === 'new' && state.known.includes(w.es)) return false;
      if (ui.vocabStatus === 'due' && (!state.review[w.es] || state.review[w.es].due > Date.now())) return false;
      if (q && !`${w.es} ${w.en} ${w.ru || ''}`.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(q)) return false;
      return true;
    });
  }
  function renderVocab() {
    $('#page').innerHTML = `${pageHeading('Слова становятся твоими.', 'Слушай, узнавай в примерах и возвращайся к ним вовремя.', `<div class="heading-actions"><button class="btn btn-primary" data-action="review" data-filtered="true">${icon('cards', 16)}Повторить карточки</button></div>`)}<div class="toolbar"><label class="search-field">${icon('search', 17)}<input type="search" data-filter="query" placeholder="Найти слово или перевод…" value="${esc(ui.vocabQuery)}" aria-label="Найти слово или перевод"></label><select class="filter-select" data-filter="level" aria-label="Уровень словаря"><option value="available" ${ui.vocabLevel === 'available' ? 'selected' : ''}>Доступные мне</option><option value="all" ${ui.vocabLevel === 'all' ? 'selected' : ''}>Все уровни</option>${DATA.levels.map(l => `<option value="${l.code}" ${ui.vocabLevel === l.code ? 'selected' : ''}>${l.code} · ${LEVEL_NAMES[l.code]}</option>`).join('')}</select><select class="filter-select" data-filter="status" aria-label="Статус изучения"><option value="all" ${ui.vocabStatus === 'all' ? 'selected' : ''}>Все слова</option><option value="new" ${ui.vocabStatus === 'new' ? 'selected' : ''}>Новые</option><option value="known" ${ui.vocabStatus === 'known' ? 'selected' : ''}>Уже знаю</option><option value="due" ${ui.vocabStatus === 'due' ? 'selected' : ''}>Пора повторить</option></select></div><div class="list-meta" id="vocab-meta"></div><div class="vocab-grid" id="vocab-list"></div>`;
    renderWordList();
  }
  function renderWordList() {
    const list = filteredWords();
    if (!$('#vocab-list')) return;
    $('#vocab-meta').innerHTML = `<span>${list.length} ${plural(list.length, 'слово', 'слова', 'слов')} ${ui.vocabLevel === 'available' ? 'из открытых уроков' : 'в этой подборке'}</span><span>${icon('checkCircle', 14)}Знакомо: ${state.known.length}</span>`;
    $('#vocab-list').innerHTML = list.map(wordCard).join('') || `<div class="empty-state">${icon('search', 34)}<h2>Пока ничего не нашлось</h2><p>Попробуй другой запрос или убери фильтры.</p><button class="btn btn-secondary" data-action="clear-filters">Сбросить фильтры</button></div>`;
    const b = $('[data-action="review"][data-filtered]');
    if (b) b.disabled = !list.length;
  }

  function startReview(filtered = false, restart = false) {
    if (!restart && state.reviewSession && state.reviewSession.index < state.reviewSession.deck.length && !filtered) { navigate('review'); return; }
    let source = filtered ? filteredWords() : dueWords();
    if (!source.length && !filtered) source = availableWords().filter(w => !state.known.includes(w.es) && !state.review[w.es]);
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
      if (!state.known.includes(es)) state.known.push(es);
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
  function renderPractice(mode) {
    if (mode) {
      if (!state.practiceSession || state.practiceSession.kind !== mode) {
        $('#page').innerHTML = `${pageHeading(mode === 'quiz' ? 'Вспомним изученное?' : 'Глаголы в твоём ритме.', 'Немного практики, чтобы знания стали увереннее.')}<div class="empty-state">${icon('target', 38)}<h2>Всё готово к тренировке</h2><p>${mode === 'quiz' ? 'Вопросы будут только из пройденных уроков. Если ты ещё не начинал курс — из первого открытого урока.' : 'Шесть форм одного глагола. Можно выбрать другой глагол и время на странице практики.'}</p><button class="btn btn-primary" data-action="${mode === 'quiz' ? 'start-quiz' : 'start-conj'}">Начать ${icon('right', 15)}</button></div>`;
        return;
      }
      renderPracticePlayer();
      return;
    }
    const pool = quizPool(), s = state.practiceSession;
    $('#page').innerHTML = `${pageHeading('Не просто знать. Уметь.', 'Закрепляй пройденное — без случайных тем и лишней гонки.')}${s && !s.finished ? `<div class="info-note practice-resume-banner">${icon('clock', 18)}<p>У тебя есть незаконченная тренировка. <a class="text-link" href="#/practice/${s.kind}">Продолжить с задания ${s.index + 1} ${icon('right', 13)}</a></p></div>` : ''}<div class="practice-cards"><article class="practice-mode-card"><div class="mode-icon">${icon('target', 24)}</div><h2>Проверка по пройденному</h2><p>Только знакомые темы из завершённых уроков: выбор ответа и аудирование. После каждого шага — понятный разбор.</p><div class="lesson-meta"><span>${icon('clock', 14)}3–5 мин</span><span>${icon('checkCircle', 14)}${Math.min(pool.length, 10)} заданий</span></div><button class="btn btn-primary" data-action="start-quiz">Проверить себя ${icon('right', 16)}</button></article><article class="practice-mode-card"><div class="mode-icon mode-icon-warm">${icon('pen', 23)}</div><h2>Глаголы без запинки</h2><p>Один глагол, одно время, все шесть лиц подряд с озвучкой. Лучший способ довести спряжения до автоматизма.</p><div class="mode-controls"><label>Глагол<select class="filter-select" data-conj="verb">${Object.entries(VERBS).map(([v, label]) => `<option value="${v}" ${ui.conjVerb === v ? 'selected' : ''}>${label}</option>`).join('')}</select></label><label>Время<select class="filter-select" data-conj="time">${Object.entries(TIMES).map(([t, label]) => `<option value="${t}" ${ui.conjTime === t ? 'selected' : ''}>${label}</option>`).join('')}</select></label></div><button class="btn btn-secondary" data-action="start-conj">Потренироваться ${icon('right', 16)}</button></article></div><div class="info-note">${icon('info', 18)}<p>За успешную тренировку начисляется +10 XP один раз в день для каждого режима. Повторять можно сколько угодно.</p></div>${grammarHTML()}`;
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
    $('#page').innerHTML = `<a class="back-link" href="#/practice">${icon('left', 14)}К практике</a>${pageHeading(h, s.kind === 'quiz' ? 'Знакомые темы, новые уверенные ответы.' : 'Обрати внимание на лицо, время и ударение.')}<div class="practice-player">${questionHTML(q, q.opts.map((_, j) => j), s.answers[i], `data-action="practice-answer" data-q="${i}"`, i + 1, s.items.length, score)}<div class="lesson-action-bar"><span class="step-helper">Ответы сохраняются автоматически</span><button class="btn btn-primary" data-action="practice-next" data-q="${i}" ${answered ? '' : 'disabled'}>Следующее задание ${icon('right', 15)}</button></div></div>`;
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
    if (i < 0) finishPractice();
    else { s.index = i; save(); }
    render();
    window.scrollTo(0, 0);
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
  function closeModal() { const d = $('#modal'); if (d.open) d.close(); ui.pendingImport = null; }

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

  function speak(text, button) {
    if (!state.settings.audio) { toast('Озвучка выключена. Её можно включить в настройках.'); return; }
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) { toast('Этот браузер не поддерживает озвучку. Текст и переводы доступны без неё.', true); return; }
    try {
      speechSynthesis.cancel();
      document.querySelectorAll('.is-speaking').forEach(b => b.classList.remove('is-speaking'));
      const utterance = new SpeechSynthesisUtterance(String(text).slice(0, 700));
      utterance.lang = state.settings.voice;
      utterance.rate = state.settings.rate;
      const voices = speechSynthesis.getVoices();
      const voice = voices.find(v => v.lang === state.settings.voice) || voices.find(v => v.lang.toLowerCase().startsWith('es'));
      if (voice) utterance.voice = voice;
      const clear = () => { button?.classList.remove('is-speaking'); button?.removeAttribute('aria-busy'); };
      utterance.onstart = () => { button?.classList.add('is-speaking'); button?.setAttribute('aria-busy', 'true'); };
      utterance.onend = clear;
      utterance.onerror = e => { clear(); if (!['canceled', 'interrupted'].includes(e.error)) toast('Испанский голос сейчас недоступен в браузере. Попробуй другой вариант в настройках.', true); };
      speechSynthesis.speak(utterance);
    } catch (error) { toast('Не удалось включить голос браузера. Текст урока доступен полностью.', true); }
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
        toast(state.settings.freeNav ? 'Свободный доступ включён: все 56 уроков открыты!' : 'Включён последовательный режим по шагам.');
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
      case 'clear-filters': ui.vocabQuery = ''; ui.vocabLevel = 'all'; ui.vocabStatus = 'all'; render({preserveScroll: true}); break;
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
      case 'speak': speak(b.dataset.text || '', b); break;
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
    if (el.matches('[data-filter="query"]')) { ui.vocabQuery = el.value; renderWordList(); }
    if (el.matches('[data-type-input]')) ui.typeDraft = el.value;
    if (el.matches('[data-note]') && byId[el.dataset.note]) { state.notes[el.dataset.note] = el.value.slice(0, 10000); save(); }
    if (el.id === 'reset-input') $('#reset-button').disabled = el.value.trim().toUpperCase() !== 'СБРОСИТЬ';
  });
  document.addEventListener('change', event => {
    const el = event.target;
    if (el.matches('[data-filter="level"]')) { ui.vocabLevel = el.value; renderWordList(); }
    if (el.matches('[data-filter="status"]')) { ui.vocabStatus = el.value; renderWordList(); }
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
  $('#modal').addEventListener('close', () => { ui.pendingImport = null; if (routeReady) render({preserveScroll: true}); });
  window.addEventListener('hashchange', () => {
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
  ui.route = routeFromHash();
  routeReady = true;
  render();
  if (cloud.enabled && navigator.onLine !== false) setTimeout(() => syncNow({silent: true}), 300);
  if (initialMessage) setTimeout(() => toast(initialMessage, true), 500);
})();
