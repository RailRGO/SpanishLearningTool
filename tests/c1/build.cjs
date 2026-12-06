'use strict';
// Rebuild C1 in the current dataset, preserving other levels and old lesson answer indices.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {V,C,T,O,M,L,R,D,X,CT,lesson}=require('../a2/lib.cjs');
const file=path.join(__dirname,'../../assets/course-data.js'), sb={window:{}};
vm.runInNewContext(fs.readFileSync(file,'utf8'),sb);
const data=sb.window.RUTA_DATA, c1=data.curriculum.find(x=>x.level==='C1');
const old=Object.fromEntries(c1.units.flatMap(u=>u.lessons).filter(l=>/^c1u/.test(l.id)).map(l=>[l.id,l]));
const tracks=[['Jorge Drexler','Todo se transforma'],['Silvio Rodríguez','Ojalá'],['Rozalén','Girasoles'],['Natalia Lafourcade','Hasta la raíz'],['Mercedes Sosa','Alfonsina y el mar'],['Vetusta Morla','Copenhague']];
const created=Object.fromEntries(require('./lessons.cjs').map((s,i)=>{
 const [id,title,intro,cards,vocab,dialogue,traps,choices,typing,order,writing]=s;
 if(s.length!==11||cards.length!==3||vocab.length!==4||choices.length!==4)throw Error('Incomplete '+id);
 const [tag,rule,es,ru]=cards[0];
 const wrong=[...new Set([...cards.slice(1).map(c=>c[3]),...dialogue.map(d=>d[2]),'Поезд уже отправился со станции.','Мы встретились в музее вчера.'].filter(x=>x!==ru))].slice(0,3);
 if(wrong.length!==3)throw Error('Incomplete listening: '+id);
 const exercises=[C(...choices[0]),C(...choices[1]),L(es,'Прослушай фразу и выбери её перевод.',[ru,...wrong],0,`В записи: «${es}» — «${ru}».`),C(...choices[2]),T(typing[0],typing[1],typing[2],[],`Правильный ответ: ${typing[2]}.`),C(...choices[3]),O(order[0],order[1],`Порядок слов: ${order[1]}.`),M('Соедини выражения и значения',vocab.map(v=>[v[0],v[1]]),'Повтори лексику урока.')];
 if (['c1m9l2','c1m9l3'].includes(id)) exercises.find(e=>e.type==='type').strictAccent=true;
 const [artist,song]=tracks[i%tracks.length];
 const media={sceneTag:'🎧 Фраза и музыка',song:{artist,title:song,lyric:es,ru,spotlight:'Учебная фраза по теме урока, не цитата из песни. Музыка предложена для самостоятельного прослушивания.',yt:artist+' '+song,illustrative:true,educational:true},meme:{emoji:'💬',top:dialogue[0][1],bottom:dialogue[1][1],ru:dialogue.map(d=>d[2]).join(' — '),dialogue:true}};
 const l=lesson({id,title,time:'20–25 мин',goal:title+'.',intro,vocab:vocab.map(([es,ru,ex])=>V(es,ru,'',ex)),rules:cards.map(([tag,rule,es,ru])=>R(tag,rule,[[es,ru]])),visual:CT(title,cards.map(([tag,rule,es,ru])=>[tag,es,rule,es,ru])),dialogue:dialogue.map(d=>D(...d)),mistakes:traps.map(t=>X(...t)),media,summary:intro,ex:exercises});
 l.writing=writing;return[id,l];
}));
const plan=[
 ['c1m1','C1 · Описание и трансформация','Ser/estar, внешность, описание объектов, изменение точки зрения.',['c1m1l1','c1m1l2','c1m1l3']],
 ['c1m2','C1 · Глаголы и конструкции','Императив с местоимениями, управление глаголов и безличное se.',['c1m2l1','c1m2l2','c1m2l3']],
 ['c1m3','C1 · Наклонение и уступка','Aunque, indicativo/subjuntivo и временные формы subjuntivo.',['c1m3l1','c1m3l2','c1m3l3']],
 ['c1m4','C1 · Гипотезы и сообщения','Условия, трудные желания, скепсис и косвенная речь.',['c1m4l1','c1m4l2','c1m4l3']],
 ['c1m5','C1 · Нюансы грамматики','Перифразы, сравнение и нейтральные местоимения.',['c1m5l1','c1m5l2','c1m5l3']],
 ['c1m6','C1 · Слова и местоимения','Leísmo, laísmo, loísmo, приставки, суффиксы и прилагательные.',['c1m6l1','c1m6l2','c1m6l3']],
 ['c1m7','C1 · Дискуссия','Связки, аргументы, контраргументы, согласие и неодобрение.',['c1m7l1','c1m7l2','c1m7l3','c1u1l2']],
 ['c1m8','C1 · Межличностное общение','Обязанности, советы, чувства, желания и разговорный регистр.',['c1m8l1','c1m8l2','c1m8l3','c1u1l1']],
 ['c1m9','C1 · Точность письма','Синонимы, антонимы, ударение и орфография.',['c1m9l1','c1m9l2','c1m9l3']],
 ['c1m10','C1 · Чтение и письмо','Аналитический и литературный текст, интерпретация и самостоятельное повествование.',['c1m10l1','c1m10l2','c1m10l3','c1u2l1']],
 ['c1m11','C1 · Варианты испанского и источники','Формы обращения, произношение, ритм и самостоятельное чтение.',['c1m11l1','c1m11l2','c1m11l3']]
];
const all={...old,...created},used=new Set();
c1.units=plan.map(([id,title,goal,ids])=>({id,title,goal,lessons:ids.map(id=>{if(!all[id]||used.has(id))throw Error('missing or duplicate '+id);used.add(id);return all[id]})}));
for(const id of Object.keys(all))if(!used.has(id))throw Error('unplaced '+id);
const meta=data.levels.find(x=>x.code==='C1');
meta.desc='Высокий уровень: точное общение в разных регистрах, аргументация, сложные тексты и структурированное письмо.';
meta.can=['Точно описывать и оценивать, обсуждать гипотезы и аргументированно вести дебаты','Понимать нюансы сложных текстов и создавать структурированные тексты','Распознавать варианты испанского и выбирать регистр по ситуации'];
meta.syllabus={title:'Уровень C1 — продвинутый уровень испанского языка',duration:'Программа C1 · сложная грамматика, речь, письмо и культура',intro:'Материалы помогают развивать гибкую речь, аргументацию, понимание сложных текстов и самостоятельное письмо. Достижение C1 требует длительной практики с реальными текстами, разными говорящими и обратной связью; прохождение уроков само по себе не подтверждает уровень. Задания на свободное письмо требуют самостоятельной проверки или обратной связи преподавателя.',skills:['Описывать и оценивать людей','Определять и описывать объекты','Выражать обязанности и запреты','Рекомендовать и советовать','Реагировать, объясняя чувства и эмоции','Реагировать на желания других людей','Проявлять скепсис','Выражать трудные или невозможные желания','Формулировать гипотезы о настоящем и прошлом','Приводить контраргументы','Сравнивать людей и объекты','Выражать согласие и несогласие','Выражать одобрение и неодобрение','Вести дебаты и аргументировать точку зрения','Делать заказы и запросы, давать советы в настоящем и прошлом','Передавать сообщения в настоящем и прошлом','Структурировать речь','Работать с литературой на испанском','Вести повествование, используя разные времена'],grammar:['Сложные случаи ser и estar','Трансформация глаголов и глагольных сочетаний','Утвердительный и отрицательный императив с местоимениями','Tener и llevar в описании внешности','Глаголы с предлогами','Aunque с indicativo и subjuntivo','Presente, imperfecto и pretérito perfecto de subjuntivo','Условные предложения и смешанные условия','Разговорные выражения','Pluscuamperfecto de subjuntivo','Безличное и пассивное se','Связки добавления, противопоставления, причины, следствия и порядка','Приставки и суффиксы','Indicativo и subjuntivo','Времена в косвенной речи','Прилагательные от существительных','Сравнительные конструкции','Нейтральные местоимения','Leísmo, laísmo, loísmo','Глагольные перифразы','Синонимы и антонимы','Ударение и орфография','Интерпретация и создание коротких литературных текстов'],culture:['Различать варианты испанского языка без стереотипов','Интонация, акцент и ритм речи в разных вариантах']};
fs.writeFileSync(file,'window.RUTA_DATA = '+JSON.stringify(data)+';\n');
console.log('C1:',c1.units.length,'modules,',used.size,'lessons,',c1.units.flatMap(u=>u.lessons).reduce((n,l)=>n+l.exercises.length,0),'exercises');
