from nums import *
from math import gcd

TITLE, ICON, SYM = "الكسور العادية", "frac", "٣/٤"
LES = []


def les(t, e, q, mk):
    LES.append({"t": t, "e": e, "q": q, "mk": mk})


def F(x):
    """نص كسرٍ أو عددٍ كسري أو صحيح لقيمة Fraction (بأبسط صورة)."""
    x = Fraction(x)
    if x.denominator == 1:
        return ar(x.numerator)
    if x < 1:
        return fr(x.numerator, x.denominator)
    w, a = divmod(x.numerator, x.denominator)
    return mix(w, a, x.denominator) if a else ar(w)


def pf(r, dens=(2, 3, 4, 5, 6, 8, 10, 12)):
    """كسر حقيقي (a,b) بأبسط صورة."""
    while True:
        b = r.choice(dens)
        a = r.randint(1, b - 1)
        if gcd(a, b) == 1:
            return a, b


def eq_data(r):
    a, b = pf(r, (2, 3, 4, 5, 6, 7, 8, 9))
    k = r.randint(2, 6)
    return a, b, k


# ===== الدرس ٩: الكسور المتكافئة =====
def eq_fill(r):
    a, b, k = eq_data(r)
    return (f"أكمل: {fr(a, b)} = ؟/{ar(b * k)}", ar(a * k), [ar(a + k), ar(a * k + 1), ar(b * k), ar(a * k - 1) if a * k > 1 else ar(a * k + 2)], "أضرب المقام والبسط في العدد نفسه: ما العدد الذي ضُرب فيه المقام؟")


def eq_which(r):
    a, b, k = eq_data(r)
    k2 = k + 1
    return (f"أيّ الكسور الآتية يكافئ {fr(a, b)}؟", fr(a * k, b * k), [fr(a + k, b + k), fr(a * k, b), fr(a, b * k), fr(a * k2 + 1, b * k2)], "أضرب البسط والمقام في العدد نفسه فيبقى الكسر نفسه.")


def simp_q(r):
    a, b = pf(r, (2, 3, 4, 5, 7, 9))
    g = r.choice([2, 3, 4, 5, 6, 8, 10])
    return (f"أكتب الكسر {fr(a * g, b * g)} بأبسط صورة:", fr(a, b), [fr(a * g // 2, b * g // 2) if g % 2 == 0 and g > 2 else fr(a * g, b * g) if False else fr(a * g, b), fr(a, b * g), fr(a + g, b + g), fr(a * g, b * g - g * b + b + 1)], "أقسم البسط والمقام على أكبر عدد يقسمهما معاً.", True)


def eq_mult(r):
    a, b, k = eq_data(r)
    return (f"نحصل على الكسر {fr(a * k, b * k)} من الكسر {fr(a, b)} بضرب البسط والمقام في العدد:", ar(k), [ar(k + 1), ar(k - 1) if k > 2 else ar(k + 2), ar(k * 2), ar(a + k)], "أقسم البسط الجديد على البسط القديم.")


def eq_pair(r):
    a, b, k = eq_data(r)
    c, d = a * k, b * k
    ws = [(a + 1, b + 1, c, d), (a, b, c + 1, d), (a, b, c, d + 1), (a + 1, b, c, d)]
    f = lambda t: f"{fr(t[0], t[1])} و{fr(t[2], t[3])}"
    return (f"أيّ الزوجين الآتيين كسران متكافئان (أحدهما يتضمّن الكسر {fr(a, b)})؟", f((a, b, c, d)), [f(w) for w in ws if w[0] * w[3] != w[1] * w[2]][:3] + [f((a + 2, b + 2, c, d + 1))], "أضرب بالتقاطع: إذا تساوى ناتجا الضرب القطري فالكسران متكافئان.")


def eq_missing_den(r):
    a, b, k = eq_data(r)
    return (f"{fr(a, b)} = {fr(a * k, '؟')}".replace("/؟", "/؟") if False else f"{fr(a, b)} = {ar(a * k)}/؟ . المقام الناقص هو:", ar(b * k), [ar(b + k), ar(b * k + 1), ar(a * k), ar(b * (k + 1))], "ما العدد الذي ضُرب فيه البسط؟ أضرب فيه المقام أيضاً.")


def eq_story(r):
    a, b, k = eq_data(r)
    return (f"قُطِّعت فطيرةٌ إلى أجزاء متساوية عددها {ar(b)}، وأكل منها سامر {ar(a)} من هذه الأجزاء. وقُطِّعت فطيرةٌ مماثلة إلى أجزاء متساوية عددها {ar(b * k)}. كم جزءاً يجب أن يأكل ليأكل الكمية نفسها؟", ar(a * k), [ar(a + k), ar(a), ar(a * k + b), ar(b * k - a)], "الكسر المكافئ لـ " + "الأول: نضرب البسط والمقام في العدد نفسه.")


def eq_odd(r):
    a, b, k = eq_data(r)
    eqs = [fr(a * m, b * m) for m in (k, k + 1, k + 2)]
    odd = fr(a * k + 1, b * k)
    return (f"أيّ الكسور الآتية لا يكافئ {fr(a, b)}؟", odd, eqs, "أجد لكلّ كسر العدد الذي ضُرب فيه البسط والمقام: يجب أن يكون واحداً.", True)


def simp2(r):
    a, b = pf(r, (3, 4, 5, 7, 8, 9))
    g1, g2 = r.choice([(2, 3), (2, 5), (3, 4), (2, 4), (3, 5)])
    g = g1 * g2
    return (f"ما أبسط صورة للكسر {fr(a * g, b * g)}؟", fr(a, b), [fr(a * g1, b * g1), fr(a * g2, b * g2), fr(a * g, b * g // g1) if False else fr(a, b * g1), fr(a * g1, b * g2)], "أقسم مرّةً أخرى إن أمكن؛ الكسر بأبسط صورة حين لا يوجد عدد يقسم البسط والمقام معاً غير ١.", True)


def simplest_which(r):
    a, b = pf(r, (4, 5, 6, 7, 8, 9, 10))
    g = [x for x in (2, 3) if True][0]
    others = [fr(a * 2, b * 2), fr(a * 3, b * 3), fr(a * 4, b * 4)]
    return (f"أيّ الكسور الآتية مكتوبٌ بأبسط صورة: {', '.join([fr(a, b)] + others)}؟".replace(", ", " ، "), fr(a, b), others, "الكسر بأبسط صورة لا يوجد عددٌ يقسم بسطه ومقامه معاً غير ١.", True)


def eq_den(r):
    a, b = pf(r, (2, 3, 4, 5, 6))
    m = b * r.randint(3, 6)
    k = m // b
    return (f"الكسر المكافئ لـ {fr(a, b)} ومقامه {ar(m)} هو:", fr(a * k, m), [fr(a + k, m), fr(a, m), fr(a * k + 1, m), fr(a * k, m + k)], "أجد العدد الذي ضُرب فيه المقام القديم ليصبح الجديد، وأضرب فيه البسط.")


def eq_wrong(r):
    a, b = pf(r, (2, 3, 4, 5, 6, 7, 8, 9))
    k = r.randint(2, 5)
    return (f"قال سامر: {fr(a, b)} = {fr(a + k, b + k)} لأننا أضفنا {ar(k)} إلى البسط وإلى المقام. الصحيح أن:", "الجمع لا يعطي كسراً مكافئاً، والمطلوب ضرب البسط والمقام في العدد نفسه",
            ["الكسران متكافئان فعلاً", "يجب أن نطرح العدد من البسط فقط", "يجب أن نضرب البسط فقط"], "أضرب بالتقاطع للتأكّد من تكافؤ الكسرين.")


les("الكسور المتكافئة", [
    "# طيّ الورقة",
    "نطوي ورقةً إلى نصفين فيصير كلّ جزء ١/٢، ثم نطويها مرّةً أخرى فنحصل على ٤ أجزاء، فيصير ما كان ١/٢ مساوياً ٢/٤.",
    "الكسران ١/٢ و٢/٤ يمثّلان المقدار نفسه، لذلك يسمّيان كسرين متكافئين.",
    "! الكسور المتكافئة: كسور مختلفة في الشكل متساوية في القيمة.",
    "# كيف نكوّن كسراً مكافئاً؟",
    "نضرب بسط الكسر ومقامه في العدد نفسه (غير الصفر)، فنحصل على كسر مكافئ.",
    "- ١/٣ = (١ × ٢)/(٣ × ٢) = ٢/٦",
    "- ١/٣ = (١ × ٣)/(٣ × ٣) = ٣/٩",
    "- ٢/٥ = (٢ × ٤)/(٥ × ٤) = ٨/٢٠",
    "! لا نجمع العدد نفسه إلى البسط والمقام، فهذا يغيّر قيمة الكسر.",
    "# التبسيط",
    "نقسم البسط والمقام على العدد نفسه (قاسم مشترك) فنحصل على كسر مكافئ بأعداد أصغر.",
    "- ٢٠/٣٠ = (٢٠ ÷ ١٠)/(٣٠ ÷ ١٠) = ٢/٣",
    "- ٤/١٢ = (٤ ÷ ٤)/(١٢ ÷ ٤) = ١/٣",
    "نقول إن الكسر بأبسط صورة إذا لم يوجد عددٌ غير ١ يقسم البسط والمقام معاً.",
    "@pick: اضغط على الكسور المكافئة للكسر ١/٢ | ٢/٤* | ٣/٥ | ٤/٨* | ٥/٩ | ٣/٦* | => ٢/٤ و٤/٨ و٣/٦ كلّها نصفٌ لأن البسط نصف المقام.",
    "# أمثلة محلولة",
    "? أكمل: ٣/٤ = ؟/١٢. || المقام ضُرب في ٣ (٤ × ٣ = ١٢)، فنضرب البسط في ٣: ٣ × ٣ = ٩، فالكسر ٩/١٢.",
    "? أكتب ١٨/٢٤ بأبسط صورة. || نقسم على ٦: ١٨ ÷ ٦ = ٣ و٢٤ ÷ ٦ = ٤، فالكسر ٣/٤.",
], ["- أجد ثلاثة كسور مكافئة للكسر ١/٣.", "- أكتب ٢٠/٣٠ بأبسط صورة.", "- هل ٢/٣ و٤/٥ متكافئان؟ أفسّر.", "- أكمل: ٣/٥ = ؟/٢٠."],
    [(0, eq_fill), (0, eq_which), (0, simp_q), (0, eq_mult),
     (1, eq_pair), (1, eq_missing_den), (1, eq_story), (1, eq_odd),
     (2, simp2), (2, simplest_which), (2, eq_den), (2, eq_wrong)])


# ===== الدرس ١٠: مقارنة الكسور =====
def cmp_same_den(r):
    d = r.randint(5, 12)
    a, b = r.sample(range(1, d), 2)
    sym = ">" if a > b else "<"
    return (f"أيّ الرموز يجعل المقارنة صحيحة: {fr(a, d)} ○ {fr(b, d)}؟", sym, [x for x in ["<", ">", "="] if x != sym] + ["لا يمكن المقارنة"], "عند تساوي المقامين يكون الكسر الأكبر هو الذي بسطه أكبر.")


def cmp_same_num(r):
    n = r.randint(1, 5)
    ds = r.sample(range(n + 1, n + 12), 4)
    big = r.random() < .5
    a = min(ds) if big else max(ds)
    return (f"أيّ الكسور الآتية هو الأ{'كبر' if big else 'صغر'}: {' ، '.join(fr(n, d) for d in ds)}؟", fr(n, a), [fr(n, d) for d in ds if d != a], "عند تساوي البسطين: الكسر الأكبر مقامه أصغر (أجزاؤه أكبر).")


def cmp_unify(r):
    b = r.choice([2, 3, 4, 5])
    k = r.randint(2, 4)
    d = b * k
    a = r.randint(1, b - 1)
    c = r.randint(1, d - 1)
    while a * k == c:
        c = r.randint(1, d - 1)
    ans = f"{fr(a * k, d)} و{fr(c, d)}"
    return (f"عند مقارنة {fr(a, b)} و{fr(c, d)} نوحّد المقامين فيصبح الكسران:", ans, [f"{fr(a, d)} و{fr(c, d)}", f"{fr(a * k, b)} و{fr(c, d)}", f"{fr(a * k, d)} و{fr(c * k, d)}", f"{fr(a + k, d)} و{fr(c, d)}"], "أحوّل الكسر الأول إلى كسر مقامه المقام الثاني بضرب البسط والمقام في العدد نفسه.")


def cmp_improper(r):
    d = r.randint(3, 9)
    xs = [(r.randint(1, d - 1), d), (r.randint(d + 1, d + 5), d), (r.randint(1, d - 1), d - 1 if d > 3 else d + 1), (r.randint(1, 3), d + 2)]
    ans = [x for x in xs if x[0] > x[1]]
    if len(ans) != 1:
        return cmp_improper(r)
    return (f"أيّ الكسور الآتية أكبر من ١: {' ، '.join(fr(*x) for x in xs)}؟", fr(*ans[0]), [fr(*x) for x in xs if x != ans[0]], "الكسر أكبر من ١ إذا كان بسطه أكبر من مقامه.")


def cmp_true(r):
    b = r.choice([2, 3, 4, 5, 6])
    k = r.randint(2, 4)
    d = b * k
    a = r.randint(1, b - 1)
    c = r.randint(1, d - 1)
    while a * k == c:
        c = r.randint(1, d - 1)
    s1 = (fr(a, b), fr(c, d), ">" if Fraction(a, b) > Fraction(c, d) else "<")
    opp = "<" if s1[2] == ">" else ">"
    return (f"أيّ العبارات الآتية صحيحة؟", f"{s1[0]} {s1[2]} {s1[1]}", [f"{s1[0]} {opp} {s1[1]}", f"{s1[0]} = {s1[1]}", f"{s1[1]} {s1[2]} {s1[0]}"], "أوحّد المقامين أولاً ثم أقارن البسطين.") if False else (
        f"أيّ العبارات الآتية صحيحة للكسرين {s1[0]} و{s1[1]}؟", f"{s1[0]} {s1[2]} {s1[1]}", [f"{s1[0]} {opp} {s1[1]}", f"{s1[0]} = {s1[1]}", f"{s1[1]} {s1[2]} {s1[0]}"], "أوحّد المقامين أولاً ثم أقارن البسطين.")


def cmp_order(r):
    b = r.choice([2, 3, 4, 5])
    ds = [b, b * 2, b * 4] if b in (2, 3) else [b, b * 2, b * 3]
    xs = []
    for d in ds:
        xs.append((r.randint(1, d - 1), d))
    if len({Fraction(*x) for x in xs}) < 3:
        return cmp_order(r)
    asc = r.random() < .5
    srt = sorted(xs, key=lambda x: Fraction(*x), reverse=not asc)
    import itertools
    perms = [p for p in itertools.permutations(xs) if list(p) != srt]
    r.shuffle(perms)
    sym = "<" if asc else ">"
    f = lambda p: f" {sym} ".join(fr(*x) for x in p)
    return (f"الترتيب {'التصاعدي' if asc else 'التنازلي'} الصحيح للكسور {' و'.join(fr(*x) for x in xs)} هو:", f(srt), [f(p) for p in perms], "أوحّد مقامات الكسور الثلاثة أولاً ثم أرتّب البسوط.")


def cmp_story(r):
    b = r.choice([2, 3, 4])
    k = r.randint(2, 3)
    d = b * k
    a = r.randint(1, b - 1)
    c = r.randint(1, d - 1)
    while a * k == c:
        c = r.randint(1, d - 1)
    who = "سامر" if Fraction(a, b) > Fraction(c, d) else "ليلى"
    return (f"أكل سامر {fr(a, b)} من فطيرةٍ وأكلت ليلى {fr(c, d)} من فطيرةٍ مماثلة. من أكل أكثر؟", who, [x for x in ("سامر", "ليلى") if x != who] + ["أكلا الكمية نفسها", "لا يمكن المقارنة"], "أوحّد المقامين ثم أقارن عدد القطع التي أكلها كلٌّ منهما.")


def cmp_between(r):
    d = r.randint(8, 14)
    a = r.randint(1, d - 5)
    c = a + r.randint(3, 4)
    ok = a + 1
    return (f"أيّ الكسور الآتية يقع بين {fr(a, d)} و{fr(c, d)}؟", fr(ok, d), [fr(a - 1 if a > 1 else c + 2, d), fr(c + 1, d), fr(a, d + 1), fr(c, d + 1)], "الكسر الذي بينهما بسطه بين البسطين (والمقام نفسه).")


def cmp_min4(r):
    sets = [(2, 4, 8), (3, 6, 12), (5, 10), (2, 6), (3, 9), (4, 12)]
    while True:
        dens = r.choice(sets)
        xs = [(r.randint(1, d - 1), d) for d in r.sample(list(dens) * 2, 4) if True]
        vals = [Fraction(*x) for x in xs]
        if len(set(vals)) == 4:
            break
    big = r.random() < .5
    t = max(xs, key=lambda x: Fraction(*x)) if big else min(xs, key=lambda x: Fraction(*x))
    return (f"أيّ الكسور {' ، '.join(fr(*x) for x in xs)} هو الأ{'كبر' if big else 'صغر'}؟", fr(*t), [fr(*x) for x in xs if x != t], "أوحّد المقامات (أكبر مقام يقبل مقامات الباقي القسمة عليه)، ثم أقارن البسوط.")


def cmp_maxnum(r):
    d = r.randint(5, 12)
    n = r.randint(4, d)
    return (f"أكبر قيمةٍ صحيحة للبسط س في {fr('س', d)} حتى يكون الكسر أصغر من {fr(n, d)} هي:", ar(n - 1), [ar(n), ar(n + 1), ar(n - 2), ar(d)], "المقامان متساويان، فالبسط يجب أن يكون أصغر من " + "البسط الآخر.")


def cmp_false(r):
    d = r.choice([6, 8, 10, 12])
    xs = r.sample(range(1, d), 3)
    ys = [(x, d) for x in xs]
    sym = lambda p, q: ">" if Fraction(*p) > Fraction(*q) else "<"
    st = lambda p, q: f"{fr(*p)} {sym(p, q)} {fr(*q)}"
    good = [st(ys[0], ys[1]), st(ys[1], ys[2]), st(ys[0], ys[2])]
    bad = f"{fr(*ys[0])} {'<' if sym(ys[0], ys[1]) == '>' else '>'} {fr(*ys[1])}"
    return (f"للكسور {' ، '.join(fr(*y) for y in ys)} أيّ المقارنات الآتية خاطئة؟", bad, good, "عند تساوي المقامين أقارن البسوط مباشرة.")


def cmp_near1(r):
    ds = r.sample(range(6, 15), 4)
    xs = [(d - 1, d) for d in ds]
    big = max(xs, key=lambda x: Fraction(*x))
    return (f"أيّ الكسور الآتية أقرب إلى ١: {' ، '.join(fr(*x) for x in xs)}؟", fr(*big), [fr(*x) for x in xs if x != big], "كلّ كسرٍ ينقصه جزءٌ واحدٌ ليصير ١؛ الجزء الأصغر هو الأقرب.")


les("مقارنة الكسور", [
    "# من يأكل أكثر؟",
    "أكل سامر ٣/٨ من كعكة، وأكلت أخته ٥/٨ من كعكة مماثلة. من أكل أكثر؟",
    "المقامان متساويان (٨)، فنقارن البسطين: ٥ > ٣ ، إذن ٥/٨ > ٣/٨ وأخته أكلت أكثر.",
    "# القواعد الثلاث",
    "- مقاما الكسرين متساويان — الأكبر هو الذي بسطه أكبر. مثال: ٧/١٠ > ٤/١٠.",
    "- بسطا الكسرين متساويان — الأكبر هو الذي مقامه أصغر، لأن أجزاءه أكبر. مثال: ٣/٤ > ٣/٨.",
    "- مقاما الكسرين مختلفان — نوحّد المقامين أولاً ثم نقارن البسطين.",
    "# توحيد المقامين",
    "نحوّل أحد الكسرين إلى كسر مكافئ مقامه مثل مقام الكسر الآخر.",
    "- لمقارنة ١/٢ و٣/٨: نحوّل ١/٢ إلى ٤/٨ ثم نقارن ٤/٨ و٣/٨ فنجد ١/٢ > ٣/٨.",
    "- لمقارنة ٢/٣ و٥/٦: نحوّل ٢/٣ إلى ٤/٦ فنجد ٤/٦ < ٥/٦ أي ٢/٣ < ٥/٦.",
    "! الكسر الذي بسطه أكبر من مقامه أكبر من ١، والكسر الذي بسطه أصغر من مقامه أصغر من ١.",
    "@order: رتّب الكسور من الأصغر إلى الأكبر | ١/٨ | ١/٤ | ١/٢ | ٣/٤",
    "# أمثلة محلولة",
    "? أقارن ٣/٥ و٧/١٠. || نحوّل ٣/٥ إلى ٦/١٠، فنقارن ٦/١٠ و٧/١٠: ٦ < ٧ إذن ٣/٥ < ٧/١٠.",
    "? أرتّب ١/٢ و٣/٤ و٥/٨ تنازلياً. || بمقام ٨: ٤/٨ و٦/٨ و٥/٨، فالترتيب ٦/٨ > ٥/٨ > ٤/٨ أي ٣/٤ > ٥/٨ > ١/٢.",
], ["- أقارن ٣/٥ و٧/١٠ بالرمز المناسب.", "- أرتّب الكسور ١/٢ و٣/٤ و٥/٨ من الأكبر إلى الأصغر.", "- أيّ الكسرين أكبر: ٣/٤ أم ٣/٨؟ لماذا؟", "- أوحّد مقامي ٢/٣ و٥/٦."],
    [(0, cmp_same_den), (0, cmp_same_num), (0, cmp_unify), (0, cmp_improper),
     (1, cmp_true), (1, cmp_order), (1, cmp_story), (1, cmp_between),
     (2, cmp_min4), (2, cmp_maxnum), (2, cmp_near1), (2, cmp_false)])


# ===== الدرس ١١: جمع وطرح الكسور =====
def likeden(r, op):
    d = r.randint(5, 12)
    a, b = r.randint(1, d - 2), r.randint(1, d - 2)
    if op == "+":
        while a + b > d:
            a, b = r.randint(1, d - 2), r.randint(1, d - 2)
        return a, b, d, Fraction(a + b, d)
    a, b = max(a, b), min(a, b)
    if a == b:
        a += 1
    return a, b, d, Fraction(a - b, d)


def add_like(r):
    a, b, d, v = likeden(r, "+")
    return (f"{fr(a, d)} + {fr(b, d)} = ؟", F(v), [fr(a + b, 2 * d), fr(a * b, d), fr(a + b + 1, d), fr(a + b - 1, d)], "أجمع البسطين وأُبقي المقام كما هو.")


def sub_like(r):
    a, b, d, v = likeden(r, "-")
    return (f"{fr(a, d)} − {fr(b, d)} = ؟", F(v), [fr(a - b, 2 * d), fr(a + b, d) if a + b <= d else fr(a + b - d, d), fr(a - b + 1, d), fr(b, d)], "أطرح البسطين وأُبقي المقام كما هو.")


def like_rule(r):
    if r.random() < .5:
        return (f"عند جمع الكسرين {fr(*pf(r, (7, 9, 11)))} وكسر آخر مقامه مثله نجمع:", "البسطين ونُبقي المقام كما هو", ["المقامين ونُبقي البسط", "البسطين والمقامين معاً", "البسط مع المقام الثاني"], "المقام يدلّ على حجم الجزء ولا يتغيّر عند الجمع.")
    return (f"عند طرح الكسرين {fr(*pf(r, (7, 9, 11)))} وكسر آخر مقامه مثله نطرح:", "البسطين ونُبقي المقام كما هو", ["المقامين ونُبقي البسط", "البسطين والمقامين معاً", "البسط من المقام الثاني"], "المقام يدلّ على حجم الجزء ولا يتغيّر عند الطرح.")


def to_den(r):
    a, b = pf(r, (2, 3, 4, 5))
    k = r.randint(2, 5)
    return (f"أكتب {fr(a, b)} على صورة كسرٍ مقامه {ar(b * k)}:", fr(a * k, b * k), [fr(a + k, b * k), fr(a, b * k), fr(a * k, b), fr(a * k + 1, b * k)], "أضرب البسط والمقام في العدد نفسه حتى يصير المقام المطلوب.")


def unlike_add(r):
    b = r.choice([2, 3, 4, 5, 6])
    k = r.randint(2, 4)
    d = b * k
    for _ in range(100):
        a, c = r.randint(1, b - 1), r.randint(1, d - 1)
        if Fraction(a, b) + Fraction(c, d) < 1:
            break
    v = Fraction(a, b) + Fraction(c, d)
    return (f"أجد ناتج {fr(a, b)} + {fr(c, d)}", F(v), [fr(a + c, b + d), fr(a + c, d) if (a + c) != v * d else fr(a + c + 1, d), fr(a * k + c, b), fr(a + c, b)], "أوحّد المقامين أولاً ثم أجمع البسطين وأُبقي المقام.")


def unlike_sub(r):
    b = r.choice([2, 3, 4, 5, 6])
    k = r.randint(2, 4)
    d = b * k
    for _ in range(100):
        a, c = r.randint(1, b - 1), r.randint(1, d - 1)
        if Fraction(a, b) > Fraction(c, d):
            break
    v = Fraction(a, b) - Fraction(c, d)
    return (f"أجد ناتج {fr(a, b)} − {fr(c, d)}", F(v), [fr(abs(a - c), abs(b - d) or 1), fr(abs(a - c), d), fr(a * k + c, d), fr(abs(a * k - c) + 1, d)], "أوحّد المقامين أولاً ثم أطرح البسطين وأُبقي المقام.")


def frac_story(r):
    d = r.randint(6, 12)
    a, b = r.randint(1, d - 3), r.randint(1, d - 3)
    while a + b > d - 1:
        a, b = r.randint(1, d - 3), r.randint(1, d - 3)
    t = r.choice([("أكلت ليلى {a} من كعكة وأكل أخوها {b} منها. كم أكلا معاً من الكعكة؟", "+"), ("قطع سامر {a} من الطريق صباحاً و{b} منه مساءً. ما الجزء الذي قطعه في اليومين؟", "+")])
    v = Fraction(a + b, d)
    return (t[0].format(a=fr(a, d), b=fr(b, d)), F(v), [fr(a + b, 2 * d), fr(a - b if a > b else b - a, d), fr(a + b + 1, d), F(Fraction(a * b, d))], "الجمع: أجمع الجزأين معاً.")


def frac_miss(r):
    d = r.randint(6, 12)
    a, c = r.randint(1, d - 4), r.randint(3, d - 1)
    while c <= a:
        c = r.randint(a + 1, d - 1)
    return (f"ما الكسر الذي يجعل الجملة صحيحة: {fr(a, d)} + ؟ = {fr(c, d)}", F(Fraction(c - a, d)), [fr(c + a, d) if c + a < d else fr(c + a - d, d), fr(c - a, 2 * d), fr(c, d), fr(a, d)], "الكسر الناقص = الناتج − الكسر المعلوم.")


def three_terms(r):
    d = r.randint(8, 12)
    a, b = r.randint(2, 4), r.randint(2, 4)
    c = r.randint(1, a + b - 1)
    v = Fraction(a + b - c, d)
    return (f"أجد ناتج {fr(a, d)} + {fr(b, d)} − {fr(c, d)}", F(v), [fr(a + b + c, d), fr(a - b + c if a - b + c > 0 else a + c, d), fr(a + b - c, 3 * d), fr(a + b, d)], "أجمع أولاً ثم أطرح، والمقام يبقى كما هو.")


def complement(r):
    a, b = pf(r, (3, 4, 5, 6, 8, 10, 12))
    return (f"ما الكسر الذي نضيفه إلى {fr(a, b)} ليصبح الناتج ١ كاملاً؟", F(Fraction(b - a, b)), [fr(a, b), fr(b - a, 2 * b), fr(b - a + 1, b), fr(b + a, b)], "الواحد الصحيح = ب/ب، فأطرح البسط المعلوم من المقام.")


def left_road(r):
    d = r.randint(8, 12)
    a, b = r.randint(1, 3), r.randint(2, 4)
    return (f"قطع سامر {fr(a, d)} من الطريق صباحاً و{fr(b, d)} منه بعد الظهر. ما الجزء الذي بقي من الطريق؟", F(Fraction(d - a - b, d)), [fr(a + b, d), fr(d - a - b, 2 * d), fr(d - a, d), fr(abs(a - b), d)], "الطريق كلّه = د/د؛ أطرح منه الجزأين اللذين قُطعا.")


def err_add(r):
    a, b = r.sample(range(1, 6), 2)
    d = r.randint(7, 12)
    return (f"جمع خالد {fr(a, d)} + {fr(b, d)} فكتب {fr(a + b, 2 * d)}. ما الخطأ الذي وقع فيه؟", "جمع المقامين، والصواب أن يبقى المقام كما هو", ["جمع البسطين جمعاً خاطئاً", "لا خطأ في حلّه", "كان يجب أن يطرح البسطين"], "المقام لا يُجمع: الأجزاء من النوع نفسه، نعدّها فقط.")


les("جمع وطرح الكسور", [
    "# قطع الفطيرة",
    "قُسّمت فطيرة إلى ٨ قطع متساوية، أكل سامر ٣ قطع وأكلت أخته قطعتين. ما الجزء الذي أكلاه؟",
    "٣/٨ + ٢/٨ = ٥/٨ من الفطيرة.",
    "# المقامان متساويان",
    "- نجمع البسطين ونُبقي المقام كما هو: ٣/٨ + ٢/٨ = (٣ + ٢)/٨ = ٥/٨.",
    "- نطرح البسطين ونُبقي المقام كما هو: ٥/٨ − ٢/٨ = (٥ − ٢)/٨ = ٣/٨.",
    "! لا نجمع المقامين — المقام يدلّ على نوع الأجزاء ولا يتغيّر.",
    "# المقامان مختلفان",
    "نوحّد المقامين أولاً بكسرٍ مكافئ، ثم نجمع أو نطرح البسطين.",
    "- ١/٢ + ١/٤: نحوّل ١/٢ إلى ٢/٤ فيصير ٢/٤ + ١/٤ = ٣/٤.",
    "- ٥/٦ − ١/٣: نحوّل ١/٣ إلى ٢/٦ فيصير ٥/٦ − ٢/٦ = ٣/٦ = ١/٢.",
    "إذا صار الناتج كسراً يمكن تبسيطه نكتبه بأبسط صورة.",
    "@order: رتّب خطوات جمع ١/٢ + ١/٦ | ألاحظ أن المقامين مختلفان | أحوّل ١/٢ إلى ٣/٦ | أجمع البسطين ٣ + ١ = ٤ مع بقاء المقام ٦ | أبسّط ٤/٦ إلى ٢/٣",
    "? أجد ناتج ٣/٥ + ١/١٠. || نحوّل ٣/٥ إلى ٦/١٠، فيصير ٦/١٠ + ١/١٠ = ٧/١٠.",
    "? أكل أحمد ١/٣ من الكعكة وأكلت أمّه ١/٦ منها. كم أكلا معاً؟ || نحوّل ١/٣ إلى ٢/٦، فنجمع ٢/٦ + ١/٦ = ٣/٦ = ١/٢ من الكعكة.",
    "? أجد ناتج ٧/٨ − ٣/٤. || نحوّل ٣/٤ إلى ٦/٨، فيصير ٧/٨ − ٦/٨ = ١/٨.",
], ["- أجد ناتج ٣/٨ + ٢/٨.", "- أجد ناتج ٥/٦ − ١/٣ بأبسط صورة.", "- لماذا لا نجمع المقامين؟", "- أجد ناتج ٣/٥ + ١/١٠."],
    [(0, add_like), (0, sub_like), (0, like_rule), (0, to_den),
     (1, unlike_add), (1, unlike_sub), (1, frac_story), (1, frac_miss),
     (2, three_terms), (2, complement), (2, left_road), (2, err_add)])


# ===== الدرس ١٢: العدد الكسري =====
def mixed_data(r):
    b = r.choice([2, 3, 4, 5, 6, 8])
    a = r.randint(1, b - 1)
    w = r.randint(1, 5)
    return w, a, b


def m2i(r):
    w, a, b = mixed_data(r)
    n = w * b + a
    return (f"أحوّل العدد الكسري {mix(w, a, b)} إلى كسر غير حقيقي:", fr(n, b), [fr(w + a, b), fr(w * a + b, b), fr(n, w), fr(n + b, b)], "أضرب العدد الصحيح في المقام وأضيف البسط، والمقام يبقى كما هو.")


def i2m(r):
    w, a, b = mixed_data(r)
    return (f"أحوّل الكسر {fr(w * b + a, b)} إلى عدد كسري:", mix(w, a, b), [mix(w + 1, a, b), mix(w, b - a, b), mix(a, w, b) if a < b else mix(w, a, b + 1), mix(w - 1 if w > 1 else w + 2, a, b)], "أقسم البسط على المقام: الناتج هو العدد الصحيح، والباقي هو بسط الكسر.")


def improper_which(r):
    xs = []
    for _ in range(3):
        b = r.randint(3, 9)
        xs.append((r.randint(1, b - 1), b))
    b = r.randint(3, 9)
    imp = (r.randint(b + 1, 2 * b), b)
    xs.append(imp)
    r.shuffle(xs)
    return (f"أيّ الكسور الآتية كسر غير حقيقي: {' ، '.join(fr(*x) for x in xs)}؟", fr(*imp), [fr(*x) for x in xs if x != imp], "الكسر غير الحقيقي بسطه أكبر من مقامه أو يساويه.")


def mixed_parts(r):
    w, a, b = mixed_data(r)
    return (f"العدد الكسري {mix(w, a, b)} يتكوّن من:", f"عدد صحيح {ar(w)} وكسر حقيقي {fr(a, b)}", [f"عدد صحيح {ar(a)} وكسر حقيقي {fr(w, b)}", f"عدد صحيح {ar(b)} وكسر حقيقي {fr(a, w)}", f"كسرين حقيقيين {fr(w, b)} و{fr(a, b)}"], "العدد الكسري = عدد صحيح + كسر حقيقي.")


def mixed_max(r):
    xs = []
    ws = r.sample(range(1, 7), 4)
    for w in ws:
        b = r.choice([3, 4, 5, 6])
        xs.append((w, r.randint(1, b - 1), b))
    big = r.random() < .5
    t = max(xs) if big else min(xs)
    return (f"أيّ الأعداد الآتية هو الأ{'كبر' if big else 'صغر'}: {' ، '.join(mix(*x) for x in xs)}؟", mix(*t), [mix(*x) for x in xs if x != t], "أقارن العدد الصحيح أولاً: الأكبر عدداً صحيحاً هو الأكبر.")


def mixed_story(r):
    w, a, b = mixed_data(r)
    n = w * b + a
    return (f"تحتاج وصفة حلوى إلى {fr(n, b)} كوب من الطحين. كم كوباً تحتاج بالعدد الكسري؟", mix(w, a, b), [mix(w + 1, a, b), mix(a, w, b) if a <= b else mix(w, a, b), mix(w, b - a, b), mix(w - 1 if w > 1 else w + 2, a, b)], "أقسم البسط على المقام لأجد العدد الصحيح والباقي.")


def same_val(r):
    w, a, b = mixed_data(r)
    n = w * b + a
    return (f"أيّ الأعداد الكسرية الآتية يساوي {fr(n, b)}؟", mix(w, a, b), [mix(w, b - a, b), mix(a, w, b) if a <= b else mix(w, a, b), mix(w + 1, a, b), mix(w - 1 if w > 1 else w + 2, a, b)], "أحوّل كلّ خيارٍ إلى كسرٍ غير حقيقي وأقارنه بالمعطى.")


def between_ints(r):
    w, a, b = mixed_data(r)
    return (f"العدد {mix(w, a, b)} يقع على خط الأعداد بين العددين الصحيحين:", f"{ar(w)} و{ar(w + 1)}", [f"{ar(w - 1)} و{ar(w)}", f"{ar(w + 1)} و{ar(w + 2)}", f"{ar(a)} و{ar(a + 1)}"], "العدد الصحيح في العدد الكسري هو الحدّ الأدنى.")


def missing_num(r):
    w, a, b = mixed_data(r)
    return (f"إذا كان {mix(w, a, b)} = ؟/{ar(b)} فما قيمة الرقم الناقص؟", ar(w * b + a), [ar(w + a), ar(w * a + b), ar(w * b), ar(w * b + a + b)], "الرقم الناقص = العدد الصحيح × المقام + البسط.")


def whole2frac(r):
    w, d = r.randint(2, 9), r.randint(2, 6)
    return (f"أكتب العدد الصحيح {ar(w)} على صورة كسر مقامه {ar(d)}:", fr(w * d, d), [fr(w + d, d), fr(w, d), fr(d, w), fr(w * d + 1, d)], "العدد الصحيح = عددٌ مضروب في المقام فوق المقام.")


def mixed_vs_improper(r):
    xs = []
    for _ in range(2):
        b = r.randint(3, 6)
        xs.append(("m", (r.randint(1, 4), r.randint(1, b - 1), b)))
    for _ in range(2):
        b = r.randint(3, 6)
        xs.append(("i", (r.randint(b + 2, 5 * b), b)))
    val = lambda x: Fraction(x[1][0] * x[1][2] + x[1][1], x[1][2]) if x[0] == "m" else Fraction(*x[1])
    vs = [val(x) for x in xs]
    if len(set(vs)) < 4:
        return mixed_vs_improper(r)
    t = xs[vs.index(max(vs))]
    s = lambda x: mix(*x[1]) if x[0] == "m" else fr(*x[1])
    return (f"أكبر الأعداد الآتية: {' ، '.join(s(x) for x in xs)} هو:", s(t), [s(x) for x in xs if x != t], "أحوّل الجميع إلى كسور غير حقيقية أو إلى أعداد كسرية قبل المقارنة.")


les("العدد الكسري", [
    "# أكثر من واحد كامل",
    "أكل سامر قطعتين من فطيرتين، كل فطيرة مقسّمة إلى ٤ قطع، بعد أن أكل فطيرةً كاملة وقطعة من الثانية. كم أكل؟",
    "الفطيرة الكاملة = ٤/٤، ومع قطعة من الثانية ١/٤ يصير المجموع ٥/٤ فطيرة.",
    "# الكسر غير الحقيقي والعدد الكسري",
    "- الكسر الحقيقي: بسطه أصغر من مقامه، مثل ٣/٤، وهو أصغر من ١.",
    "- الكسر غير الحقيقي: بسطه أكبر من مقامه أو يساويه، مثل ٥/٤، وهو أكبر من ١ أو يساويه.",
    "- العدد الكسري: عدد صحيح وكسر حقيقي معاً، مثل ١ و١/٤ (يُقرأ واحد وربع).",
    "# من كسر غير حقيقي إلى عدد كسري",
    "نقسم البسط على المقام: ناتج القسمة هو العدد الصحيح والباقي هو بسط الكسر الحقيقي، والمقام يبقى.",
    "- ١٧/٥: ١٧ ÷ ٥ = ٣ والباقي ٢، فهو ٣ و٢/٥.",
    "# من عدد كسري إلى كسر غير حقيقي",
    "نضرب العدد الصحيح في المقام ونضيف البسط، والمقام يبقى.",
    "- ٢ و١/٤ = (٢ × ٤ + ١)/٤ = ٩/٤.",
    "! نقارن عددين كسريين بمقارنة العدد الصحيح أولاً، فإن تساويا نقارن الكسرين الحقيقيين.",
    "# أمثلة محلولة",
    "? أحوّل ٢٣/٦ إلى عدد كسري. || ٢٣ ÷ ٦ = ٣ والباقي ٥، فهو ٣ و٥/٦.",
    "? أحوّل ٤ و٣/٥ إلى كسر غير حقيقي. || ٤ × ٥ + ٣ = ٢٣، فهو ٢٣/٥.",
], ["- أحوّل ١٧/٥ إلى عدد كسري.", "- أحوّل ٢ و١/٤ إلى كسر غير حقيقي.", "- أيّ العددين أكبر: ٣ و١/٢ أم ٢ و٩/١٠؟", "- أمثّل ١ و١/٤ على خط الأعداد."],
    [(0, m2i), (0, i2m), (0, improper_which), (0, mixed_parts),
     (1, mixed_max), (1, mixed_story), (1, same_val), (1, between_ints),
     (2, missing_num), (2, whole2frac), (2, mixed_vs_improper), (2, lambda r: (lambda w, a, b: (f"قطع سامر {fr(w * b + a, b)} كم من الطريق. بين أيّ عددين صحيحين تقع هذه المسافة؟", f"{ar(w)} و{ar(w + 1)}", [f"{ar(w + 1)} و{ar(w + 2)}", f"{ar(w - 1)} و{ar(w)}", f"{ar(a)} و{ar(a + 1)}"], "أحوّل الكسر إلى عدد كسري لأعرف العدد الصحيح."))(*mixed_data(r)))])


# ===== الدرس ١٣: الجمع والطرح على الأعداد الكسرية =====
def md(r, d=None):
    d = d or r.choice([3, 4, 5, 6, 8])
    return d


def madd(r, regroup):
    d = md(r)
    for _ in range(200):
        w1, w2 = r.randint(1, 6), r.randint(1, 6)
        a, c = r.randint(1, d - 1), r.randint(1, d - 1)
        if (a + c >= d) == regroup:
            return w1, a, w2, c, d


def add_mixed(regroup, fmt):
    def m(r):
        w1, a, w2, c, d = madd(r, regroup)
        v = Fraction(w1 * d + a, d) + Fraction(w2 * d + c, d)
        w = w1 + w2 + (1 if a + c >= d else 0)
        s = (a + c) % d if a + c >= d else a + c
        ws = [mix(w1 + w2, a + c, d) if a + c < d else mix(w1 + w2, a + c, d), mix(w, (a + c) % d + 1 if (a + c) % d + 1 < d else 1, d), mix(w1 + w2 + 1, a + c, d) if a + c < d else mix(w1 + w2, (a + c) % d, d), mix(w - 1 if w > 2 else w + 2, s if s else 1, d)]
        return (fmt.format(mix(w1, a, d), mix(w2, c, d)), F(v), ws, "أجمع الأعداد الصحيحة معاً والكسور معاً؛ فإن صار مجموع الكسور ١ أو أكثر أحوّله وأضيف الصحيح إلى الناتج.")
    return m


def sub_mixed(borrow, fmt):
    def m(r):
        d = md(r)
        for _ in range(200):
            w1, w2 = r.randint(3, 8), r.randint(1, 2)
            a, c = r.randint(1, d - 1), r.randint(1, d - 1)
            if (a < c) == borrow and a != c:
                break
        v = Fraction(w1 * d + a, d) - Fraction(w2 * d + c, d)
        ws = [mix(w1 - w2, abs(a - c), d) if a != c else ar(w1 - w2), mix(w1 - w2 + 1, abs(a - c), d), mix(w1 - w2, a + c if a + c < d else a, d), mix(w1 - w2 - 1 if w1 - w2 > 1 else 1, abs(a - c), d)]
        return (fmt.format(mix(w1, a, d), mix(w2, c, d)), F(v), ws, "أطرح العددين الصحيحين ثم الكسرين؛ وإن كان الكسر المطروح منه أصغر أستلف ١ من العدد الصحيح وأحوّله إلى كسر.")
    return m


def mix_story_add(r):
    w1, a, w2, c, d = madd(r, r.random() < .5)
    v = Fraction(w1 * d + a, d) + Fraction(w2 * d + c, d)
    t = r.choice(["اشترى سامر قماشاً طوله {x} م، ثم اشترى {y} م أخرى. كم مترًا اشترى في المجموع؟", "قطعت سلمى {x} كم صباحاً و{y} كم مساءً. كم كيلومتراً قطعت؟", "تحتاج وصفة {x} كوباً من السكر ووصفة أخرى {y} كوباً. كم كوباً تحتاج الوصفتان؟"])
    return (t.format(x=mix(w1, a, d), y=mix(w2, c, d)), F(v), [mix(w1 + w2, a + c, d) if a + c < d else mix(w1 + w2, (a + c) % d, d), F(v + 1), F(v - 1), mix(w1, c, d)], "أجمع الجزأين: الصحيح مع الصحيح والكسر مع الكسر.")


def mix_story_sub(r):
    d = md(r)
    for _ in range(200):
        w1, w2 = r.randint(3, 8), r.randint(1, 2)
        a, c = r.randint(1, d - 1), r.randint(1, d - 1)
        if a != c:
            break
    v = Fraction(w1 * d + a, d) - Fraction(w2 * d + c, d)
    t = r.choice(["كان طول حبلٍ {x} م، فقصّ منه {y} م. كم بقي من الحبل؟", "في خزّانٍ {x} لتراً، استُعمل منها {y} لتراً. كم لتراً بقي؟"])
    return (t.format(x=mix(w1, a, d), y=mix(w2, c, d)), F(v), [F(v + 1), F(v - 1) if v > 1 else F(v + 2), mix(w1 - w2, abs(a - c), d) if a > c else mix(w1 - w2, a + c, d) if a + c < d else mix(w1 - w2, c, d), F(Fraction(w1 * d + a, d) + Fraction(w2 * d + c, d))], "أطرح الطول المقصوص من الطول الكلّي.")


def mix_miss(r):
    d = md(r)
    w1, w2 = r.randint(1, 4), r.randint(1, 4)
    a, c = r.randint(1, d - 2), r.randint(1, d - 2)
    while a + c >= d:
        a, c = r.randint(1, d - 2), r.randint(1, d - 2)
    s = mix(w1 + w2, a + c, d)
    return (f"ما العدد الذي يجعل الجملة صحيحة: {mix(w1, a, d)} + ؟ = {s}", mix(w2, c, d), [mix(w1 + w2, c, d), mix(w2, a, d), mix(w2 + 1, c, d), mix(w1, c, d)], "العدد الناقص = المجموع − العدد المعلوم.")


def mix_two(r):
    d = md(r)
    w1, w2, w3 = r.randint(2, 5), r.randint(1, 3), r.randint(1, 2)
    a, c, e = (r.randint(1, d - 1) for _ in range(3))
    v = Fraction(w1 * d + a, d) + Fraction(w2 * d + c, d) - Fraction(w3 * d + e, d)
    if v <= 0:
        return mix_two(r)
    return (f"أجد ناتج {mix(w1, a, d)} + {mix(w2, c, d)} − {mix(w3, e, d)}", F(v), [F(v + 1), F(v - 1) if v > 1 else F(v + 2), F(Fraction(w1 * d + a, d) + Fraction(w2 * d + c, d) + Fraction(w3 * d + e, d)), F(Fraction(w1 * d + a, d) - Fraction(w2 * d + c, d) if Fraction(w1 * d + a, d) > Fraction(w2 * d + c, d) else v + 2)], "أجمع أولاً ثم أطرح من الناتج.")


def mix_diff(r):
    d = md(r)
    w1, w2 = r.randint(3, 6), r.randint(1, 2)
    a, c = r.randint(1, d - 1), r.randint(1, d - 1)
    while a == c:
        c = r.randint(1, d - 1)
    v = Fraction(w1 * d + a, d) - Fraction(w2 * d + c, d)
    return (f"طول عود الخيزران الأول {mix(w1, a, d)} م وطول الثاني {mix(w2, c, d)} م. كم يزيد طول الأول على الثاني؟", F(v), [F(v + 1), F(v - 1) if v > 1 else F(v + 2), F(Fraction(w1 * d + a, d) + Fraction(w2 * d + c, d)), mix(w1 - w2, abs(a - c), d) if a < c else F(v + Fraction(1, d))], "أطرح الأصغر من الأكبر.")


def mix_err(r):
    d = md(r)
    w1, w2 = r.randint(1, 4), r.randint(1, 4)
    a, c = r.randint(2, d - 1), r.randint(2, d - 1)
    while a + c < d:
        a, c = r.randint(2, d - 1), r.randint(2, d - 1)
    return (f"جمع أحمد {mix(w1, a, d)} + {mix(w2, c, d)} فكتب {mix(w1 + w2, a + c, d)}. ما الخطأ؟", "مجموع الكسرين ١ أو أكثر، فيجب تحويله وإضافة ١ إلى الصحيح", ["جمع المقامين", "لا خطأ في حلّه", "كان يجب ضرب الصحيحين"], "إذا بلغ مجموع الكسور مقامه أو زاد فإنه يساوي ١ أو أكثر.")


def mix_tot(r):
    d = md(r)
    a, c = r.randint(1, d - 1), r.randint(1, d - 1)
    w = r.randint(2, 6)
    v = Fraction(w * d + a, d) - Fraction(c, d)
    return (f"كان عند تاجرٍ {mix(w, a, d)} كغ من التمر، فباع {fr(c, d)} كغ منه. كم كيلوغراماً بقي؟", F(v), [F(v + 1) if v + 1 != Fraction(w * d + a, d) else F(v + 2), F(Fraction(w * d + a + c, d)), mix(w, abs(a - c), d) if a != c else F(v + Fraction(1, 7)), mix(w - 1, a, d)], "أطرح الكسر من العدد الكسري.")


les("الجمع والطرح على الأعداد الكسرية", [
    "# ضيافة القهوة",
    "اشترى أبو سامر ٢ و١/٤ كغ من البن في الأسبوع الأول، و١ و٢/٤ كغ في الأسبوع الثاني. كم كيلوغراماً اشترى؟",
    "نجمع الأعداد الصحيحة: ٢ + ١ = ٣، ثم الكسور: ١/٤ + ٢/٤ = ٣/٤، فالمجموع ٣ و٣/٤ كغ.",
    "# الجمع",
    "- نجمع الأعداد الصحيحة معاً ثم الكسور معاً (بعد توحيد المقامات).",
    "- إذا كان مجموع الكسور ١ أو أكثر نحوّله إلى عدد كسري ونضيف جزأه الصحيح: ١ و٣/٥ + ٢ و٤/٥ = ٣ و٧/٥ = ٤ و٢/٥.",
    "# الطرح",
    "- نطرح الأعداد الصحيحة ثم الكسور: ٥ و٣/٤ − ٢ و١/٤ = ٣ و٢/٤ = ٣ و١/٢.",
    "- إذا كان الكسر في المطروح منه أصغر نستلف ١ من العدد الصحيح ونحوّله إلى كسر: ٤ و١/٥ − ١ و٣/٥ = ٣ و٦/٥ − ١ و٣/٥ = ٢ و٣/٥.",
    "! ١ = ٥/٥ عندما يكون المقام ٥، فالاستلاف يعطينا ٥ أجزاء إضافية.",
    "# التحقق",
    "نتحقق من الطرح بالجمع: ٢ و٣/٥ + ١ و٣/٥ = ٣ و٦/٥ = ٤ و١/٥ ✓",
    "@order: رتّب خطوات ٣ و١/٥ − ١ و٣/٥ | الكسر ١/٥ أصغر من ٣/٥ فنستلف ١ من ٣ | نحوّل ٣ و١/٥ إلى ٢ و٦/٥ | نطرح الكسرين ٦/٥ − ٣/٥ = ٣/٥ | نطرح الصحيحين ٢ − ١ = ١ فالناتج ١ و٣/٥",
    "? أجد ناتج ٢ و٣/٤ + ١ و٢/٤. || الصحيحان: ٣، الكسران: ٣/٤ + ٢/٤ = ٥/٤ = ١ و١/٤، فالمجموع ٤ و١/٤.",
    "? أجد ناتج ٥ − ١ و٢/٣. || نكتب ٥ = ٤ و٣/٣ فنطرح: ٤ و٣/٣ − ١ و٢/٣ = ٣ و١/٣.",
], ["- أجد ناتج ٢ و١/٤ + ١ و٢/٤.", "- أجد ناتج ٣ و١/٥ − ١ و٣/٥.", "- متى نستلف في طرح الأعداد الكسرية؟", "- أجد ناتج ١ و٣/٥ + ٢ و٤/٥."],
    [(0, add_mixed(False, "أجد ناتج {} + {}")), (0, sub_mixed(False, "أجد ناتج {} − {}")), (0, add_mixed(True, "{} + {} = ؟")), (0, sub_mixed(True, "{} − {} = ؟")),
     (1, mix_story_add), (1, mix_story_sub), (1, mix_miss), (1, mix_diff),
     (2, mix_two), (2, mix_err), (2, mix_tot), (2, lambda r: add_mixed(True, "اجمع {} إلى {} (المجموع هو):")(r))])
