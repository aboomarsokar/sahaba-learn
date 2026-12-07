"""يربط الأنشطة التفاعلية (shared/activities_ar.js) بتطبيقات العربية.

الاستعمال (من جذر المستودع):   python3 tools/arabic_act/wire.py [5 6 8 9 10]
المصدر: tools/arabic_act/act-<صف>.json  بالصيغة {"lessons": {"u7|عنوان الدرس": [نشاط, ...]}}
  ويجوز في النشاط:  {"type":"flip","vocab":6}  أو  {"type":"match","vocab":5}
  فتُستخرج الأزواج (كلمة/معنى) من مفردات الدرس نفسه في curriculum.js.
الناتج: arabic/<صف>/data/act.js وتعديلٌ صغير متكرّر الأمان في index.html وsw.js وprecache.json.
شغّله بعد أيّ مولِّد يعيد بناء التطبيق (make_arabic5.py ...)؛ ولا يكرّر نفسه.
"""
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent.parent
HERE = Path(__file__).resolve().parent
MARK = "/*act-ar*/"
MARK_END = "/*act-ar-end*/"
BLOCK = r'''
  var AS = S.act = S.act || {};
  function actBtn(u, i) {            /* زرّ «نشاط تفاعلي» بعد الدرس إن كانت له أنشطة */
    return null; /* أُزيلت بطاقة النشاط القديمة: الأنشطة من البطاقة الموحَّدة */ var k = u.id + "|" + i.t, a = window.ACT && ACT[k]; if (!a || !window.ActAr) return null;
    var d = a.filter(function (x, n) { return AS[k + "#" + n]; }).length;
    return h("button", { cls: "btn", style: "margin:12px 0", t: "🎮 نشاط تفاعلي" + (a.length > 1 ? " (" + a.length + " أنشطة)" : "") + (d >= a.length ? " ✓" : ""), on: { click: function () { location.hash = "act/" + encodeURIComponent(k); } } });
  }
  function actPage(key) {
    var acts = window.ACT && ACT[key], p = key.split("|"), u = findUnit(p[0]);
    if (!acts || !window.ActAr) return home();
    var box = h("div", null);
    ActAr.page(box, acts, { onDone: function (i, r) { var kk = key + "#" + i; if (!AS[kk]) { AS[kk] = r.score + "/" + r.total; save(); try { Durra.earn(5, "نشاط تفاعلي"); toast("🎮 +٥ دُرّات على النشاط"); } catch (e) {} } } });
    app.replaceChildren(top("🎮 " + p[1], true), h("div", { cls: "kind", t: (u ? u.n + " — " : "") + "أنشطة من درس «" + p[1] + "»" }), box, h("button", { cls: "btn", t: "‹ العودة إلى الدرس", on: { click: function () { history.length > 1 ? history.back() : (location.hash = "unit/" + p[0]); } } }));
    nav("sub");
  }
'''

IDX_HTML = [
    ('<script src="data/quiz.js"></script>', '<script src="data/quiz.js"></script>\n<script src="data/act.js"></script>\n<script src="../../shared/activities_ar.js"></script>'),
    ('  function unit(id, tab) {', MARK + BLOCK + MARK_END + '\n  function unit(id, tab) {'),
    ('cur[2].forEach(function (i) { if (i.jr) cards.push(ruleCard(u, i)); else cards.push(h("div", null, lessonView(u, i, function () { unit(id, cur[0]); }))); });',
     'cur[2].forEach(function (i) { if (i.jr) cards.push(ruleCard(u, i)); else cards.push(h("div", null, lessonView(u, i, function () { unit(id, cur[0]); }))); var ab = actBtn(u, i); if (ab) cards.push(ab); });'),
    ('else if (p[0] === "jr") journey(decodeURIComponent(p[1]));', 'else if (p[0] === "act") actPage(decodeURIComponent(p[1])); else if (p[0] === "jr") journey(decodeURIComponent(p[1]));'),
]


def patch_html(g):
    p = ROOT / "arabic" / g / "index.html"
    s = p.read_text(encoding="utf-8")
    if MARK in s:                       # حُقن سابقاً: حدّث الكتلة فقط
        i, j = s.index(MARK), s.index(MARK_END)
        s = s[:i] + MARK + BLOCK + s[j:]
        p.write_text(s, encoding="utf-8")
        return
    for a, b in IDX_HTML:
        assert s.count(a) == 1, (g, a[:60], s.count(a))
        s = s.replace(a, b)
    p.write_text(s, encoding="utf-8")


def vocab_pairs(vocab, n, maxw, maxm):
    seen, seenm, out = set(), set(), []
    for w, m in vocab:
        w = w.strip(); m = m.strip()
        if w in seen or m in seenm or w == m or len(w) > maxw or len(m) > maxm or "،" in w or "↔" in w or "(" in m:
            continue
        seen.add(w); seenm.add(m); out.append([w, m])
    if len(out) <= n:
        return out
    step = len(out) / n
    return [out[int(i * step)] for i in range(n)]


def check(g, key, k, a, content):
    t = a.get("type")
    tag = f"{g} {key} #{k} ({t})"
    assert t in ("sort", "order", "match", "fill", "pick", "flip"), tag
    assert a.get("title"), tag
    if t == "sort":
        assert len(a["cats"]) in (2, 3, 4) and 4 <= len(a["items"]) <= 14, tag
        for it in a["items"]:
            assert 0 <= it[1] < len(a["cats"]), (tag, it)
        assert len({i[0] for i in a["items"]}) == len(a["items"]), (tag, "تكرار")
        assert len({i[1] for i in a["items"]}) == len(a["cats"]), (tag, "فئة بلا عناصر")
    elif t == "order":
        assert 3 <= len(a["words"]) <= 12 and len(set(a["words"])) == len(a["words"]), (tag, len(a["words"]))
    elif t == "match":
        ps = a["pairs"]
        assert 3 <= len(ps) <= 7 and len({p[0] for p in ps}) == len(ps) and len({p[1] for p in ps}) == len(ps), tag
    elif t == "fill":
        assert a["text"].count("___") == len(a["ans"]), tag
        assert all(x in a["bank"] for x in a["ans"]) and len(set(a["bank"])) == len(a["bank"]), tag
    elif t == "pick":
        assert len(re.findall(r"\[\[", a["text"])) >= 2, tag
    elif t == "flip":
        assert 4 <= len(a["pairs"]) <= 6 and len({p[0] for p in a["pairs"]}) == len(a["pairs"]), tag


def build(g):
    src = HERE / f"act-{g}.json"
    data = json.loads(src.read_text(encoding="utf-8"))["lessons"]
    cur = ROOT / "arabic" / g / "data" / "curriculum.js"
    content = json.loads(subprocess.check_output(["node", str(HERE / "dump_content.js"), str(cur)]))
    out = {}
    for key, acts in data.items():
        assert key in content, f"{g}: لا درس بالمفتاح {key}"
        res = []
        for k, a in enumerate(acts):
            a = dict(a)
            if a["type"] in ("flip", "match") and "vocab" in a:
                n = a.pop("vocab")
                a["pairs"] = vocab_pairs(content[key]["vocab"], n, 14 if a["type"] == "flip" else 16, 26 if a["type"] == "flip" else 34)
                a.setdefault("title", "مفردات الدرس")
                a.setdefault("hint", "من مفردات النصّ في الكتاب.")
                if a["type"] == "match":
                    a.setdefault("head", ["الكلمة", "معناها"])
            check(g, key, k, a, content)
            res.append(a)
        out[key] = res
    return out


def wire(g):
    out = build(g)
    body = "window.ACT = " + json.dumps(out, ensure_ascii=False, indent=0) + ";\n"
    h = hashlib.sha1((body + (ROOT / "shared" / "activities_ar.js").read_text(encoding="utf-8")).encode("utf-8")).hexdigest()[:10]
    actp = ROOT / "arabic" / g / "data" / "act.js"
    old = actp.read_text(encoding="utf-8").split("\n", 1)[0] if actp.exists() else ""
    changed = f"/*h:{h}*/" not in old
    actp.write_text(f"/*h:{h}*/ /* أنشطة تفاعلية للعربية ({g}): مولَّد من tools/arabic_act/act-{g}.json بـ tools/arabic_act/wire.py — لا يُعدَّل يدوياً. */\n" + body, encoding="utf-8")
    patch_html(g)
    swp = ROOT / "arabic" / g / "sw.js"
    sw = swp.read_text(encoding="utf-8")
    if "./data/act.js" not in sw:
        a = '"./data/quiz.js"]'
        assert sw.count(a) == 1, g
        sw = sw.replace(a, '"./data/quiz.js", "./data/act.js", "../../shared/activities_ar.js"]')
        changed = True
    if changed:
        m = re.search(r'(const V = P \+ "v)(\d+)"', sw)
        sw = sw[:m.start()] + m.group(1) + str(int(m.group(2)) + 1) + '"' + sw[m.end():]
    swp.write_text(sw, encoding="utf-8")
    pp = ROOT / "arabic" / g / "precache.json"
    files = json.loads(pp.read_text(encoding="utf-8"))["files"]
    for f in ("./data/act.js", "../../shared/activities_ar.js"):
        if f not in files:
            files.append(f)
    pp.write_text(json.dumps({"files": files}, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
    n = sum(len(v) for v in out.values())
    print(f"✔ arabic/{g}: {len(out)} درساً، {n} نشاطاً" + (" (رُفع V)" if changed else ""))


if __name__ == "__main__":
    gs = sys.argv[1:] or [p.stem.split("-")[1] for p in sorted(HERE.glob("act-*.json"))]
    for g in gs:
        wire(g)
