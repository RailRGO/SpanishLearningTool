'use strict';
// Idempotent post-merge fixes for assets/course-data.js.
// Run after build.cjs:  node tests/a2/patch-post.cjs
const fs = require('fs'), vm = require('vm'), path = require('path');
const FILE = path.join(__dirname, '..', '..', 'assets', 'course-data.js');
const sb = { window: {} };
vm.runInNewContext(fs.readFileSync(FILE, 'utf8'), sb);
const D = sb.window.RUTA_DATA;
const L = {};
D.curriculum.forEach(c => c.units.forEach(u => u.lessons.forEach(l => { L[l.id] = l; })));
const need = id => { if (!L[id]) throw new Error('missing lesson ' + id); return L[id]; };

const V = (es, ru, en, ex) => ({ es, ru, en, ex });
const X = (wrong, right, why_ru, en) => ({ wrong, right, why_ru, en, ru: `✗ ${wrong} → ✓ ${right}. ${why_ru}` });
function addVocab(id, items) {
  const l = need(id); const have = new Set(l.vocab.map(v => v.es.toLowerCase()));
  for (const v of items) if (!have.has(v.es.toLowerCase())) { l.vocab.push(v); have.add(v.es.toLowerCase()); }
}
function addMistakes(id, items) {
  const l = need(id); const have = new Set(l.mistakes.map(m => m.wrong));
  for (const m of items) if (!have.has(m.wrong)) { l.mistakes.push(m); have.add(m.wrong); }
}

// ---------- a2u1l2: dedupe vocab, add items, fix 2nd mistake ----------
{
  const l = need('a2u1l2');
  l.vocab = l.vocab.filter(v => !(v.es === 'de repente' && v.ru === 'вдруг / внезапно'));
  addVocab('a2u1l2', [
    V('de repente', 'вдруг, внезапно', 'suddenly', 'De repente, llegó Ana.'),
    V('ya', 'уже', 'already', 'Cuando llegué, la película ya empezaba.'),
    V('todavía', 'всё ещё', 'still', 'Todavía dormía cuando sonó el móvil.'),
    V('caerse', 'упасть', 'to fall down', 'Me caí mientras corría por el parque.'),
  ]);
  const i = l.mistakes.findIndex(m => m.wrong.startsWith('Ayer llovía una vez'));
  if (i >= 0) l.mistakes[i] = X('De repente empezaba a llover.', 'De repente empezó a llover.',
    'После «de repente» идёт внезапное, однократное событие — это pretérito indefinido (empezó), а не фон-imperfecto.',
    'De repente introduces a sudden one-off event: use pretérito (empezó).');
}

// ---------- a2u2l2: theory fully matches the new title ----------
{
  const l = need('a2u2l2');
  l.intro_ru = 'Три вещи, которые мы говорим каждый день: <b>желания</b> (<i>quiero, me gustaría, tengo ganas de</i>), <b>предпочтения</b> (<i>prefiero, preferiría, me da igual</i>) и <b>потребности</b> (<i>necesito, me hace falta</i>). Секрет вежливости — <b>condicional</b> = инфинитив + <b>-ía, -ías, -ía, -íamos, -íais, -ían</b>: <i>Me gustaría…, ¿Podrías…?, Preferiría…</i>';
  l.intro_en = 'Wishes (<i>quiero, me gustaría, tengo ganas de</i>), preferences (<i>prefiero, preferiría, me da igual</i>) and needs (<i>necesito, me hace falta</i>). The politeness key is the <b>condicional</b>: infinitive + -ía…: <i>Me gustaría…, ¿Podrías…?</i>';
  l.intro = l.intro_en;
  l.visual = {
    kind: 'contrast', title: 'Хочу · предпочитаю · нужно',
    cards: [
      { badge: 'Желание', title: 'Quiero → Me gustaría / Tengo ganas de', rule: 'Condicional смягчает: инфинитив + -ía', es: 'Me gustaría vivir un año en Málaga.', ru: 'Мне бы хотелось пожить год в Малаге.' },
      { badge: 'Предпочтение', title: 'Prefiero A (a B) · ¿Qué prefieres?', rule: 'preferir (e→ie): prefiero, prefieres…', es: '—¿Playa o montaña? —Prefiero la montaña.', ru: '—Пляж или горы? —Я предпочитаю горы.' },
      { badge: 'Потребность', title: 'Necesito · Me hace(n) falta', rule: 'hacer falta строится как gustar', es: 'Me hacen falta dos sillas más.', ru: 'Мне нужны ещё два стула.' },
      { badge: 'Мягкая просьба', title: '¿Podrías…? / ¿Le importaría…?', rule: 'Открывает любые двери в Испании', es: '¿Podrías hablar un poco más despacio?', ru: 'Ты не мог бы говорить чуть помедленнее?' },
    ],
  };
  if (!l.dialogue.some(d => /Prefiero un té/.test(d.es))) l.dialogue.push(
    { speaker: 'Camarera', es: 'Muy bien. ¿Prefiere café o té?', ru: 'Отлично. Вы предпочитаете кофе или чай?', en: 'Very good. Would you prefer coffee or tea?' },
    { speaker: 'Cliente', es: 'Prefiero un té, gracias. Y me hace falta una cucharilla.', ru: 'Я предпочитаю чай, спасибо. И мне нужна ложечка.', en: 'I prefer tea, thanks. And I need a teaspoon.' },
  );
  l.mistakes = l.mistakes.filter(m => !m.wrong.startsWith('Yo querría decir'));
  addMistakes('a2u2l2', [
    X('Me hace falta dos sillas.', 'Me hacen falta dos sillas.', '«Hacer falta» работает как gustar: глагол согласуется с тем, ЧТО нужно. Два стула → hacen.', 'Hacer falta agrees with the needed thing: me hacen falta dos sillas.'),
    X('Prefiero más el té que el café.', 'Prefiero el té al café.', 'В preferir уже есть «больше» — más не нужен. Сравнение строится через a: prefiero A a B.', 'Preferir already means "like more": prefiero A a B, without más.'),
  ]);
}

// ---------- a2u4l1: equality card must show tan + adjective ----------
{
  const c = need('a2u4l1').visual.cards.find(c => c.badge === 'Одинаково');
  if (c) { c.title = 'tan + прил. · tanto + сущ. + COMO'; c.rule = 'Для равенства ставим como'; c.es = 'Hoy no hace tanto calor como ayer: el día es tan bonito como el domingo.'; c.ru = 'Сегодня не так жарко, как вчера: день такой же чудесный, как в воскресенье.'; }
}

// ---------- B1–C2: vocab ≥ 3, mistakes ≥ 2 ----------
addVocab('b1u3l1', [
  V('fue descubierto/a por', 'был(а) открыт(а) кем-то', 'was discovered by', 'América fue descubierta por los europeos en 1492.'),
  V('será inaugurado/a', 'будет открыт(а) (торжественно)', 'will be opened', 'El museo será inaugurado en mayo.'),
  V('se vende(n)', 'продаётся / продаются', 'is/are sold', 'Se venden pisos en el centro.'),
]);
addVocab('b2u1l1', [
  V('ya / todavía no', 'уже / ещё не', 'already / not yet', 'Cuando llamaste, todavía no había comido.'),
  V('nunca antes', 'никогда раньше', 'never before', 'Nunca antes había visto el mar.'),
  V('para entonces', 'к тому времени', 'by then', 'Para entonces ya habíamos terminado.'),
]);
addVocab('b2u1l2', [
  V('si tuviera', 'если бы у меня было (сейчас)', 'if I had', 'Si tuviera dinero, viajaría más.'),
  V('habría + participio', 'я бы сделал(а) (тогда)', 'would have …', 'Habría ido contigo.'),
  V('ojalá hubiera…', 'жаль, что не… / если бы только…', 'I wish I had…', 'Ojalá hubiera estudiado más.'),
]);
addVocab('c1u1l2', [
  V('no obstante', 'тем не менее, однако', 'nevertheless', 'Es caro; no obstante, merece la pena.'),
  V('llegar a un acuerdo', 'прийти к соглашению', 'to reach an agreement', 'Al final llegamos a un acuerdo.'),
  V('ceder', 'уступить', 'to give in / concede', 'Estamos dispuestos a ceder en el precio.'),
  V('a cambio de', 'в обмен на', 'in exchange for', 'Bajamos el precio a cambio de un contrato más largo.'),
]);

addMistakes('b1u2l1', [X('Es caro, por eso lo compro.', 'Es caro; sin embargo, lo compro.', '«Por eso» = «поэтому» (причина → следствие). Для противопоставления «дорого, НО покупаю» нужен sin embargo.', 'Por eso expresses result; use sin embargo for contrast.')]);
addMistakes('b1u2l2', [X('Dijo que viene mañana. (о вчерашнем разговоре)', 'Dijo que vendría al día siguiente.', 'При пересказе прошлого времена сдвигаются: futuro/presente → condicional/imperfecto, а «mañana» → «al día siguiente».', 'In past reported speech shift tenses and time words: vendría al día siguiente.')]);
addMistakes('b1u3l1', [X('El puente fue construido de los romanos.', 'El puente fue construido por los romanos.', 'Деятеля в страдательном залоге вводит предлог por, а не de.', 'The agent in the passive is introduced by por.')]);
addMistakes('b1u3l2', [X('Creo que no es verdad → No creo que es verdad.', 'No creo que sea verdad.', 'Утвердительное «creo que» требует indicativo, а отрицательное «no creo que» — subjuntivo (sea).', 'Creo que + indicative, but no creo que + subjunctive.')]);
addMistakes('b2u1l1', [X('Cuando llegué, la película ya empezó.', 'Cuando llegué, la película ya había empezado.', 'Действие, случившееся ДО другого прошлого действия, — pluscuamperfecto (había empezado).', 'An action prior to another past action takes the pluperfect.')]);
addMistakes('b2u1l2', [X('Si tendría tiempo, iría.', 'Si tuviera tiempo, iría.', 'После si никогда не ставится condicional (tendría) — только subjuntivo imperfecto (tuviera).', 'Never use the conditional after si: si tuviera.')]);
addMistakes('b2u2l1', [X('Mi salario es muy barato.', 'Mi salario es muy bajo.', 'Barato/caro — о цене товаров. Зарплата бывает alta / baja.', 'Salaries are alto/bajo, not barato/caro.')]);
addMistakes('b2u2l2', [X('Por una parte… por otra lado…', 'Por una parte… por otra parte… / Por un lado… por otro lado…', 'Согласуй род: otra parte, otro lado. Смешивать выражения por una parte и por otro lado допустимо.', 'Match gender: otra parte, otro lado. Mixed expressions are possible.')]);
addMistakes('b2u3l1', [X('Estimado Sr. García: ¿Qué tal, tío?', 'Estimado Sr. García: Me pongo en contacto con usted para…', 'В официальном письме не смешивай регистры: usted и нейтральная лексика, без разговорных tío / oye.', 'Do not mix registers in formal writing: usted, no slang.')]);
addMistakes('c1u1l1', [X('Estoy en la luna de miel. (= я рассеян)', 'Estoy en la luna / en las nubes.', '«Luna de miel» — это медовый месяц! «Рассеян» — estar en la luna или estar en las nubes.', 'Luna de miel means honeymoon; distracted = estar en la luna/en las nubes.')]);
addMistakes('c1u1l2', [X('Estoy de acuerdo contigo en parte, pero no.', 'Coincido contigo en parte; sin embargo, discrepo en el plazo.', 'Частичное согласие на C1 требует уточнить, В ЧЁМ именно ты не согласен, иначе фраза звучит как резкий отказ.', 'Partial agreement should specify the point of disagreement.')]);
addMistakes('c1u2l1', [X('Es un libro muy interesante de leer y lo leí en una librería pública.', 'Lo saqué de la biblioteca.', 'Ложный друг: la librería — книжный МАГАЗИН, а библиотека — la biblioteca.', 'Librería = bookshop; library = biblioteca.')]);
addMistakes('c2u1l1', [X('Usar «literalmente» para усиления: «Literalmente me morí de risa».', 'Me morí de risa. / Fue para morirse de risa.', 'Гипербола в испанском и так понятна; «literalmente» здесь — англицизм-паразит, который портит стиль.', 'Avoid using literalmente as an intensifier; the hyperbole works alone.')]);
addMistakes('c2u2l1', [X('Los Sanfermines son en Valencia y las Fallas en Pamplona.', 'Los Sanfermines son en Pamplona y las Fallas en Valencia.', 'Праздники привязаны к городам: бег быков (San Fermín) — Памплона, огненные Fallas — Валенсия.', 'San Fermín is in Pamplona; Las Fallas are in Valencia.')]);

// ---------- mistakes.ru: remove doubled punctuation "teléfono.. Сон" ----------
D.curriculum.forEach(c => c.units.forEach(u => u.lessons.forEach(l => (l.mistakes || []).forEach(m => {
  if (typeof m.ru === 'string') m.ru = m.ru.replace(/([.!?…])\.(\s)/g, '$1$2').replace(/\)\.\.(\s)/g, ').$1');
}))));

// ---------- Songs: one real artist/title per card; honest flag for illustrative lines ----------
const song = (id, patch) => Object.assign(need(id).media.song, patch);
song('a1u1l1', { artist: 'Ritchie Valens' });
song('a1u2l1', { lyric: '¿Qué hora son, mi corazón? Te lo dije bien clarito.', ru: 'Который час, сердце моё? Я же сказал тебе совершенно ясно.', spotlight: '«¿Qué hora son?» — разговорный латиноамериканский вариант; в учебной норме — «¿Qué hora es?». Ответ: «Es la una», но «Son las dos, las tres…».' });
song('a1u4l2', { artist: 'Испанская поговорка', title: 'Mi casa es tu casa', yt: 'mi casa es tu casa significado' });
song('a1u5l3', { lyric: 'Todo aquel que piense que la vida es desigual tiene que saber que no es así: la vida es una hermosura, hay que vivirla.', ru: 'Каждый, кто думает, что жизнь несправедлива, должен знать (tiene que saber), что это не так: жизнь прекрасна, её нужно прожить (hay que vivirla)!', spotlight: 'В одном куплете королевы сальсы Селии Крус встречаются ОБЕ конструкции урока: «tiene que saber» и «hay que vivirla»!' });
song('a1u6l2', { artist: 'Soda Stereo', title: 'De música ligera', lyric: 'Ella durmió al calor de las masas y yo desperté queriendo soñarla.', ru: 'Она уснула в тепле толпы, а я проснулся, желая снова увидеть её во сне.', spotlight: 'Два pretérito indefinido подряд: «durmió» (dormir, o→u в 3-м лице) и «desperté» (despertar, yo -é) — законченные действия в прошлом!', yt: 'Soda Stereo De musica ligera' });
song('a1u9l2', { artist: 'Фраза-иллюстрация', title: 'Tengo ganas de ti', yt: 'tengo ganas de ti significado' });
song('a1u10l2', { title: 'Eugenio Salvador Dalí' });
song('b1u1l2', { artist: 'Фраза-иллюстрация', title: '¿Qué habría sido?', yt: 'que habria sido de nosotros cancion' });
song('b1u3l1', { title: 'La fuerza del destino' });
song('b2u1l2', { artist: 'Фраза-иллюстрация', title: 'Si hubiera sabido', yt: 'si hubiera sabido cancion' });
song('b2u3l1', { title: 'Despechá', yt: 'Rosalia Despecha' });
song('c1u1l1', { artist: 'Estopa', title: 'Como Camarón' });
// Lines that are not verbatim quotes → shown as «Фраза в духе песни».
const ILLUSTRATIVE = ['a1u1l3', 'a1u2l2', 'a1u2l4', 'a1u3l1', 'a1u4l2', 'a1u4l4', 'a1u7l2', 'a1u8l2', 'a1u9l2', 'a1u10l1', 'a1u10l2',
  'b1u1l1', 'b1u1l2', 'b1u2l1', 'b1u2l2', 'b1u3l1', 'b1u4l1', 'b2u1l1', 'b2u1l2', 'b2u2l2', 'b2u3l1', 'c1u1l1', 'c1u1l2', 'c2u2l1'];
Object.values(L).forEach(l => { delete l.media.song.illustrative; });
ILLUSTRATIVE.forEach(id => { need(id).media.song.illustrative = true; });

fs.writeFileSync(FILE, 'window.RUTA_DATA = ' + JSON.stringify(D) + ';\n');
console.log('patched', FILE, fs.statSync(FILE).size, 'bytes');
