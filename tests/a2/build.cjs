// Rebuilds A2 from the pre-merge data snapshot: node tests/a2/build.cjs && node tests/a2/patch-post.cjs
const fs = require('fs'), vm = require('vm'), path = require('path'), zlib = require('zlib');
const FILE = path.join(__dirname, '..', '..', 'assets', 'course-data.js');
const ORIG = path.join(__dirname, 'course-data.orig.js.gz');
const sb = { window: {} };
vm.runInNewContext(zlib.gunzipSync(fs.readFileSync(ORIG)).toString('utf8'), sb);
const D = sb.window.RUTA_DATA;
const a2 = D.curriculum.find(c => c.level === 'A2');
const old = {};
a2.units.forEach(u => u.lessons.forEach(l => { old[l.id] = l; }));
if (Object.keys(old).some(id => id.startsWith('a2m'))) { console.error('A2 already expanded — rebuild from original data'); }

const items = [];
for (let i = 1; i <= 11; i++) items.push(...require(path.join(__dirname, `m${i}.cjs`)));
const fresh = {}, upgrades = {};
items.forEach(it => { if (it.upgrade) upgrades[it.upgrade] = it; else fresh[it.id] = it; });

const SUMMARY = {
  a2u2l2: 'Ты выражаешь желания (quiero, me gustaría, tengo ganas de, sueño con), предпочтения (prefiero, preferiría, me da igual) и потребности (necesito, me hace falta), а также вежливо просишь через condicional.',
  a2u4l1: 'Ты сравниваешь людей, места и ситуации: más/menos… que, tan… como, tanto… como, el más… de, mejor/peor/mayor/menor и -ísimo.',
  a2u5l1: 'Ты понимаешь, что формы pase, tenga, venga — это subjuntivo, и желаешь другим добра: quiero que vengas, espero que te guste, ¡ojalá!, ¡que te mejores!, ¡que aproveche!',
  a2u1l1: 'Ты образуешь imperfecto (всего 3 исключения: era, iba, veía) и описываешь привычки, людей, возраст, время и погоду в прошлом, сравнивая «antes» и «ahora».',
  a2u1l2: 'Ты соединяешь фон (imperfecto) и события (indefinido) в одной истории и понимаешь, как время меняет смысл: conocía/conocí, sabía/supe, quería/quise.',
  a2u2l1: 'Ты строишь futuro simple, включая 12 неправильных основ (tendré, haré, diré, podré, habrá…), отличаешь его от ir a + infinitivo и используешь для предположений.',
  a2u3l1: 'Ты не путаешь por (причина, обмен, средство, путь, время суток) и para (цель, получатель, срок, направление, мнение).',
  a2u3l2: 'Ты заменяешь существительные местоимениями lo, la, los, las и ставишь их перед глаголом или в конце инфинитива, герундия и императива.'
};
function arrange(exs) {
  const ch = exs.filter(e => !e.type), sp = t => exs.find(e => e.type === t);
  const out = [...ch.slice(0, 3), sp('listen'), ch[3], ch[4], sp('type'), ch[5], sp('order'), ch[6], sp('match'), ch[7]].filter(Boolean);
  if (out.length !== exs.length) throw new Error('arrange mismatch');
  return out;
}
function upgrade(id) {
  const l = JSON.parse(JSON.stringify(old[id])), u = upgrades[id];
  if (!u) throw new Error('missing upgrade ' + id);
  const seen = new Set(l.vocab.map(v => v.es));
  for (const v of u.vocab || []) if (!seen.has(v.es)) { l.vocab.push(v); seen.add(v.es); }
  l.rules = [...l.rules, ...(u.rules || [])];
  l.exercises = arrange([...l.exercises, ...u.ex]);
  if (u.media) l.media = u.media;
  if (u.title) l.title = u.title;
  if (u.goal) l.goal = u.goal;
  if (u.time) l.time = u.time;
  if (SUMMARY[id]) { l.summary_ru = SUMMARY[id]; l.summary_en = SUMMARY[id]; }
  // refresh speaking with the richer rule examples when fewer than 4
  const sp = l.speaking || [];
  for (const r of l.rules) for (const e of r.ex || []) if (sp.length < 4 && !sp.some(s => s.es === e.es)) sp.push({ es: e.es, ru: e.ru, context: String(r.h).replace(/<[^>]+>/g, '') });
  l.speaking = sp;
  return l;
}
const get = id => fresh[id] || upgrade(id);
const plan = [
  ['a2u1', 'A2.1 · Repaso y comunicación', 'Повторить A1 на новом уровне: подробный рассказ о себе, начало и конец диалога, обращение, переспрос забытого.', ['a2m1l1', 'a2m1l2']],
  ['a2u2', 'A2.1 · Ser, estar, gustos y opiniones', 'Расширенные ser/estar, глаголы типа gustar (doler, molestar, parecer), мнение и степень уверенности.', ['a2m2l1', 'a2m2l2', 'a2m2l3']],
  ['a2u3', 'A2.1 · Salud, permiso y obligación', 'Здоровье и симптомы, модальные poder / deber / tener que, разрешение и запрет.', ['a2m3l1', 'a2m3l2']],
  ['a2u4', 'A2.1 · Ahora mismo y planes juntos', 'Estar + gerundio, предложения, приглашения, согласие и отказ.', ['a2m4l1', 'a2m4l2']],
  ['a2u5', 'A2.1 · Contar el pasado I', 'Pretérito perfecto, неправильный indefinido и imperfecto — три инструмента прошлого.', ['a2m5l1', 'a2m5l2', 'a2u1l1']],
  ['a2u6', 'A2.2 · Contar el pasado II', 'Indefinido vs imperfecto, три прошедших в одной истории, удивление, радость и интерес.', ['a2u1l2', 'a2m6l2']],
  ['a2u7', 'A2.2 · Futuro, condiciones y deseos', 'Futuro simple, Si + presente + futuro, желания, предпочтения и потребности.', ['a2u2l1', 'a2m7l2', 'a2u2l2']],
  ['a2u8', 'A2.2 · Comparar y precisar', 'Сравнение людей, предметов, мест и ситуаций; por и para.', ['a2u4l1', 'a2u3l1']],
  ['a2u9', 'A2.2 · Pronombres y estilo indirecto', 'Местоимения прямого и косвенного дополнения (se lo), их позиция, прямая и косвенная речь.', ['a2u3l2', 'a2m9l2', 'a2m9l3']],
  ['a2u10', 'A2.2 · Imperativo y buenos deseos', 'Повелительное наклонение для tú, usted, vosotros, ustedes и мост к subjuntivo: ¡que te mejores!', ['a2m10l1', 'a2m10l2', 'a2u5l1']],
  ['a2u11', 'A2.2 · Fiestas, costumbres y sobremesa', 'Поздравления и праздники, социальное поведение, семейный обед и sobremesa.', ['a2m11l1', 'a2m11l2', 'a2m11l3']]
];
const used = new Set();
a2.units = plan.map(([id, title, goal, ids]) => ({ id, title, goal, lessons: ids.map(x => { used.add(x); return get(x); }) }));
const missingOld = Object.keys(old).filter(id => !used.has(id));
const missingNew = Object.keys(fresh).filter(id => !used.has(id));
if (missingOld.length || missingNew.length) throw new Error('unplaced lessons: ' + missingOld.concat(missingNew));

const meta = D.levels.find(l => l.code === 'A2');
meta.desc = 'Элементарный уровень испанского (120 ак. часов: A2.1 + A2.2): свободное общение на ежедневные темы — о себе, работе, хобби, здоровье и планах — с тремя прошедшими временами (perfecto, indefinido, imperfecto), presente и futuro.';
meta.can = [
  'Рассказывать о прошлых событиях и планах, используя perfecto, indefinido, imperfecto, presente и futuro',
  'Сравнивать, выражать мнение, уверенность, желания, предпочтения и нужды, говорить о здоровье',
  'Приглашать, предлагать, поздравлять, просить разрешения и вести несложную беседу с носителем языка'
];
meta.hours = '120 академических часов (A2.1 + A2.2)';
meta.syllabus = {
  title: 'Уровень A2 — элементарный уровень испанского языка',
  duration: '120 академических часов · 2 уровня по 60: A2.1 (модули 1–5) и A2.2 (модули 6–11)',
  intro: 'Уровень A2 — важный шаг к среднему уровню владения испанским. Вы понимаете наиболее употребительные фразы и выражения и свободнее общаетесь на ежедневные темы: подробно рассказываете о себе, работе, хобби, здоровье и других нетрудных темах. В грамматике вы используете три прошедших времени изъявительного наклонения (pretérito perfecto, indefinido и imperfecto), а также presente и futuro — а значит, можете рассказать о случившихся событиях и о своих планах. Этих знаний достаточно для несложной беседы с носителем языка.',
  skills: [
    'Описывать ситуацию или событие в прошедшем времени',
    'Выражать свои мысли в будущем времени',
    'Сравнивать людей, предметы, места и ситуации',
    'Выражать своё и узнавать чужое мнение о чём-то или о ком-то',
    'Выражать степень уверенности',
    'Спрашивать разрешение и отказывать в разрешении',
    'Выражать и спрашивать о желаниях',
    'Выражать и спрашивать о предпочтениях',
    'Выражать и спрашивать о нуждах',
    'Объяснять и спрашивать о состоянии здоровья и симптомах болезни',
    'Предлагать чем-то заняться и отвечать на предложение',
    'Выражать удивление, радость, интерес',
    'Поздравлять с праздниками',
    'Обращаться к собеседнику',
    'Спрашивать о забытом: вопрос, слово, выражение',
    'Приглашать и предлагать что-либо',
    'Принимать или отклонять предложение',
    'Начинать и заканчивать диалог'
  ],
  grammar: [
    'Повторение уровня A1 (presente правильных и неправильных глаголов)',
    'Расширение сфер использования глаголов SER и ESTAR',
    'Продолжение изучения правильных и неправильных глаголов (perfecto, indefinido, futuro)',
    'Глаголы, спрягающиеся как GUSTAR: doler, molestar, parecer, importar, interesar',
    'Pretérito Imperfecto (прошедшее незавершённое время)',
    'Разница между Pretérito Indefinido и Imperfecto (и Pretérito Perfecto)',
    'Futuro de Indicativo (будущее время), включая неправильные основы',
    'Структура Si + Presente + Futuro',
    'Модальные глаголы: poder, deber, tener que (и hay que)',
    'Глагол ESTAR + gerundio',
    'Прямая и косвенная речь',
    'Использование местоимений: прямое и косвенное дополнение, se lo, позиция',
    'Повелительное наклонение для TÚ и ВЫ (usted, vosotros, ustedes)'
  ],
  culture: [
    'Социальное поведение в испаноговорящих странах: приветствия, tú и usted, расписание дня, пунктуальность',
    'Общение в кругу семьи и друзей во время и после еды: семейный обед и la sobremesa',
    'Праздники и поздравления: Nochebuena, Nochevieja и 12 виноградин, Reyes Magos, Día de Muertos'
  ]
};
// Only replace A2; preserve later work on B1 and all unrelated curriculum data.
const current = {window:{}};
vm.runInNewContext(fs.readFileSync(FILE, 'utf8'), current);
const target = current.window.RUTA_DATA;
target.curriculum[target.curriculum.findIndex(c => c.level === 'A2')] = a2;
target.levels[target.levels.findIndex(l => l.code === 'A2')] = meta;
fs.writeFileSync(FILE, 'window.RUTA_DATA = ' + JSON.stringify(target) + ';\n');
const n = a2.units.reduce((s, u) => s + u.lessons.length, 0), ex = a2.units.reduce((s, u) => s + u.lessons.reduce((a, l) => a + l.exercises.length, 0), 0);
console.log('A2 units', a2.units.length, 'lessons', n, 'exercises', ex);
