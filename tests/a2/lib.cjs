const strip = h => String(h || '').replace(/<[^>]+>/g, '');
exports.V = (es, ru, en, ex) => ({ es, ru, en, ex });
exports.C = (q, opts, a, why) => ({ q, opts, a, why_ru: why, why });
exports.T = (q, hint, answer, accept, why) => ({ type: 'type', q, hint, answer, accept: [...new Set([answer, ...(accept || [])].map(s => s.toLowerCase()))], why_ru: why, why });
exports.O = (q, sentence, why) => ({ type: 'order', q, words: sentence.split(' '), why_ru: why, why });
exports.M = (q, pairs, why) => ({ type: 'match', q, pairs: pairs.map(([left, right]) => ({ left, right })), why_ru: why, why });
exports.L = (audio, q, opts, a, why) => ({ type: 'listen', audio, q, opts, a, why_ru: why, why });
exports.R = (h, ru, ex) => ({ h, ru, en: '', ex: ex.map(([es, ru]) => ({ es, ru, en: '' })) });
exports.D = (speaker, es, ru) => ({ speaker, es, ru, en: '' });
exports.X = (wrong, right, why) => ({ wrong, right, why_ru: why, ru: `✗ ${wrong} → ✓ ${right} ${why}`, en: '' });
exports.SW = (title, tabs) => ({ kind: 'switcher', title, tabs: tabs.map(([label, parts, es, ru]) => ({ label, parts: parts.map(([tag, text, tone]) => ({ tag, text, tone: tone || 'indigo' })), es, ru })) });
exports.CT = (title, cards) => ({ kind: 'contrast', title, cards: cards.map(([badge, t, rule, es, ru]) => ({ badge, title: t, rule, es, ru })) });
exports.MED = (sceneTag, [artist, title, lyric, ru, spotlight, yt], [emoji, top, bottom, mru]) => ({ sceneTag, song: { artist, title, lyric, ru, spotlight, yt: yt || `${artist} ${title}` }, meme: { emoji, top, bottom, ru: mru } });
exports.lesson = o => {
  const speaking = [];
  (o.dialogue || []).slice(0, 2).forEach(d => speaking.push({ es: d.es, ru: d.ru, context: `Реплика из живого диалога (${d.speaker})` }));
  for (const r of o.rules || []) for (const e of r.ex) { if (speaking.length < 4 && !speaking.some(s => s.es === e.es)) speaking.push({ es: e.es, ru: e.ru, context: strip(r.h) }); }
  const out = {
    id: o.id, type: o.type || 'grammar', title: o.title, time: o.time || '20 мин', goal: o.goal,
    intro: o.intro, intro_ru: o.intro, intro_en: o.intro_en || o.intro,
    vocab: o.vocab, rules: o.rules, mistakes: o.mistakes,
    summary_ru: o.summary, summary_en: o.summary_en || o.summary,
    exercises: o.ex, dialogue: o.dialogue, visual: o.visual, media: o.media, speaking
  };
  return out;
};
