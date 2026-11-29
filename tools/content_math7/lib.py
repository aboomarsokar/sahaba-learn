import random
def lesson(t, e, q, quiz, hints=None):
    """quiz: قائمة (سؤال، [الصحيح أولاً + ٣ خاطئة]) بترتيب: ٨ للمستوى ٠ ثم ٨ للمستوى ١ ثم ٨ للمستوى ٢. hints: {فهرس: تلميح}"""
    if len(quiz) > 24:
        print("تحذير: قُصّت أسئلة زائدة", t, len(quiz)); quiz = quiz[:24]
    assert len(quiz) == 24, (t, len(quiz))
    hints = {k: v for k, v in (hints or {}).items() if k < 24}
    rnd = random.Random(hash_s(t))
    pos = [0, 1, 2, 3] * 6
    rnd.shuffle(pos)
    out = []
    for i, (qq, o) in enumerate(quiz):
        assert len(o) == 4 and len(set(o)) == 4, (t, qq, o)
        p = pos[i]
        ch = o[1:]
        ch.insert(p, o[0])
        lv = i // 8
        out.append({"l": lv, "k": "n" if lv == 0 else "p", "q": qq, "o": ch, "a": p})
    assert len({x["q"] for x in out}) == 24, t
    h = {out[i]["q"]: s for i, s in (hints or {}).items()}
    assert len(h) >= 3, t
    return {"t": t, "e": e, "q": q, "quiz": out, "hints": h}

def hash_s(s):
    n = 7
    for c in s: n = (n * 131 + ord(c)) % 1000003
    return n

def pool(items, seed):
    """items: (مستوى، سؤال، [الصحيح أولاً…])"""
    rnd = random.Random(seed); pos = [0, 1, 2, 3] * 4; rnd.shuffle(pos); out = []
    for i, (lv, q, o) in enumerate(items):
        assert len(set(o)) == 4, (q, o)
        ch = o[1:]; ch.insert(pos[i], o[0]); out.append([lv, q, ch, pos[i]])
    return out
