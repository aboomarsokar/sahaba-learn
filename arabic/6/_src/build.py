# توليد بيانات عربي السادس (curriculum.js وquiz.js وdict.js) من ملفات الوحدات u01..u12.
# التشغيل: python3 -I arabic/6/_src/build.py   (المحتوى من الرزمة التعليمية وحدها)
import sys, os, json, re, importlib
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib
names = ['u%02d' % i for i in range(1, 13)]
for n in names: importlib.import_module(n)
units = lib.UNITS
import os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data') + os.sep
import os; os.makedirs(OUT, exist_ok=True)

content = {}
dicts = {1: [], 2: []}
seen = {1: set(), 2: set()}
for u in units:
    for it in u['items']:
        k, title, d = it
        key = u['id'] + '|' + title
        c = {}
        if 'sec' in d:
            c['x'] = ''
            secs = []
            for s in d['sec']:
                secs.append({'t': s['t'], 'x': s['x'], 'vocab': [list(v) for v in s.get('vocab', [])], 'styles': [], 'mc': [], 'lex': []})
                for w, m in s.get('vocab', []):
                    if w not in seen[u['sem']]:
                        seen[u['sem']].add(w); dicts[u['sem']].append([w, m, key])
            c['sec'] = secs
            c['ex'] = d.get('ex', [])
        else:
            c['x'] = d['x']; c['ex'] = d.get('ex', [])
            if 'rule' in d: c['rule'] = {'n': d['rule'][0], 'd': d['rule'][1]}
        assert key not in content, key
        content[key] = c

# تحقق: كل مفتاح درس في الأسئلة موجود
keys = set(content); missing = set()
for q in lib.Q:
    missing.add(q[2]) if q[2] not in keys else None
    assert q[3] in ('mc', 'fill', 'tf')
    assert q[4] and q[5], q
    if q[3] != 'tf': assert len(q[6]) >= 3 and q[5] not in q[6] and len(set(q[6])) == len(q[6]), q
print('MISSING', missing); sys.exit(1) if missing else None
js = '/* هيكل كتاب اللغة العربية (السادس): المحتوى من الرزمة التعليمية (فلسطين) وحدها.\n   الدرس: items = [نوع، عنوان] والأنواع: read مطالعة، poem نص شعري، gram قواعد، khat خط، imla إملاء، expr تعبير. */\nwindow.CONTENT = ' + json.dumps(content, ensure_ascii=False, indent=1) + ';\n'
js += '''function U(id, n, pg, items) {
  return { id: id, n: n, pg: pg, items: items.map(function (i) { var c = CONTENT[id + "|" + i[1]] || {}; return { k: i[0], t: i[1], x: c.x || i[2] || "", ex: c.ex || [], sec: c.sec || null, rule: c.rule || null, jr: c.jr || null }; }) };
}
'''
def ulist(sem):
    out = []
    for u in units:
        if u['sem'] != sem: continue
        its = ','.join('[%s, %s]' % (json.dumps(k), json.dumps(t, ensure_ascii=False)) for k, t, d in u['items'])
        out.append('      U(%s, %s, %s, [%s])' % (json.dumps(u['id']), json.dumps(u['n'], ensure_ascii=False), json.dumps(u['pg']), its))
    return ',\n'.join(out)
js += 'window.ARA = {\n  links: { book1: "", book2: "", pack: "" },   /* روابط الكتب والرزمة (Drive): تُضاف لاحقاً */\n  semesters: [\n    { id: 1, name: "الفصل الأول", book: "book1", units: [\n' + ulist(1) + '\n    ] },\n    { id: 2, name: "الفصل الثاني", book: "book2", units: [\n' + ulist(2) + '\n    ] }\n  ]\n};\n'
open(OUT + 'curriculum.js', 'w').write(js)

q = '/* أسئلة الاختبارات (اختر / أكمل الفراغ / صواب أم خطأ) للسادس، من الرزمة التعليمية. الصيغة: [فصل، تصنيف، مفتاح الدرس، نوع, السؤال, الصواب, [خيارات خاطئة]]. */\nwindow.QUIZ = [\n' + ',\n'.join(json.dumps(x, ensure_ascii=False) for x in lib.Q) + '\n];\n'
open(OUT + 'quiz.js', 'w').write(q)
d = '/* القاموس المعجمي للسادس: [الكلمة، معناها، مفتاح الدرس]. مولَّد من هوامش الكتاب. */\nwindow.DICT = {\n' + ',\n'.join('  %d: [\n%s\n  ]' % (s, ',\n'.join('    ' + json.dumps(w, ensure_ascii=False) for w in dicts[s])) for s in (1, 2)) + '\n};\n'
open(OUT + 'dict.js', 'w').write(d)
print('units', len(units), 'items', len(content), 'questions', len(lib.Q), 'dict', len(dicts[1]), len(dicts[2]))
import collections
print(collections.Counter(x[0] for x in lib.Q))
