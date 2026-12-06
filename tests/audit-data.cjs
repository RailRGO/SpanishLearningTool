'use strict';
// Full curriculum data audit: node tests/audit-data.cjs
const fs = require('fs'), path = require('path'), vm = require('vm');
const sb = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'assets/course-data.js'), 'utf8'), sb);
const D = sb.window.RUTA_DATA;
const issues = [];
const bad = (id, msg) => issues.push(`${id}: ${msg}`);
const norm = v => String(v ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[¿¡?!,.;:«»"']/g, ' ').replace(/\s+/g, ' ').trim();
const low = v => String(v ?? '').toLowerCase().replace(/\s+/g, ' ').trim();
const str = v => typeof v === 'string' && v.trim().length > 0;
const ids = new Set();
const stats = {};
const toneOK = new Set(['indigo', 'sky', 'emerald', 'violet', 'amber', 'rose']);

for (const lev of D.curriculum) {
  const meta = D.levels.find(l => l.code === lev.level);
  if (!meta) bad(lev.level, 'no level meta');
  stats[lev.level] = { units: lev.units.length, lessons: 0, exercises: 0 };
  for (const u of lev.units) {
    if (!str(u.id) || !str(u.title) || !str(u.goal)) bad(u.id, 'unit fields');
    if (!u.lessons.length) bad(u.id, 'empty unit');
    for (const l of u.lessons) {
      const id = l.id;
      stats[lev.level].lessons++;
      stats[lev.level].exercises += l.exercises.length;
      if (ids.has(id)) bad(id, 'duplicate id'); ids.add(id);
      for (const k of ['title', 'time', 'goal', 'summary_ru']) if (!str(l[k])) bad(id, `missing ${k}`);
      if (!str(l.intro_ru) && !str(l.intro)) bad(id, 'missing intro');
      if (!Array.isArray(l.vocab) || l.vocab.length < 3) bad(id, 'vocab < 3');
      (l.vocab || []).forEach((v, i) => { if (!str(v.es) || !(str(v.ru) || str(v.en))) bad(id, `vocab[${i}] incomplete`); });
      if (!Array.isArray(l.rules) || !l.rules.length) bad(id, 'no rules');
      (l.rules || []).forEach((r, i) => { if (!str(r.h) || !(str(r.ru) || str(r.en))) bad(id, `rule[${i}] incomplete`); (r.ex || []).forEach((e, j) => { if (!str(e.es) || !(str(e.ru) || str(e.en))) bad(id, `rule[${i}].ex[${j}] incomplete`); }); });
      if (!Array.isArray(l.dialogue) || l.dialogue.length < 2) bad(id, 'dialogue < 2');
      (l.dialogue || []).forEach((d, i) => { if (!str(d.speaker) || !str(d.es) || !str(d.ru)) bad(id, `dialogue[${i}] incomplete`); });
      if (!Array.isArray(l.mistakes) || l.mistakes.length < 2) bad(id, 'mistakes < 2');
      (l.mistakes || []).forEach((m, i) => { if (!str(m.wrong) || !str(m.right) || !str(m.why_ru) || m.wrong === m.right) bad(id, `mistake[${i}] invalid`); });
      if (!Array.isArray(l.speaking) || l.speaking.length < 2) bad(id, 'speaking < 2');
      (l.speaking || []).forEach((s, i) => { if (!str(s.es) || !str(s.ru)) bad(id, `speaking[${i}] incomplete`); });
      const v = l.visual;
      if (!v) bad(id, 'no visual');
      else if (v.kind === 'switcher') { if (!v.tabs?.length) bad(id, 'switcher without tabs'); v.tabs?.forEach((t, i) => { if (!str(t.label) || !str(t.es) || !str(t.ru) || !t.parts?.length) bad(id, `tab[${i}] incomplete`); t.parts?.forEach(p => { if (!str(p.text) || !str(p.tag)) bad(id, `tab[${i}] part incomplete`); if (p.tone && !toneOK.has(p.tone)) bad(id, `tab[${i}] unknown tone ${p.tone}`); }); }); }
      else if (v.kind === 'contrast') { if (!v.cards?.length) bad(id, 'contrast without cards'); v.cards?.forEach((c, i) => { for (const k of ['badge', 'title', 'rule', 'es', 'ru']) if (!str(c[k])) bad(id, `card[${i}] missing ${k}`); }); }
      else bad(id, `unknown visual kind ${v.kind}`);
      const m = l.media;
      if (!m?.song || !m?.meme) bad(id, 'media incomplete');
      else { for (const k of ['artist', 'title', 'lyric', 'ru', 'spotlight', 'yt']) if (!str(m.song[k])) bad(id, `song.${k}`); for (const k of ['emoji', 'top', 'bottom', 'ru']) if (!str(m.meme[k])) bad(id, `meme.${k}`); }
      if (!Array.isArray(l.exercises) || l.exercises.length < 3) bad(id, 'exercises < 3');
      const qs = new Set();
      const counts = { choice: 0, listen: 0, type: 0, order: 0, match: 0 };
      (l.exercises || []).forEach((e, i) => {
        const t = e.type || 'choice', tag = `${id} ex${i + 1}`;
        counts[t] = (counts[t] || 0) + 1;
        if (!str(e.q)) bad(tag, 'no question');
        if (qs.has(e.q)) bad(tag, 'duplicate question'); qs.add(e.q);
        if (!str(e.why_ru) && !str(e.why)) bad(tag, 'no explanation');
        if (t === 'choice' || t === 'listen') {
          if (!Array.isArray(e.opts) || e.opts.length < 2) bad(tag, 'opts < 2');
          else {
            if (new Set(e.opts.map(low)).size !== e.opts.length) bad(tag, 'duplicate options');
            if (!Number.isInteger(e.a) || e.a < 0 || e.a >= e.opts.length) bad(tag, 'answer index out of range');
            e.opts.forEach((o, j) => { if (!str(o)) bad(tag, `empty option ${j}`); });
          }
          if (t === 'listen' && !str(e.audio)) bad(tag, 'listen without audio');
        } else if (t === 'type') {
          if (!str(e.answer)) bad(tag, 'type without answer');
          const acc = (e.accept || [e.answer]).map(norm);
          if (!acc.includes(norm(e.answer))) bad(tag, 'answer not in accept');
        } else if (t === 'order') {
          if (!Array.isArray(e.words) || e.words.length < 3) bad(tag, 'order words < 3');
          else if (new Set(e.words).size < 2) bad(tag, 'order words identical');
        } else if (t === 'match') {
          if (!Array.isArray(e.pairs) || e.pairs.length < 3) bad(tag, 'match pairs < 3');
          else {
            if (new Set(e.pairs.map(p => low(p.left))).size !== e.pairs.length) bad(tag, 'duplicate left');
            if (new Set(e.pairs.map(p => low(p.right))).size !== e.pairs.length) bad(tag, 'duplicate right');
            e.pairs.forEach((p, j) => { if (!str(p.left) || !str(p.right)) bad(tag, `pair ${j} incomplete`); });
          }
        } else bad(tag, `unknown type ${t}`);
      });
      if (lev.level === 'A2') {
        if (l.exercises.length !== 12) bad(id, `A2 lesson must have 12 exercises (has ${l.exercises.length})`);
        if (counts.choice !== 8 || counts.listen !== 1 || counts.type !== 1 || counts.order !== 1 || counts.match !== 1) bad(id, `A2 composition ${JSON.stringify(counts)}`);
        if (l.vocab.length < 12) bad(id, `A2 vocab < 12 (${l.vocab.length})`);
        if (l.rules.length < 2) bad(id, 'A2 rules < 2');
      }
      if (lev.level === 'B1' && /^b1m/.test(id)) {
        if (l.exercises.length !== 8 || counts.choice !== 4 || ['type','order','match','listen'].some(t => counts[t] !== 1)) bad(id, `B1 composition ${JSON.stringify(counts)}`);
        if (l.vocab.length < 4 || l.rules.length < 3 || !str(l.writing)) bad(id, 'B1 teaching material incomplete');
      }
      if (lev.level === 'B2' && /^b2m/.test(id)) {
        if (l.exercises.length !== 8 || counts.choice !== 4 || ['type','order','match','listen'].some(t => counts[t] !== 1)) bad(id, `B2 composition ${JSON.stringify(counts)}`);
        if (l.vocab.length < 4 || l.rules.length < 3 || !str(l.writing)) bad(id, 'B2 teaching material incomplete');
      }
      if (lev.level === 'C1' && /^c1m/.test(id)) {
        if (l.exercises.length !== 8 || counts.choice !== 4 || ['type','order','match','listen'].some(t => counts[t] !== 1)) bad(id, `C1 composition ${JSON.stringify(counts)}`);
        if (l.vocab.length < 4 || l.rules.length < 3 || !str(l.writing)) bad(id, 'C1 teaching material incomplete');
      }
      const blob = JSON.stringify(l);
      if (/undefined|\[object |\bNaN\b|TODO:|FIXME/.test(blob)) bad(id, 'suspicious token in data');
    }
  }
}
const a2meta = D.levels.find(l => l.code === 'A2');
if (!a2meta?.syllabus || a2meta.syllabus.skills.length !== 18 || a2meta.syllabus.grammar.length !== 13) bad('A2', 'syllabus must list 18 skills and 13 grammar structures');
const b1meta = D.levels.find(l => l.code === 'B1');
if (!b1meta?.syllabus || b1meta.syllabus.skills.length !== 13 || b1meta.syllabus.grammar.length !== 12 || b1meta.syllabus.culture.length !== 4) bad('B1', 'syllabus must list 13 skills, 12 structures and 4 cultural topics');
const b2meta = D.levels.find(l => l.code === 'B2');
if (!b2meta?.syllabus || b2meta.syllabus.skills.length !== 19 || b2meta.syllabus.grammar.length !== 11 || b2meta.syllabus.culture.length !== 3) bad('B2', 'syllabus must list 19 skills, 11 structures and 3 cultural topics');
const c1meta = D.levels.find(l => l.code === 'C1');
if (!c1meta?.syllabus || c1meta.syllabus.skills.length !== 19 || c1meta.syllabus.grammar.length !== 23 || c1meta.syllabus.culture.length !== 2) bad('C1', 'syllabus must list 19 skills, 23 structures and 2 cultural topics');
for (const [verb, times] of Object.entries(D.conjugations)) for (const [t, forms] of Object.entries(times)) if (!Array.isArray(forms) || forms.length !== 6 || forms.some(f => !str(f))) bad(`conj ${verb}`, `${t} invalid`);

console.log(JSON.stringify(stats));
const totalL = Object.values(stats).reduce((s, x) => s + x.lessons, 0), totalE = Object.values(stats).reduce((s, x) => s + x.exercises, 0);
console.log(`lessons=${totalL} exercises=${totalE} issues=${issues.length}`);
issues.slice(0, 80).forEach(i => console.log(' -', i));
process.exit(issues.length ? 1 : 0);
