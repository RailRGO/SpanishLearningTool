#!/usr/bin/env python3
# -*- coding: utf-8 -*-
import json, importlib.util
spec = importlib.util.spec_from_file_location("a1", "/home/user/build_a1.py")
mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
A1 = mod.A1

txt = open('/home/user/assets/course-data.js', encoding='utf-8').read()
data = json.loads(txt.split('=', 1)[1].strip().rstrip(';'))

# Replace A1 curriculum, keep levels/conjugations/placement and A2-C2
for i, lev in enumerate(data['curriculum']):
    if lev['level'] == 'A1':
        data['curriculum'][i] = A1
        break

# For A2-C2: add empty ru fallbacks so app code paths are uniform (app falls back to en)
# Add why_ru = why for old exercises if missing (app falls back anyway, but keep data clean)
for lev in data['curriculum']:
    if lev['level'] == 'A1':
        continue
    for u in lev['units']:
        for l in u['lessons']:
            for e in l.get('exercises', []):
                e.setdefault('why_ru', e.get('why', ''))
            for v in l.get('vocab', []):
                v.setdefault('ru', v.get('en', ''))
            for r in l.get('rules', []):
                r.setdefault('ru', r.get('en', ''))
                for ex in r.get('ex', []):
                    ex.setdefault('ru', ex.get('en', ''))

out = "window.RUTA_DATA = " + json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ";\n"
open('/home/user/assets/course-data.js', 'w', encoding='utf-8').write(out)
print("OK, A1 lessons:", sum(len(u['lessons']) for u in A1['units']))
for u in A1['units']:
    for l in u['lessons']:
        print(l['id'], l['title'], "vocab", len(l['vocab']), "rules", len(l['rules']), "ex", len(l['exercises']), "intro_ru", len(l['intro_ru']))
print("total file KB:", len(out)//1024)
