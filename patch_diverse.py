#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import pathlib
p = pathlib.Path('/home/user/app.js')
s = p.read_text(encoding='utf-8')

def rep(old, new, must=True):
    global s
    if old not in s:
        if must:
            raise SystemExit(f"NOT FOUND: {old[:120]}")
        return
    s = s.replace(old, new, 1)

# --- 1. helpers after langToggleHTML ---
anchor = "const langToggleHTML = () =>"
assert anchor in s
helpers = """const exType = e => e.type || 'choice';
  const normText = v => String(v ?? '').toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/[¿¡?!,.;:«»"']/g, ' ').replace(/\\s+/g, ' ').trim();
  function isCorrect(e, ans) {
    if (ans === null || ans === undefined) return false;
    const t = exType(e);
    if (t === 'type') { const acc = (e.accept || [e.answer]).map(normText); return acc.includes(normText(ans)); }
    if (t === 'order') return Array.isArray(ans) && ans.length === e.words.length && ans.every((v, i) => v === i);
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
  function answerText(e, ans) {
    if (ans === null || ans === undefined) return '—';
    const t = exType(e);
    if (t === 'type') return String(ans);
    if (t === 'order') return Array.isArray(ans) ? ans.map(i => e.words[i]).join(' ') : '—';
    if (t === 'match') return Array.isArray(ans) ? ans.map((ri, li) => `${e.pairs[li].left} → ${e.pairs[ri] ? e.pairs[ri].right : '?'}`).join('; ') : '—';
    return e.opts[ans] || '—';
  }
  const speakBtn = (text, label) => `<button type="button" class="speak-btn" data-action="speak" data-text="${esc(text)}" aria-label="${esc(label || ('Послушать: ' + text))}">${icon('volume', 14)}<span>Слушать</span></button>`;
  const TYPE_LABEL = {choice: 'Выбери вариант', listen: 'Аудирование', type: 'Напиши сам', order: 'Собери предложение', match: 'Сопоставь пары'};
  """
s = s.replace(anchor, helpers + anchor, 1)

# --- 2. normalize answers/orders per type ---
old_norm = "        const answers=es.map((e,i)=>Number.isInteger(old.answers?.[i])&&old.answers[i]>=0&&old.answers[i]<e.opts.length?old.answers[i]:null);\n        s.progress[id]={stage:['theory','words','practice','result'].includes(old.stage)?old.stage:'theory',answers,orders:es.map((e,i)=>validOrder(old.orders?.[i],e.opts.length)?old.orders[i]:shuffle(e.opts.map((_,j)=>j))),question:Math.floor(num(old.question,0,es.length-1)),attempt:Math.floor(num(old.attempt,0,10000)),finalized:!!old.finalized&&answers.every(a=>a!==null),xpEarned:Math.floor(num(old.xpEarned,0,es.length*5+20)),reward:old.reward===20?20:0,wasCompleted:!!old.wasCompleted};"
assert old_norm in s, "normalize not found"
new_norm = """        const answers=es.map((e,i)=>{const a=old.answers?.[i];const t=e.type||'choice';if(t==='type')return typeof a==='string'&&a.length<200?a:null;if(t==='order')return Array.isArray(a)&&a.length===e.words.length&&new Set(a).size===a.length&&a.every(x=>Number.isInteger(x)&&x>=0&&x<e.words.length)?a:null;if(t==='match')return Array.isArray(a)&&a.length===e.pairs.length&&new Set(a).size===a.length&&a.every(x=>Number.isInteger(x)&&x>=0&&x<e.pairs.length)?a:null;return Number.isInteger(a)&&a>=0&&a<e.opts.length?a:null;});
        s.progress[id]={stage:['theory','words','practice','result'].includes(old.stage)?old.stage:'theory',answers,orders:es.map((e,i)=>{const t=e.type||'choice';if(t==='type')return [];if(t==='order')return validOrder(old.orders?.[i],e.words.length)?old.orders[i]:shuffle(e.words.map((_,j)=>j));if(t==='match')return validOrder(old.orders?.[i],e.pairs.length)?old.orders[i]:shuffle(e.pairs.map((_,j)=>j));return validOrder(old.orders?.[i],e.opts.length)?old.orders[i]:shuffle(e.opts.map((_,j)=>j));}),question:Math.floor(num(old.question,0,es.length-1)),attempt:Math.floor(num(old.attempt,0,10000)),finalized:!!old.finalized&&answers.every(a=>a!==null),xpEarned:Math.floor(num(old.xpEarned,0,es.length*5+20)),reward:old.reward===20?20:0,wasCompleted:!!old.wasCompleted};"""
s = s.replace(old_norm, new_norm, 1)

# normalize finalized check uses e.a - fix to isCorrect (defined later? normalize runs at load before helpers? helpers defined before load? Check order: helpers inserted at niceDate which is before state load, normalize defined after. isCorrect is function declaration hoisted? It's function declaration inside IIFE, hoisted. OK.)
old_fin = "if(s.progress[id].finalized&&!s.completed.includes(id)&&answers.reduce((n,a,i)=>n+(a===es[i].a?1:0),0)>=Math.ceil(es.length*.6))s.progress[id].finalized=false;"
assert old_fin in s
s = s.replace(old_fin, "if(s.progress[id].finalized&&!s.completed.includes(id)&&answers.reduce((n,a,i)=>n+(isCorrect(es[i],a)?1:0),0)>=Math.ceil(es.length*.6))s.progress[id].finalized=false;", 1)

# --- 3. newAttempt orders per type ---
old_na = "return {stage,answers:f.lesson.exercises.map(()=>null),orders:f.lesson.exercises.map(e=>shuffle(e.opts.map((_,i)=>i))),question:0,attempt:(previous?.attempt||0)+1,finalized:false,xpEarned:0,reward:0,wasCompleted:isDone(f.lesson.id)};"
assert old_na in s
s = s.replace(old_na, "return {stage,answers:f.lesson.exercises.map(()=>null),orders:f.lesson.exercises.map(e=>{const t=e.type||'choice';if(t==='type')return [];if(t==='order')return shuffle(e.words.map((_,i)=>i));if(t==='match')return shuffle(e.pairs.map((_,i)=>i));return shuffle(e.opts.map((_,i)=>i));}),question:0,attempt:(previous?.attempt||0)+1,finalized:false,xpEarned:0,reward:0,wasCompleted:isDone(f.lesson.id)};", 1)

# --- 4. finalizeLesson score ---
old_fs = "const score=s.answers.reduce((n,a,i)=>n+(a===f.lesson.exercises[i].a?1:0),0),passed=score>=Math.ceil(f.lesson.exercises.length*.6);"
assert old_fs in s
s = s.replace(old_fs, "const score=s.answers.reduce((n,a,i)=>n+(isCorrect(f.lesson.exercises[i],a)?1:0),0),passed=score>=Math.ceil(f.lesson.exercises.length*.6);", 1)

# --- 5. answerLesson validation ---
old_al = """    const e=f.lesson.exercises[qi];if(!Number.isInteger(answer)||answer<0||answer>=e.opts.length)return;
    s.answers[qi]=answer;touchActivity('answers');
    if(answer===e.a&&!state.answerRewards.includes(`${id}:${qi}`)){state.answerRewards.push(`${id}:${qi}`);state.xp+=5;s.xpEarned+=5;}"""
assert old_al in s, "answerLesson not found"
new_al = """    const e=f.lesson.exercises[qi];const t=e.type||'choice';
    if(t==='type'){if(typeof answer!=='string'||!answer.trim())return;}
    else if(t==='order'){if(!Array.isArray(answer)||answer.length!==e.words.length||new Set(answer).size!==answer.length||!answer.every(x=>Number.isInteger(x)&&x>=0&&x<e.words.length))return;}
    else if(t==='match'){if(!Array.isArray(answer)||answer.length!==e.pairs.length||new Set(answer).size!==answer.length||!answer.every(x=>Number.isInteger(x)&&x>=0&&x<e.pairs.length))return;}
    else if(!Number.isInteger(answer)||answer<0||answer>=e.opts.length)return;
    s.answers[qi]=answer;touchActivity('answers');
    if(isCorrect(e,answer)&&!state.answerRewards.includes(`${id}:${qi}`)){state.answerRewards.push(`${id}:${qi}`);state.xp+=5;s.xpEarned+=5;}"""
s = s.replace(old_al, new_al, 1)

# --- 6. theoryHTML: add vocab preview with speak ---
old_th = "return `<article class=\"lesson-paper\"><div class=\"lesson-objective\">${icon('target',20)}<div><strong>ПОСЛЕ ЭТОГО УРОКА ТЫ СМОЖЕШЬ</strong><p>${esc(l.goal)}</p></div></div><div class=\"intro\">${introHTML}</div>${dialogueHTML}"
assert old_th in s
new_th = "const vocabPreview=`<section class=\"vocab-preview\"><h3>${icon('headphones',16)} Новые слова урока — слушай и повторяй</h3><div class=\"vocab-preview-grid\">${(l.vocab||[]).map(v=>`<div class=\"vocab-preview-item\"><div><strong lang=\"es\">${esc(v.es)}</strong><span>${tr(v.ru||v.en,v.en)}</span></div>${speakBtn(v.es)}</div>`).join('')}</div></section>`;return `<article class=\"lesson-paper\"><div class=\"lesson-objective\">${icon('target',20)}<div><strong>ПОСЛЕ ЭТОГО УРОКА ТЫ СМОЖЕШЬ</strong><p>${esc(l.goal)}</p></div></div><div class=\"intro\">${introHTML}</div>${vocabPreview}${dialogueHTML}"
s = s.replace(old_th, new_th, 1)

# --- 7. wordCard: speak for example sentence too ---
old_wc2 = "<p class=\"word-ex\" lang=\"es\">${esc(w.ex||'')}</p>"
assert old_wc2 in s
s = s.replace(old_wc2, "<p class=\"word-ex\" lang=\"es\">${esc(w.ex||'')}</p>${w.ex?`<div class=\"word-ex-row\">${speakBtn(w.ex,'Послушать пример')}</div>`:''}", 1)

# --- 8. questionHTML replacement ---
old_qh_start = "  function questionHTML(ex,order,answer,actionAttrs,number,total,score,source=''){"
assert old_qh_start in s
# find end: next function lessonQuestionHTML
idx_start = s.index(old_qh_start)
idx_end = s.index("  function lessonQuestionHTML", idx_start)
old_block = s[idx_start:idx_end]
new_block = '''  function questionHTML(ex,order,answer,actionAttrs,number,total,score,source=''){
    const t=exType(ex),answered=answer!==null&&answer!==undefined,correct=answered&&isCorrect(ex,answer);
    const qKey=(actionAttrs||'')+'|'+number;
    if(ui._qKey!==qKey){ui._qKey=qKey;ui.orderDraft=[];ui.matchDraft=ex.pairs?ex.pairs.map(()=>null):[];ui.matchSel=null;ui.typeDraft='';}
    const head=`<div class="question-meta"><span>ЗАДАНИЕ ${number} ИЗ ${total} · ${TYPE_LABEL[t]||'Задание'}${source?' · '+esc(source):''}</span><strong>${score} ${plural(score,'верный ответ','верных ответа','верных ответов')}</strong></div>${progressBar((number-1+(answered?1:0))/total*100)}<h2>${esc(ex.q)}</h2>`;
    const feedback=answered?`<div class="answer-feedback ${correct?'':'is-wrong'}" role="status"><strong>${icon(correct?'checkCircle':'info',17)}${correct?'Всё верно. ¡Muy bien!':'Не страшно. Разберёмся.'}</strong><p>${tr(ex.why_ru||ex.why,ex.why)}</p><p class="feedback-correct">Правильно: <b lang="es">${esc(correctText(ex))}</b> ${speakBtn(correctText(ex),'Послушать правильный ответ')}</p></div>`:'';
    let body='';
    if(t==='type'){
      const val=answered?String(answer):(ui.typeDraft||'');
      body=`<div class="type-task"><label class="type-label" for="type-input">Напиши по-испански <span class="type-hint">${esc(ex.hint||'')}</span></label><div class="type-row"><input id="type-input" class="type-input ${answered?(correct?'correct':'wrong'):''}" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="Например: hablo español" value="${esc(val)}" ${answered?'disabled':''} data-type-input><button class="btn btn-primary" data-action="type-submit" ${actionAttrs} ${answered?'disabled':''}>Проверить</button></div>${answered?'':`<p class="question-note">${icon('info',12)}Без учёта регистра и знаков препинания. Нажми Enter или «Проверить».</p>`}</div>`;
    } else if(t==='order'){
      const draft=answered?answer:(ui.orderDraft||[]);
      const used=new Set(draft);
      const bank=(order||[]).filter(i=>!used.has(i));
      body=`<div class="order-task"><div class="order-sentence ${answered?(correct?'correct':'wrong'):''}" aria-label="Твоё предложение">${draft.length?draft.map((wi,pos)=>`<button type="button" class="order-word" data-action="order-remove" data-pos="${pos}" ${answered?'disabled':''} lang="es">${esc(ex.words[wi])}</button>`).join(''):`<span class="order-placeholder">Нажимай на слова ниже, чтобы собрать предложение…</span>`}</div><div class="order-bank">${bank.map(wi=>`<button type="button" class="order-bank-word" data-action="order-pick" data-word="${wi}" ${answered?'disabled':''} lang="es">${esc(ex.words[wi])}</button>`).join('')}</div><div class="order-actions">${answered?'':`<button class="btn btn-secondary" data-action="order-clear">Сбросить</button><button class="btn btn-primary" data-action="order-check" ${actionAttrs} ${draft.length!==ex.words.length?'disabled':''}>Проверить предложение</button>`}<span class="order-count">${draft.length} / ${ex.words.length} слов</span></div><p class="question-note">${icon('info',12)}Нажми на слово в предложении, чтобы убрать его обратно.</p></div>`;
    } else if(t==='match'){
      const draft=answered?answer:(ui.matchDraft||[]);
      const sel=ui.matchSel;
      const rightDone=new Set(draft.filter(x=>x!==null&&x!==undefined));
      body=`<div class="match-task"><div class="match-cols"><div class="match-col">${ex.pairs.map((pr,li)=>{const matched=draft[li]!==null&&draft[li]!==undefined;return `<button type="button" class="match-left ${sel===li?'selected':''} ${matched?'matched':''}" data-action="match-left" data-left="${li}" ${answered?'disabled':''}><span class="match-left-es" lang="es">${esc(pr.left)}</span>${speakBtn(pr.left,'Послушать')}</button>`;}).join('')}</div><div class="match-col">${(order||[]).map(ri=>{const done=rightDone.has(ri);const isSel=sel!==null&&draft[sel]===ri;return `<button type="button" class="match-right ${done?'matched':''} ${isSel?'selected':''}" data-action="match-right" data-right="${ri}" ${answered?'disabled':''}><span>${esc(ex.pairs[ri].right)}</span></button>`;}).join('')}</div></div><div class="order-actions">${answered?'':`<button class="btn btn-secondary" data-action="match-clear">Сбросить</button><button class="btn btn-primary" data-action="match-check" ${actionAttrs} ${draft.some(x=>x===null||x===undefined)?'disabled':''}>Проверить пары</button>`}<span class="order-count">${draft.filter(x=>x!==null&&x!==undefined).length} / ${ex.pairs.length} пар</span></div><p class="question-note">${icon('info',12)}Сначала нажми на испанское слово слева, затем на перевод справа.</p></div>`;
    } else {
      const isListen=t==='listen';
      const listenBlock=isListen?`<div class="listen-block"><button type="button" class="listen-btn" data-action="speak" data-text="${esc(ex.audio||ex.q)}">${icon('headphones',22)}<span>Послушать</span></button><p class="listen-hint">Нажми и слушай, затем выбери перевод. Можно слушать несколько раз.</p></div>`:'';
      body=`${listenBlock}<div class="answer-options">${order.map((original,i)=>`<div class="answer-option-row"><button class="answer-option ${answered?(original===ex.a?'correct':original===answer?'wrong':''):''}" ${actionAttrs} data-answer="${original}" ${answered?'disabled':''}><span class="answer-letter">${String.fromCharCode(65+i)}</span><span>${esc(ex.opts[original])}</span>${answered&&original===ex.a?icon('check',17):answered&&original===answer?icon('x',17):''}</button><button type="button" class="opt-speak" data-action="speak" data-text="${esc(ex.opts[original])}" aria-label="Послушать вариант: ${esc(ex.opts[original])}">${icon('volume',14)}</button></div>`).join('')}</div>`;
    }
    const note=answered?'':`<p class="question-note">${icon('info',12)}${t==='type'?'':t==='order'?'':t==='match'?'':'Выбери один ответ. После ответа появится объяснение.'}</p>`;
    return `<div class="practice-question">${head}${body}${note}${feedback}</div>`;
  }
'''
s = s[:idx_start] + new_block + s[idx_end:]

# --- 9. lessonQuestionHTML score ---
old_lq = "function lessonQuestionHTML(f){const s=state.progress[f.lesson.id],i=s.question,es=f.lesson.exercises,score=s.answers.reduce((n,a,j)=>n+(a===es[j].a?1:0),0);"
assert old_lq in s
s = s.replace(old_lq, "function lessonQuestionHTML(f){const s=state.progress[f.lesson.id],i=s.question,es=f.lesson.exercises,score=s.answers.reduce((n,a,j)=>n+(isCorrect(es[j],a)?1:0),0);", 1)

# --- 10. lessonResultHTML score + review ---
old_lr = "function lessonResultHTML(f){\n    const s=state.progress[f.lesson.id],es=f.lesson.exercises,score=s.answers.reduce((n,a,i)=>n+(a===es[i].a?1:0),0),"
assert old_lr in s
s = s.replace(old_lr, "function lessonResultHTML(f){\n    const s=state.progress[f.lesson.id],es=f.lesson.exercises,score=s.answers.reduce((n,a,i)=>n+(isCorrect(es[i],a)?1:0),0),", 1)
old_rev = """<details class="answer-review" ${passed?'':'open'}><summary>Разобрать ответы · ${score} из ${es.length} верно</summary>${es.map((e,i)=>`<div class="answer-review-item"><h4>${icon(s.answers[i]===e.a?'checkCircle':'info',13)} ${i+1}. ${esc(e.q)}</h4><p>Твой ответ: ${esc(e.opts[s.answers[i]]||'—')}</p>${s.answers[i]!==e.a?`<p class="review-answer">Правильно: ${esc(e.opts[e.a])}</p>`:''}<p>${tr(e.why_ru||e.why,e.why)}</p></div>`).join('')}</details>"""
assert old_rev in s, "review not found"
new_rev = """<details class="answer-review" ${passed?'':'open'}><summary>Разобрать ответы · ${score} из ${es.length} верно</summary>${es.map((e,i)=>`<div class="answer-review-item"><h4>${icon(isCorrect(e,s.answers[i])?'checkCircle':'info',13)} ${i+1}. ${esc(e.q)} <span class="ex-type-tag">${TYPE_LABEL[exType(e)]||''}</span></h4><p>Твой ответ: ${esc(answerText(e,s.answers[i]))}</p>${!isCorrect(e,s.answers[i])?`<p class="review-answer">Правильно: ${esc(correctText(e))}</p>`:''}<p>${tr(e.why_ru||e.why,e.why)}</p><div class="review-speak">${speakBtn(correctText(e),'Послушать правильный ответ')}</div></div>`).join('')}</details>"""
s = s.replace(old_rev, new_rev, 1)

# --- 11. quizPool filter choice/listen only ---
old_qp = "function quizPool(){const complete=flat.filter(f=>isDone(f.lesson.id));const source=complete.length?complete:[flat[Math.min(nextIndex(),flat.length-1)]];return source.flatMap(f=>f.lesson.exercises.map((e,i)=>({lid:f.lesson.id,ei:i,order:shuffle(e.opts.map((_,j)=>j))})));}"
assert old_qp in s
s = s.replace(old_qp, "function quizPool(){const complete=flat.filter(f=>isDone(f.lesson.id));const source=complete.length?complete:[flat[Math.min(nextIndex(),flat.length-1)]];return source.flatMap(f=>f.lesson.exercises.map((e,i)=>({lid:f.lesson.id,ei:i,order:shuffle(e.opts.map((_,j)=>j))})).filter(it=>['choice','listen'].includes(f.lesson.exercises[it.ei].type||'choice')));}", 1)

# --- 12. click handler new actions: insert before case 'speak' ---
old_speak_case = "      case 'speak':speak(b.dataset.text||'',b);break;"
assert old_speak_case in s
new_cases = """      case 'order-pick':{const wi=Number(b.dataset.word);if(!ui.orderDraft.includes(wi)){ui.orderDraft.push(wi);render({preserveScroll:true});}break;}
      case 'order-remove':{const pos=Number(b.dataset.pos);ui.orderDraft.splice(pos,1);render({preserveScroll:true});break;}
      case 'order-clear':ui.orderDraft=[];render({preserveScroll:true});break;
      case 'order-check':{const id=b.dataset.id||ui.route.id;const qi=Number(b.dataset.q);if(ui.orderDraft.length){const draft=[...ui.orderDraft];ui.orderDraft=[];answerLesson(id,qi,draft);}break;}
      case 'match-left':{const li=Number(b.dataset.left);ui.matchSel=li;render({preserveScroll:true});break;}
      case 'match-right':{const ri=Number(b.dataset.right);if(ui.matchSel===null||ui.matchSel===undefined){toast('Сначала выбери испанское слово слева.');break;}ui.matchDraft[ui.matchSel]=ri;const nextEmpty=ui.matchDraft.findIndex(x=>x===null||x===undefined);ui.matchSel=nextEmpty===-1?null:nextEmpty;render({preserveScroll:true});break;}
      case 'match-clear':{const ex=byId[ui.route.id]?.lesson.exercises[state.progress[ui.route.id]?.question];ui.matchDraft=ex?ex.pairs.map(()=>null):[];ui.matchSel=null;render({preserveScroll:true});break;}
      case 'match-check':{const id=b.dataset.id||ui.route.id;const qi=Number(b.dataset.q);if(ui.matchDraft.every(x=>x!==null&&x!==undefined)){const draft=[...ui.matchDraft];ui.matchDraft=[];ui.matchSel=null;answerLesson(id,qi,draft);}break;}
      case 'type-submit':{const id=b.dataset.id||ui.route.id;const qi=Number(b.dataset.q);const inp=document.querySelector('[data-type-input]');const val=inp?inp.value:'';ui.typeDraft=val;if(val.trim())answerLesson(id,qi,val.trim());else toast('Напиши ответ по-испански.');break;}
      case 'speak':speak(b.dataset.text||'',b);break;"""
s = s.replace(old_speak_case, new_cases, 1)

# --- 13. Enter key for type input ---
old_key = "document.addEventListener('keydown',event=>{lastInteraction=Date.now();if(event.key==='Escape')closeMenu();});"
assert old_key in s
s = s.replace(old_key, "document.addEventListener('keydown',event=>{lastInteraction=Date.now();if(event.key==='Escape')closeMenu();if(event.key==='Enter'&&event.target.matches&&event.target.matches('[data-type-input]')){event.preventDefault();document.querySelector('[data-action=\"type-submit\"]')?.click();}});", 1)

# --- 14. practice player review why (conj/quiz) - ensure speak in feedback already via questionHTML; review part uses e.why - patch to tr + speak ---
old_ppr = """<p>${tr(e.why_ru||e.why,e.why)}</p></div>`;}).join('')}</details></div>`;return;"""
# This appears in practice player; replace first occurrence after renderPracticePlayer? There are two similar. Replace all remaining lang=en why in practice review:
s = s.replace('<p lang="en">${esc(e.why)}</p>', '<p>${tr(e.why_ru||e.why,e.why)}</p>')

p.write_text(s, encoding='utf-8')
print("patched diverse OK")
