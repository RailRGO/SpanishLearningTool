'use strict';
// Merge B2 idempotently into current data; all other levels and old exercise indices remain untouched.
const fs=require('fs'),path=require('path'),vm=require('vm');
const {V,C,T,O,M,L,R,D,X,CT,lesson}=require('../a2/lib.cjs');
const file=path.join(__dirname,'../../assets/course-data.js');
const sb={window:{}};vm.runInNewContext(fs.readFileSync(file,'utf8'),sb);
const data=sb.window.RUTA_DATA, b2=data.curriculum.find(x=>x.level==='B2');
const previous=Object.fromEntries(b2.units.flatMap(u=>u.lessons).filter(l=>/^b2u/.test(l.id)).map(l=>[l.id,l]));
// Correct two misleading assertions without altering old answer order or lesson IDs.
previous.b2u1l2.title='Pluscuamperfecto de subjuntivo: si hubiera…';
const bad=previous.b2u2l2.mistakes.find(m=>m.wrong.startsWith('Por una parte'));
if(bad) Object.assign(bad,{wrong:'Por una parte… por otra lado…',right:'Por una parte… por otra parte… / Por un lado… por otro lado…',why_ru:'Согласуй род существительного: otra parte, otro lado. Смешивать выражения por una parte и por otro lado допустимо.',ru:'✗ Por una parte… por otra lado… → ✓ Por una parte… por otra parte… Согласуй род: otra parte, otro lado.',en:'Match gender: otra parte, otro lado. Mixed expressions are also possible.'});
// Old unit had an ambiguous mixed-condition distractor; clarify the reference time without changing answers.
previous.b2u1l2.exercises[0].q='О несостоявшемся событии в прошлом: «Если бы я знал тогда, я бы пришёл тогда» — это…';
previous.b2u1l2.mistakes.forEach(m=>{if(m.wrong.startsWith('Si habría')) {m.why_ru='В стандартном нереальном условии о прошлом после si используем hubiera/hubiese + причастие.'; m.ru=`✗ ${m.wrong} → ✓ ${m.right} ${m.why_ru}`;} });
previous.b2u2l2.mistakes = previous.b2u2l2.mistakes.filter((m,i,a)=>a.findIndex(x=>x.wrong===m.wrong)===i);
const tracks=[['Rosalía','Malamente'],['Natalia Lafourcade','Hasta la raíz'],['Jorge Drexler','Todo se transforma'],['Carlos Vives','La bicicleta'],['Rozalén','Girasoles'],['Bomba Estéreo','To My Love']];
const created=Object.fromEntries(require('./lessons.cjs').map((spec,i)=>{
 const [id,title,intro,cards,vocab,dialogue,traps,choices,typing,order,writing]=spec;
 if(cards.length!==3||vocab.length!==4||choices.length!==4)throw Error('Incomplete '+id);
 const vs=CT(title,cards.map(([tag,rule,es,ru])=>[tag,es,rule,es,ru]));
 const rules=cards.map(([tag,rule,es,ru])=>R(tag,rule,[[es,ru]]));
 const [tag,rule,es,ru]=cards[0];
 const distractors=[...new Set([...cards.slice(1).map(c=>c[3]),...dialogue.map(d=>d[2]),'Поезд уже отправился со станции.','Мы встретились в музее вчера.'].filter(x=>x!==ru))].slice(0,3);
 if(distractors.length!==3) throw Error('listen options '+id);
 const audio=L(es,'Прослушай фразу и выбери её перевод.',[ru,...distractors],0,`В записи: «${es}» — «${ru}».`);
 const words=vocab.map(([es,ru,ex])=>V(es,ru,'',ex));
 const exercises=[C(...choices[0]),C(...choices[1]),audio,C(...choices[2]),T(typing[0],typing[1],typing[2],[],`Правильная форма: ${typing[2]}.`),C(...choices[3]),O(order[0],order[1],`Порядок слов: ${order[1]}.`),M('Соедини слова и значения',vocab.map(v=>[v[0],v[1]]),'Повтори лексику урока.')];
 const [artist,song]=tracks[i%tracks.length];
 const media={sceneTag:'🎧 Учебная фраза и музыка',song:{artist,title:song,lyric:es,ru,spotlight:'Учебная фраза по теме урока, не цитата из песни. Песня предложена для самостоятельного прослушивания.',yt:artist+' '+song,illustrative:true,educational:true},meme:{emoji:'💬',top:dialogue[0][1],bottom:dialogue[1][1],ru:dialogue.map(d=>d[2]).join(' — '),dialogue:true}};
 const l=lesson({id,title,time:'20–25 мин',goal:title+'.',intro,vocab:words,rules,visual:vs,dialogue:dialogue.map(d=>D(...d)),mistakes:traps.map(t=>X(...t)),media,summary:intro,ex:exercises});l.writing=writing;return[id,l];
}));
const plan=[
 ['b2m1','B2.1 · Repaso y estilo indirecto','Повторение времён, пересказ утверждений, вопросов и просьб.',['b2m1l1','b2u1l1','b2m1l2','b2m1l3']],
 ['b2m2','B2.1 · Mandatos y pronombres','Отрицательный императив и позиция местоимений.',['b2m2l1','b2m2l2']],
 ['b2m3','B2.1 · Subjuntivo y conectores','Различие indicativo/subjuntivo, причина, цель и уступка.',['b2m3l1','b2m3l2']],
 ['b2m4','B2.2 · Tiempos del subjuntivo','Imperfecto, perfecto и pluscuamperfecto de subjuntivo.',['b2m4l1','b2m4l2','b2m4l3','b2u1l2']],
 ['b2m5','B2.2 · Hipótesis y condicional','Condicional compuesto и предположения о настоящем и прошлом.',['b2m5l1','b2m5l2','b2m5l3']],
 ['b2m6','B2.2 · Argumentar y valorar','Аргументы, возможность и эмоциональная оценка.',['b2u2l1','b2u2l2','b2m6l1','b2m6l2','b2m6l3']],
 ['b2m7','B2.3 · Relaciones y recomendaciones','Благодарность, поддержка, поручения, прощание и тактичный отказ от темы.',['b2m7l1','b2m7l2','b2m7l3']],
 ['b2m8','B2.3 · Registro formal','Встречи, уточнение, выводы и официальное письмо.',['b2u3l1','b2m8l1','b2m8l2','b2m8l3']],
 ['b2m9','B2.3 · Cultura y lectura','Суеверия, музыка, путешествия и понимание аргументированных текстов.',['b2m9l1','b2m9l2','b2m9l3','b2m9l4','b2m9l5']]
];
const all={...previous,...created},used=new Set();b2.units=plan.map(([id,title,goal,ids])=>({id,title,goal,lessons:ids.map(id=>{if(!all[id]||used.has(id))throw Error('missing or duplicate '+id);used.add(id);return all[id]})}));
for(const id of Object.keys(all))if(!used.has(id))throw Error('unplaced '+id);
const meta=data.levels.find(l=>l.code==='B2');
meta.hours='180 академических часов (B2.1 + B2.2 + B2.3)';
meta.desc='Продвинутый уровень: аргументированное общение, формальные ситуации и понимание главной мысли сложных текстов.';
meta.can=['Участвовать в обсуждениях, аргументировать позицию и корректно передавать чужие слова','Понимать основную мысль сложных текстов, писать официальные письма','Обсуждать чувства, рекомендации, гипотезы и культурные различия'];
meta.syllabus={title:'Уровень B2 — продвинутый уровень испанского языка',duration:'180 академических часов · B2.1, B2.2 и B2.3 по 60 часов (модули 1–3, 4–6 и 7–9)',intro:'B2 развивает свободное общение на знакомые и абстрактные темы, понимание главных идей сложных текстов и участие в формальных обсуждениях. 180 академических часов — ориентир для комплексной программы, а не длительность экранных уроков. Примерно: 15 часов в приложении, 40 часов грамматики и повторения, 40 часов чтения и аудирования, 45 часов разговора, 40 часов письма и обратной связи. Внешние занятия и оценивание свободного письма не автоматизированы.',skills:['Передавать сказанное другими людьми','Выражать причину, цель и уступку','Выражать согласие и несогласие, приводить аргументы за и против','Защищать и аргументировать свою позицию','Выражать суждения и оценку','Выражать возможность и невозможность','Выражать удивление, радость, сожаление и разочарование','Выражать страх и беспокойство','Благодарить и отвечать на благодарность','Давать задания другим людям','Привлекать внимание','Желать хорошего и прощаться','Участвовать в формальных встречах','Писать официальные письма','Тактично корректировать сказанное','Делать выводы из сказанного','Выражать незаинтересованность и скуку','Поддерживать и успокаивать','Рекомендовать и давать советы'],grammar:['Повторение материала','Estilo indirecto pasado: утверждения, вопросы, просьбы','Imperativo negativo','Употребление и позиция местоимений','Presente de subjuntivo','Subjuntivo и indicativo','Pretérito imperfecto de subjuntivo','Pretérito perfecto de subjuntivo','Pretérito pluscuamperfecto de subjuntivo','Condicional compuesto','Futuro, futuro perfecto и condicional для гипотез'],culture:['Суеверия и приметы разных стран испаноязычного мира','Музыка Испании и Латинской Америки','Туристические места Испании и Латинской Америки']};
fs.writeFileSync(file,'window.RUTA_DATA = '+JSON.stringify(data)+';\n');
console.log('B2:',b2.units.length,'modules,',used.size,'lessons,',b2.units.flatMap(u=>u.lessons).reduce((s,l)=>s+l.exercises.length,0),'exercises');
