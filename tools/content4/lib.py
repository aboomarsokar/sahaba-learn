"""مكتبة توليد محتوى رياضيات الرابع (math4): كلّ رقمٍ في كلّ سؤالٍ يُحسب بالشيفرة، والأسئلة مولَّدة بذورٍ ثابتة (حتميّة).
الاستعمال من gen_math4.py. صيغة الصانع (maker): fn(r) → (السؤال, الجواب, [مشتّتات], تلميح أو None) حيث r = random.Random."""
import random
import re
from fractions import Fraction

AR = str.maketrans("0123456789", "٠١٢٣٤٥٦٧٨٩")
NB = " "


def ar(x):
    return str(x).translate(AR)


def N(x):
    """عدد بالأرقام الهندية، وتُفصل المجموعات الثلاثية بمسافةٍ غير قابلة للكسر إن بلغ ٥ منازل فأكثر."""
    s = str(x)
    if len(s) >= 5:
        g = []
        while s:
            g.insert(0, s[-3:])
            s = s[:-3]
        s = NB.join(g)
    return ar(s)


def fr(a, b):
    return f"{ar(a)}/{ar(b)}"


def mix(w, a, b):
    return f"{ar(w)} و{ar(a)}/{ar(b)}"


NAMES = ["سامر", "ليلى", "أحمد", "هدى", "خالد", "مريم", "يوسف", "رنا", "عمر", "دعاء", "إياد", "سلمى", "زيد", "نور", "فادي", "ديما"]
CITIES = ["نابلس", "الخليل", "رام الله", "غزة", "جنين", "القدس", "طولكرم", "بيت لحم", "أريحا", "قلقيلية", "يافا", "حيفا"]

# ---- أسماء الأعداد بالكلمات (مذكّر) لـ ١..٩٩٩ ٩٩٩ ٩٩٩ بقيودٍ تضمن سلامة الصياغة ----
ONES = ["", "واحد", "اثنان", "ثلاثة", "أربعة", "خمسة", "ستة", "سبعة", "ثمانية", "تسعة", "عشرة", "أحد عشر", "اثنا عشر", "ثلاثة عشر", "أربعة عشر", "خمسة عشر", "ستة عشر", "سبعة عشر", "ثمانية عشر", "تسعة عشر"]
TENS = ["", "", "عشرون", "ثلاثون", "أربعون", "خمسون", "ستون", "سبعون", "ثمانون", "تسعون"]
HUND = ["", "مئة", "مئتان", "ثلاثمئة", "أربعمئة", "خمسمئة", "ستمئة", "سبعمئة", "ثمانمئة", "تسعمئة"]


def w99(n):
    if n < 20:
        return ONES[n]
    t, u = divmod(n, 10)
    return TENS[t] if not u else f"{ONES[u]} و{TENS[t]}"


def w999(n):
    h, rest = divmod(n, 100)
    parts = []
    if h:
        parts.append(HUND[h])
    if rest:
        parts.append(w99(rest))
    return " و".join(parts)


def words_ok(n):
    """هل يمكن كتابة n كلماتٍ بصياغةٍ مضمونة؟ (حدّ الألوف/الملايين يجب أن يكون ≤١٠ أو ≥١١ دون خانة ١–١٠ بعد المئات)"""
    def part_ok(p):
        return p <= 10 or p % 100 == 0 or p % 100 >= 11
    if n >= 10 ** 9:
        return False
    m, rest = divmod(n, 10 ** 6)
    t, u = divmod(rest, 1000)
    return all(part_ok(p) for p in (m, t)) and (u == 0 or True)


def wordsOf(n):
    """النطق بالكلمات: n بين ١ و٩٩٩ ٩٩٩ ٩٩٩ (استدعِ words_ok قبلاً)."""
    m, rest = divmod(n, 10 ** 6)
    t, u = divmod(rest, 1000)
    out = []

    def grp(p, one, two, few, many):
        if p == 1:
            return one
        if p == 2:
            return two
        if p <= 10:
            return f"{w999(p)} {few}"
        if p % 100 == 0 and p // 100 <= 9:
            h = p // 100
            return {1: "مئة " + one, 2: "مئتا " + one}.get(h, HUND[h] + " " + one)
        return f"{w999(p)} {many}"
    if m:
        out.append(grp(m, "مليون", "مليونان", "ملايين", "مليوناً"))
    if t:
        out.append(grp(t, "ألف", "ألفان", "آلاف", "ألفاً"))
    if u:
        out.append(w999(u))
    return " و".join(out)


# ---- بناء الأسئلة ----
def canon(s):
    """قيمة الخيار للمقارنة: الكسور والأعداد الكسرية تُقارَن بقيمها."""
    t = s.translate(str.maketrans("٠١٢٣٤٥٦٧٨٩", "0123456789")).replace(NB, "")
    m = re.fullmatch(r"(\d+) و(\d+)/(\d+)", t)
    if m:
        return ("f", Fraction(int(m[1])) + Fraction(int(m[2]), int(m[3])))
    m = re.fullmatch(r"(\d+)/(\d+)", t)
    if m:
        return ("f", Fraction(int(m[1]), int(m[2])))
    m = re.fullmatch(r"(\d+)[٫.](\d+)", t)
    if m:
        return ("f", Fraction(int(m[1])) + Fraction(int(m[2]), 10 ** len(m[2])))
    return ("s", t)


TASH = re.compile("[\u064b-\u065f\u0670\u0640]")


def norm(q):
    return re.sub(r"\s+", " ", TASH.sub("", q)).strip()


def tpl(q):
    return re.sub(r"[0-9٠-٩]+([.,٫][0-9٠-٩]+)?", "#", norm(q))


class Gen:
    def __init__(self):
        self.seen = set()

    def one(self, key, fn, tcount=None, tries=400):
        for k in range(tries):
            r = random.Random(f"{key}|{k}")
            res = fn(r)
            q, a, ws = res[0], res[1], res[2]
            h = res[3] if len(res) > 3 else None
            nq = norm(q)
            if nq in self.seen:
                continue
            if tcount is not None and tcount.get(tpl(q), 0) >= 2:
                continue
            ws = [w for w in dict.fromkeys(ws)]
            cf = (lambda s: ("s", s)) if (len(res) > 4 and res[4]) else canon
            seen_c = {cf(a)}
            good = []
            for w in ws:
                if cf(w) in seen_c:
                    continue
                seen_c.add(cf(w))
                good.append(w)
            if len(good) < 3:
                continue
            if len(good) > 3:
                good = r.sample(good, 3)
            self.seen.add(nq)
            if tcount is not None:
                tcount[tpl(q)] = tcount.get(tpl(q), 0) + 1
            return q, a, good, h
        raise RuntimeError("تعذّر توليد سؤال: " + key)

    def lesson(self, title, makers, per_level=8):
        """makers: قائمة (مستوى, صانع). تُولَّد ٨ أسئلة لكلّ مستوى بالتدوير على صنّاعه."""
        out, hints, tc = [], {}, {}
        for lv in (0, 1, 2):
            ms = [m for L, m in makers if L == lv]
            assert len(ms) >= 4, (title, lv, len(ms))
            items = []
            for i in range(per_level):
                q, a, ws, h = self.one(f"{title}|{lv}|{i}", ms[i % len(ms)], tc)
                items.append((q, a, ws, h))
            pos = [0, 1, 2, 3] * 2
            random.Random(f"{title}|{lv}|pos").shuffle(pos)
            for (q, a, ws, h), p in zip(items, pos):
                o = list(ws)
                random.Random(f"{q}|o").shuffle(o)
                o.insert(p, a)
                out.append({"l": lv, "k": "n" if lv == 0 else "p", "q": q, "o": o, "a": p})
                if h:
                    hints[q] = h
        # الصعوبة: التلميحات على الأقل لسؤالٍ من كلّ مستوى
        for lv in (0, 1, 2):
            assert any(h for q in out if q["l"] == lv for h in [hints.get(q["q"])]), (title, "hint", lv)
        return out, hints

    def unit_quiz(self, key, makers_by_level, n=10):
        """أسئلة وحدة: تُسحب من صنّاع دروس الوحدة بتدويرٍ عبر المستويات."""
        res = []
        lvs = [0, 0, 1, 1, 1, 2, 2, 2, 0, 1, 2, 1]
        pool = {lv: makers_by_level[lv] for lv in (0, 1, 2)}
        for i in range(n):
            lv = lvs[i]
            fn = pool[lv][i % len(pool[lv])]
            q, a, ws, h = self.one(f"{key}|uq|{i}", fn)
            o = list(ws)
            random.Random(f"{q}|uo").shuffle(o)
            p = [1, 3, 0, 2, 3, 1, 0, 2, 2, 0, 3, 1][i]
            o.insert(p, a)
            res.append([lv, q, o, p])
        return res


def near(r, v, deltas, lo=0):
    """مشتّتات رقمية قريبة من v."""
    return [x for x in dict.fromkeys(v + d for d in deltas) if x != v and x >= lo]
