'use strict';
// Idempotently merge B1 into the current curriculum; never replace other levels.
const fs = require('fs'), path = require('path'), vm = require('vm');
const {V,C,T,O,M,L,R,D,X,CT,lesson} = require('../a2/lib.cjs');
const file = path.join(__dirname,'../../assets/course-data.js');
const sandbox = {window:{}};
vm.runInNewContext(fs.readFileSync(file,'utf8'), sandbox);
const data = sandbox.window.RUTA_DATA;
const b1 = data.curriculum.find(x => x.level === 'B1');
const old = Object.fromEntries(b1.units.flatMap(u => u.lessons).filter(l => /^b1u/.test(l.id)).map(l => [l.id,l]));
const specs = require('./lessons.cjs');
const russian = require('./russian.cjs');
const tracks = [['Diego Torres','Color esperanza'],['Jorge Drexler','Todo se transforma'],['Rozalén','Girasoles'],['Jarabe de Palo','Bonito'],['La Oreja de Van Gogh','Rosas'],['Vetusta Morla','Copenhague']];
const lessons = Object.fromEntries(specs.map((s, lessonIndex) => {
  const ru = russian[s.id];
  if (!ru || ru.length !== s.contrasts.length + 1) throw Error('missing Russian explanations: '+s.id);
  s.intro = ru[0];
  const cards = s.contrasts.map((c,i) => [c[0],c[1],ru[i+1],c[3],c[4]]);
  const first = cards[0];
  const answer = first[4];
  const others = [...new Set([...cards.slice(1).map(c=>c[4]), ...s.dialogue.map(d=>d[2]), 'Поезд уже отправился со станции.', 'Мы встретились в музее вчера.'].filter(x=>x!==answer))];
  if (new Set([answer,...others.slice(0,3)]).size !== 4) throw Error(`Ambiguous listening choices: ${s.id}`);
  const visual = CT(s.title, cards);
  const rules = cards.map(c => R(c[0] + ' · ' + c[1], c[2], [[c[3],c[4]]]));
  const v = s.vocab.map(x=>V(x[0],x[1],'',x[2]));
  const q = s.choices.map(x=>C(...x));
  const audio = L(first[3], 'Прослушай фразу и выбери её перевод.', [answer,...others.slice(0,3)], 0, 'В записи: «'+first[3]+'» — «'+answer+'».');
  const type = T(s.typing[0],s.typing[1],s.typing[2],[], 'Правильная форма: '+s.typing[2]+'.');
  const order = O(s.order[0],s.order[1], 'Порядок слов: '+s.order[1]+'.');
  const match = M('Соедини слова и значения',s.vocab.map(x=>[x[0],x[1]]),'Повтори лексику урока.');
  // This is an original teaching phrase, explicitly marked; the link is a music search, not an attribution of the phrase.
  const [artist, title] = tracks[lessonIndex % tracks.length];
  const media = {sceneTag:'🎧 Учебная фраза и музыка', song:{artist,title,lyric:first[3],ru:first[4],spotlight:'Это учебная фраза по теме урока, не цитата из песни. Ссылка — дополнительная музыка для самостоятельного прослушивания.',yt:artist+' '+title,illustrative:true,educational:true},meme:{emoji:'💬',top:s.dialogue[0][1],bottom:s.dialogue[1][1],ru:s.dialogue.map(d=>d[2]).join(' — '),dialogue:true}};
  const l = lesson({id:s.id,title:s.title,time:'20–25 мин',goal:s.title+'.',intro:s.intro,vocab:v,rules,visual,dialogue:s.dialogue.map(x=>D(...x)),mistakes:s.mistakes.map(x=>X(...x)),media,summary:s.intro,ex:[q[0],q[1],audio,q[2],type,q[3],order,match]});
  l.writing = s.writing;
  return [s.id,l];
}));
const plan = [
 ['b1m1','B1.1 · Repaso y narración','Повторение времён и подробный рассказ о прошлом.',['b1m1l1','b1m1l2']],
 ['b1m2','B1.1 · Presente de subjuntivo','Образование, желания, советы, сомнения и эмоции.',['b1m2l1','b1m2l2','b1u1l1']],
 ['b1m3','B1.1 · Pronombres y posición','Прямые и косвенные местоимения, se lo, позиция в разных конструкциях.',['b1m3l1','b1m3l2']],
 ['b1m4','B1.1 · Antes y después','Pluscuamperfecto, связки и подробное описание событий.',['b1m4l1','b1m4l2','b1u2l1']],
 ['b1m5','B1.1 · Condicional y ayuda','Вежливые просьбы, советы, предложения помощи и ответы.',['b1m5l1','b1m5l2']],
 ['b1m6','B1.2 · Por, para e indefinidos','Причины, цели и неопределённые слова.',['b1m6l1','b1m6l2']],
 ['b1m7','B1.2 · Relativos y conocer','Относительные предложения и вопросы о людях и знаниях.',['b1m7l1','b1m7l2','b1u2l2']],
 ['b1m8','B1.2 · Indicaciones y cuidado','Утвердительные формы императива, извинения и здоровье.',['b1m8l1','b1m8l2']],
 ['b1m9','B1.2 · Hipótesis y deseos','Введение в imperfecto de subjuntivo, гипотезы и трудные желания.',['b1m9l1','b1m9l2','b1u4l1','b1u1l2']],
 ['b1m10','B1.2 · Conversar y argumentar','Мнение, согласие, примеры и ведение диалога.',['b1m10l1','b1m10l2','b1u3l2','b1u3l1']],
 ['b1m11','B1.2 · Cultura y vida cotidiana','Праздники, музыка, гастрономия и межкультурное общение.',['b1m11l1','b1m11l2','b1m11l3','b1m11l4']]
];
const all={...old,...lessons}, used=new Set();
b1.units=plan.map(([id,title,goal,ids])=>({id,title,goal,lessons:ids.map(id=>{if(!all[id]||used.has(id)) throw Error('missing or duplicate '+id);used.add(id);return all[id]})}));
for (const id of Object.keys(all)) if (!used.has(id)) throw Error('unplaced '+id);
const meta=data.levels.find(x=>x.code==='B1');
meta.hours='120 академических часов (B1.1 + B1.2)';
meta.desc='Средний уровень: общение в повседневных ситуациях, связные рассказы о прошлом, планы, мнения и тексты на знакомые темы.';
meta.can=['Поддерживать разговор на знакомые темы и выражать свою точку зрения','Подробно рассказывать о событиях, желаниях и гипотетических планах','Писать несложные связные тексты и действовать в повседневных ситуациях'];
meta.syllabus={title:'Уровень B1 — средний уровень испанского языка',duration:'120 академических часов · B1.1 и B1.2 по 60 часов (модули 1–5 и 6–11)',intro:'Уверенное общение в поездках и повседневных ситуациях: разговор с носителями на знакомые темы, объяснение событий, желаний и планов, аргументация и простые связные тексты. 120 часов — ориентир для комплексного обучения, а не длительность экранных уроков: примерно 12 часов заданий в приложении, 28 часов повторения и грамматики, 25 часов аудирования, 30 часов разговорной практики и 25 часов письма. Внешняя практика и её оценивание в приложении не автоматизированы.',skills:['Подробно описывать события в прошлом','Выражать намерения, условия и цели','Предлагать и просить помощь, принимать её и отклонять','Выражать согласие и несогласие','Выражать трудные или невозможные желания','Узнавать, знает ли собеседник что-либо или кого-либо','Рассказывать о гипотетических планах','Извиняться за другого и реагировать на извинение','Интересоваться здоровьем другого человека','Вести беседу на знакомые темы','Приводить примеры','Заканчивать разговор','Показывать, что понимаешь собеседника'],grammar:['Повторение пройденного материала','Presente de subjuntivo','Прямое и косвенное дополнение','Расположение местоимений','Indefinido и imperfecto','Condicional simple','Предлоги por и para','Неопределённые местоимения и прилагательные','Pretérito pluscuamperfecto de indicativo','Oraciones de relativos','Утвердительный императив','Введение в imperfecto de subjuntivo'],culture:['Традиции и праздники Испании','Типичная испанская музыка и её региональное разнообразие','Гастрономия','Социальные и культурные различия между Испанией и Россией без обобщений']};
fs.writeFileSync(file,'window.RUTA_DATA = '+JSON.stringify(data)+';\n');
console.log('B1:', b1.units.length,'модулей,',used.size,'уроков,',b1.units.flatMap(u=>u.lessons).reduce((n,l)=>n+l.exercises.length,0),'заданий');
