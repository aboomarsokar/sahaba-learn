from nums import *

TITLE, ICON, SYM = "الضرب والقسمة على عدد من منزلتين", "alg", "×"
LES = []
ITEMS = ["كتاباً", "قلماً", "كرةً", "تفاحةً", "برتقالةً", "كرّاسةً", "ورقةً", "بطاقةً"]


def les(t, e, q, mk):
    LES.append({"t": t, "e": e, "q": q, "mk": mk})


def wrongs_mul(a, b):
    p = a * b
    t, o = b // 10, b % 10
    ws = [p + 10, p - 10, p + 100, p - 100, a * o + a * t, a * o + a * t * 10 + 10, a * (b + 1), a * (b - 1), p + a, p - a]
    seen = []
    for w in ws:
        if w > 0 and w != p and N(w) not in seen:
            seen.append(N(w))
    return seen


def mul_direct(lo_a, hi_a, lo_b, hi_b, fmt="{} × {} = ؟"):
    def m(r):
        a, b = r.randint(lo_a, hi_a), r.randint(lo_b, hi_b)
        return (fmt.format(N(a), N(b)), N(a * b), wrongs_mul(a, b), "أضرب في الآحاد ثم في العشرات (بإزاحة منزلة) ثم أجمع الناتجين.")
    return m


def mul_tens(r):
    a = r.randint(12, 99)
    t = r.randint(2, 9) * 10
    return (f"ناتج ضرب {ar(a)} في {ar(t)} يساوي:", N(a * t), [N(a * t // 10), N(a * t * 10), N(a * (t // 10) + 10), N(a * t + 10)], "أضرب في العدد ثم أضيف صفراً.")


def mul_partial(r):
    a, b = r.randint(12, 99), r.randint(12, 99)
    return (f"في ضرب {ar(a)} × {ar(b)} عمودياً حاصل ضرب {ar(a)} في {ar(b % 10)} يساوي:", N(a * (b % 10)), [N(a * (b // 10)), N(a * (b // 10) * 10), N(a * b), N(a * (b % 10) + 10)], "أضرب العدد الأول في رقم آحاد العدد الثاني.")


def mul_partial_t(r):
    a, b = r.randint(12, 99), r.randint(12, 99)
    return (f"في ضرب {ar(a)} × {ar(b)} عمودياً حاصل ضرب {ar(a)} في {ar(b - b % 10)} (عشرات العدد الثاني) يساوي:", N(a * (b - b % 10)), [N(a * (b // 10)), N(a * b), N(a * (b % 10)), N(a * (b - b % 10) + 10)], "أضرب العدد في عشرات العدد الثاني وأضيف صفراً.")


def mul_word(r):
    a, b = r.randint(12, 48), r.randint(12, 40)
    it = r.choice(ITEMS)
    return (f"اشترى مدرسٌ {ar(a)} صندوقاً، في كلّ صندوقٍ {ar(b)} {it}. فعدد {it} كلّها:", N(a * b), wrongs_mul(a, b), "أضرب عدد الصناديق في عدد ما في الصندوق الواحد.")


def mul_est(r):
    a, b = r.randint(21, 79), r.randint(21, 79)
    ea, eb = round(a, -1), round(b, -1)
    est = ea * eb
    return (f"أقدّر ناتج {ar(a)} × {ar(b)} بتقريب كلّ عددٍ إلى أقرب عشرة:", N(est), [N(est + 100), N(est - 100), N(est * 10), N(est + 10)], "أقرّب كلّ عددٍ إلى أقرب ١٠ ثم أضرب.")


def mul_missing(r):
    a, b = r.randint(12, 49), r.randint(12, 49)
    return (f"{ar(a)} × ✱ = {N(a * b)}. فالعدد المجهول:", ar(b), [ar(b + 1), ar(b - 1), ar(b + 10), ar(b - 10)], "أقسم الناتج على العدد المعلوم.")


def mul_compare(r):
    a, b = r.randint(12, 40), r.randint(12, 40)
    c = r.randint(12, 40)
    while c == b:
        c = r.randint(12, 40)
    sign = ">" if a * b > a * c else "<"
    return (f"أضع الإشارة المناسبة: {ar(a)} × {ar(b)} ◻ {ar(a)} × {ar(c)}", sign, [">" if sign == "<" else "<", "=", "≈"], "المقارنة بين العددين الثانيين تكفي لأن العدد الأول واحد.")


def mul_double(r):
    a = r.randint(12, 49)
    return (f"إذا كان {ar(a)} × ٢٥ = {N(a * 25)} فإن {ar(a)} × ٥٠ يساوي:", N(a * 50), [N(a * 25 + a), N(a * 100), N(a * 25 * 25), N(a * 50 + 25)], "٥٠ ضعف ٢٥، فالناتج يتضاعف.")


def mul_area(r):
    a, b = r.randint(12, 45), r.randint(12, 45)
    return (f"قاعة مستطيلة طولها {ar(a)} متراً وعرضها {ar(b)} متراً. مساحتها بالمتر المربع:", N(a * b), wrongs_mul(a, b), "المساحة = الطول × العرض.")


def mul_more(r):
    a, b = r.randint(12, 40), r.randint(12, 40)
    k = r.randint(3, 9)
    return (f"إذا زاد أحد العاملين في {ar(a)} × {ar(b)} بمقدار {ar(k)} (العدد الثاني يصبح {ar(b + k)}) فكم يزيد الناتج؟", N(a * k), [N(b * k), N(a * (b + k)), N(k * k), N(a + k)], "الزيادة = العدد الأول × الزيادة في العدد الثاني.")


def mul_years(r):
    a, b = r.randint(12, 30), r.randint(12, 30)
    return (f"يقطع قطارٌ {ar(a)} كيلومتراً في الساعة الواحدة، فكم كيلومتراً يقطع في {ar(b)} ساعة بالسرعة نفسها؟", N(a * b), wrongs_mul(a, b), "المسافة = السرعة × الزمن.")


les("ضرب عدد من منزلتين في عدد من منزلتين", [
    "# الضرب العمودي",
    "لضرب ٣٤ × ٢٦ نكتب العددين فوق بعضهما ونضرب بخطوتين.",
    "- نضرب ٣٤ في آحاد العدد الثاني (٦): ٣٤ × ٦ = ٢٠٤.",
    "- نضرب ٣٤ في عشرات العدد الثاني (٢٠): ٣٤ × ٢٠ = ٦٨٠ (نكتب صفراً ثم نضرب في ٢).",
    "- نجمع الناتجين — ٢٠٤ + ٦٨٠ = ٨٨٤.",
    "! لا ننسى الصفر (أو إزاحة المنزلة) عند الضرب في العشرات.",
    "# التقدير",
    "نقرّب العددين إلى أقرب عشرة لنتأكد من معقولية الناتج: ٣٤ ≈ ٣٠ و٢٦ ≈ ٣٠ ، فالناتج قريبٌ من ٩٠٠.",
    "# مسائل",
    "- ثمن الكتاب ١٢ شيكلاً، فثمن ٢٥ كتاباً = ١٢ × ٢٥ = ٣٠٠ شيكل.",
    "- مساحة الغرفة = الطول × العرض.",
    "? أجد ١٤ × ٢٣ || ١٤ × ٣ = ٤٢ و١٤ × ٢٠ = ٢٨٠ والمجموع ٣٢٢.",
    "? أقدّر ٤٨ × ٣١ || ٥٠ × ٣٠ = ١٥٠٠ تقريباً.",
], ["- أضرب عدداً من منزلتين في عددٍ من منزلتين عمودياً.", "- أقدّر الناتج بالتقريب إلى أقرب عشرة.", "- أحلّ مسائل ضربٍ حياتية."],
    [(0, mul_direct(12, 29, 12, 29)), (0, mul_tens), (0, mul_partial), (0, mul_double),
     (1, mul_direct(23, 59, 23, 59, "ما ناتج {} × {}؟")), (1, mul_est), (1, mul_word), (1, mul_partial_t),
     (2, mul_missing), (2, mul_area), (2, mul_compare), (2, mul_more)])


# ===== ٢٥: ٣ منازل × ٢ =====
def mul3(lo_b, hi_b, fmt="أجد حاصل ضرب {} في {}:"):
    def m(r):
        a, b = r.randint(101, 999), r.randint(lo_b, hi_b)
        return (fmt.format(N(a), ar(b)), N(a * b), wrongs_mul(a, b), "أضرب العدد في الآحاد ثم في العشرات (مع إزاحة منزلة) وأجمع.")
    return m


def mul3_est(r):
    a, b = r.randint(120, 899), r.randint(21, 79)
    est = round(a, -2) * round(b, -1)
    return (f"أقدّر ناتج {N(a)} × {ar(b)} بتقريب الأول إلى أقرب مئة والثاني إلى أقرب عشرة:", N(est), [N(est + 1000), N(est - 1000), N(est * 10), N(est + 100)], "أقرّب ثم أضرب.")


def mul3_word(r):
    a, b = r.randint(120, 480), r.randint(12, 35)
    it = r.choice(ITEMS)
    return (f"في مخزنٍ {ar(b)} رفّاً، على كلّ رفٍّ {ar(a)} {it}. فعدد {it} في المخزن:", N(a * b), wrongs_mul(a, b), "أضرب عدد الرفوف في عدد ما على الرف.")


def mul3_partial(r):
    a, b = r.randint(120, 899), r.randint(21, 79)
    return (f"في ضرب {ar(a)} × {ar(b)} عمودياً حاصل ضرب {ar(a)} في {ar(b % 10)} يساوي:", N(a * (b % 10)), [N(a * (b // 10)), N(a * (b // 10) * 10), N(a * b), N(a * (b % 10) + 100)], "أضرب العدد الأول في رقم آحاد العدد الثاني.")


def mul3_hundred(r):
    a = r.randint(12, 99)
    t = r.randint(2, 9) * 100
    return (f"ناتج ضرب {ar(a)} في {ar(t)} يساوي:", N(a * t), [N(a * t // 10), N(a * t * 10), N(a * (t // 100) + 100), N(a * t + 100)], "أضرب في العدد ثم أضيف صفرين.")


def mul3_miss(r):
    a, b = r.randint(110, 480), r.randint(12, 35)
    return (f"{ar(a)} × ✱ = {N(a * b)}. فالعدد المجهول:", ar(b), [ar(b + 1), ar(b - 1), ar(b + 10), ar(b - 10)], "أقسم الناتج على العدد المعلوم.")


def mul3_dist(r):
    a, b = r.randint(110, 499), r.randint(12, 49)
    t, o = b // 10 * 10, b % 10
    return (f"{ar(a)} × {ar(b)} = {ar(a)} × {ar(t)} + {ar(a)} × {ar(o)} = ؟", N(a * b), wrongs_mul(a, b), "أحسب كل ضربٍ على حدة ثم أجمع.")


def mul3_more(r):
    a, b = r.randint(110, 450), r.randint(12, 40)
    return (f"وزّعت مؤسسةٌ على كلّ قريةٍ من {ar(b)} قريةً {ar(a)} طرداً. فعدد الطرود كلّها:", N(a * b), wrongs_mul(a, b), "أضرب عدد الطرود لكل قريةٍ في عدد القرى.")


def mul3_diff(r):
    a, b = r.randint(110, 450), r.randint(12, 30)
    c = r.randint(2, 9)
    return (f"كم يزيد {ar(a)} × {ar(b + c)} على {ar(a)} × {ar(b)}؟", N(a * c), [N(a * (b + c)), N(b * c), N(c * c * a), N(a * c + a)], "الفرق = العدد الأول × الفرق بين العددين الثانيين.")


def mul3_ends(r):
    a, b = r.randint(110, 999), r.randint(12, 79)
    return (f"رقم آحاد ناتج {ar(a)} × {ar(b)} هو:", ar(a * b % 10), [ar((a * b % 10 + k) % 10) for k in (1, 2, 3, 4)], "أضرب آحاد العددين وأنظر إلى آحاد الناتج.")


def mul3_ab(r):
    a, b = r.randint(110, 450), r.randint(12, 40)
    return (f"{ar(a)} × {ar(b)} يساوي {ar(b)} × ؟", ar(a), [ar(a + 1), ar(a - 1), ar(a + 10), ar(a - 10)], "ترتيب العاملين لا يغيّر الناتج.")


les("ضرب عدد من ثلاث منازل في عدد من منزلتين", [
    "# خطوات الضرب",
    "لضرب ٣١٥ × ٢٤:",
    "- ٣١٥ × ٤ = ١٢٦٠.",
    "- ٣١٥ × ٢٠ = ٦٣٠٠ (نكتب صفراً ثم نضرب ٣١٥ × ٢ = ٦٣٠).",
    "- المجموع — ١٢٦٠ + ٦٣٠٠ = ٧٥٦٠.",
    "! نبدأ دائماً من الآحاد، ونحمل عند الحاجة، ثم نجمع الناتجين.",
    "# التقدير",
    "٣١٥ ≈ ٣٠٠ و٢٤ ≈ ٢٠ فالناتج قريبٌ من ٦٠٠٠، وهذا يتّفق مع ٧٥٦٠ تقريباً.",
    "# حيل",
    "- الضرب في ١٠٠ يضيف صفرين: ٤٥ × ١٠٠ = ٤٥٠٠.",
    "- الضرب في ٢٠ = الضرب في ٢ ثم إضافة صفر.",
    "# مسائل",
    "- مصنعٌ ينتج ٢٣٥ علبةً في اليوم، فكم علبةً ينتج في ٣٠ يوماً؟ ٢٣٥ × ٣٠ = ٧٠٥٠.",
    "? أجد ١٢٠ × ١٥ || ١٢٠ × ٥ = ٦٠٠ و١٢٠ × ١٠ = ١٢٠٠ والمجموع ١٨٠٠.",
    "? ما رقم آحاد ٣٤٧ × ٢٣؟ || ٧ × ٣ = ٢١ فالآحاد ١.",
], ["- أضرب عدداً من ٣ منازل في عددٍ من منزلتين.", "- أقدّر الناتج بالتقريب.", "- أحلّ مسائل بالضرب."],
    [(0, mul3(11, 29)), (0, mul3_hundred), (0, mul3_partial), (0, mul3_ab),
     (1, mul3(21, 59, "ما ناتج {} × {}؟")), (1, mul3_est), (1, mul3_word), (1, mul3_more),
     (2, mul3_dist), (2, mul3_miss), (2, mul3_diff), (2, mul3_ends)])


# ===== ٢٦ / ٢٧ القسمة =====
def wrongs_div(q, d, rem=0):
    ws = [q + 1, q - 1, q + 10, q - 10, q * 10, q // 10 if q >= 10 else q + 2, q + 2, q + d]
    seen = []
    for w in ws:
        if w > 0 and w != q and ar(w) not in seen:
            seen.append(ar(w))
    return seen


def div_exact(dlo, dhi, qlo, qhi, fmt="{} ÷ {} = ؟"):
    def m(r):
        d, q = r.randint(dlo, dhi), r.randint(qlo, qhi)
        return (fmt.format(N(d * q), ar(d)), N(q), [x for x in wrongs_div(q, d)], "أبحث عن العدد الذي أضربه في المقسوم عليه لأصل إلى المقسوم، أو أجرّب بالتقدير.")
    return m


def div_rem(dlo, dhi, qlo, qhi):
    def m(r):
        d, q, rem = r.randint(dlo, dhi), r.randint(qlo, qhi), 0
        rem = r.randint(1, d - 1)
        n = d * q + rem
        return (f"{N(n)} ÷ {ar(d)}: ناتج القسمة (الخارج) يساوي:", N(q), wrongs_div(q, d), "أجد أكبر عددٍ مرّاتٍ يحتويه المقسوم من المقسوم عليه.")
    return m


def div_rem_r(dlo, dhi, qlo, qhi):
    def m(r):
        d, q = r.randint(dlo, dhi), r.randint(qlo, qhi)
        rem = r.randint(1, d - 1)
        n = d * q + rem
        ws = [rem + 1, rem - 1 if rem > 1 else rem + 2, d - rem, rem + 2, rem + 3, d + rem]
        out = []
        for w in ws:
            if w != rem and w > 0 and ar(w) not in out:
                out.append(ar(w))
        return (f"{N(n)} ÷ {ar(d)}: الباقي يساوي:", ar(rem), out, "الباقي = المقسوم − (الخارج × المقسوم عليه) ويكون أصغر من المقسوم عليه.")
    return m


def div_check(dlo, dhi, qlo, qhi):
    def m(r):
        d, q = r.randint(dlo, dhi), r.randint(qlo, qhi)
        rem = r.randint(1, d - 1)
        n = d * q + rem
        return (f"قسمت {N(n)} على {ar(d)} فكان الخارج {N(q)} والباقي {ar(rem)}. فعبارة التحقق الصحيحة:", f"{ar(d)} × {N(q)} + {ar(rem)} = {N(n)}", [f"{ar(d)} × {N(q)} − {ar(rem)} = {N(n)}", f"{ar(d)} + {N(q)} + {ar(rem)} = {N(n)}", f"{ar(d)} × {N(q)} = {N(n)} + {ar(rem)}"], "المقسوم = المقسوم عليه × الخارج + الباقي.")
    return m


def div_word(dlo, dhi, qlo, qhi):
    def m(r):
        d, q = r.randint(dlo, dhi), r.randint(qlo, qhi)
        it = r.choice(ITEMS)
        return (f"وُزّع {N(d * q)} {it} بالتساوي على {ar(d)} طالباً. فنصيب كل طالبٍ:", N(q), wrongs_div(q, d), "أقسم العدد الكلي على عدد الطلاب.")
    return m


def div_word_rem(dlo, dhi, qlo, qhi):
    def m(r):
        d, q = r.randint(dlo, dhi), r.randint(qlo, qhi)
        rem = r.randint(1, d - 1)
        it = r.choice(ITEMS)
        return (f"في صندوقٍ {N(d * q + rem)} {it} رُتّبت في علبٍ تتّسع كلٌّ منها {ar(d)}. فكم علبةً تمتلئ تماماً؟", N(q), wrongs_div(q, d), "أقسم وأنظر إلى الخارج فقط (عدد العلب المملوءة).")
    return m


def div_tens(r):
    d, q = r.randint(2, 9) * 10, r.randint(12, 60)
    return (f"أجد خارج قسمة {N(d * q)} على {ar(d)}:", N(q), wrongs_div(q, d), "أحذف صفراً من المقسوم والمقسوم عليه ثم أقسم.")


def div_est(dlo, dhi, qlo, qhi):
    def m(r):
        d, q = r.randint(dlo, dhi), r.randint(qlo, qhi)
        rem = r.randint(0, d - 1)
        n = d * q + rem
        ed = round(d, -1)
        eq = round(n / ed)
        return (f"أقدّر ناتج {N(n)} ÷ {ar(d)} بتقريب المقسوم عليه إلى أقرب عشرة ثم القسمة:", "قريبٌ من " + N(eq), ["قريبٌ من " + N(eq * 10), "قريبٌ من " + N(eq + 30), "قريبٌ من " + N(max(eq - 30, 1)), "قريبٌ من " + N(eq + 15)] if eq > 5 else ["قريبٌ من " + N(eq + 5), "قريبٌ من " + N(eq + 10), "قريبٌ من " + N(eq + 20), "قريبٌ من " + N(eq + 30)], "أقرّب المقسوم عليه إلى أقرب عشرة ثم أقسم تقريباً.") if ed else None
    return m


def div_miss(dlo, dhi, qlo, qhi, fmt="✱ ÷ {} = {}. فالمقسوم المجهول:"):
    def m(r):
        d, q = r.randint(dlo, dhi), r.randint(qlo, qhi)
        return (fmt.format(ar(d), N(q)), N(d * q), wrongs_mul(d, q), "المقسوم = الخارج × المقسوم عليه.")
    return m


def div_valid_rem(r):
    d = r.randint(11, 49)
    ok = r.randint(1, d - 1)
    return (f"عند القسمة على {ar(d)} أيّ الأعداد الآتية يمكن أن يكون باقياً؟", ar(ok), [ar(d), ar(d + 1), ar(d + r.randint(2, 9)), ar(d * 2)], "الباقي دائماً أصغر من المقسوم عليه.")


def div_dig(r):
    d, q = r.randint(11, 49), r.randint(12, 90)
    return (f"عدد منازل الخارج في {N(d * q)} ÷ {ar(d)} هو:", ar(len(str(q))), [ar(len(str(q)) + 1), ar(len(str(q)) + 2), ar(len(str(q)) - 1 if len(str(q)) > 1 else 3), ar(len(str(d * q)))], "أحسب الخارج ثم أعدّ منازله.")


def div_which_rem(r):
    d, q = r.randint(12, 49), r.randint(12, 60)
    rem = r.randint(1, d - 1)
    n = d * q + rem
    return (f"عند قسمة {N(n)} على {ar(d)} يكون الناتج:", f"الخارج {N(q)} والباقي {ar(rem)}", [f"الخارج {N(q + 1)} والباقي {ar(rem)}", f"الخارج {N(q)} والباقي {ar(rem + 1) if rem + 1 < d else ar(rem - 1)}", f"الخارج {ar(rem)} والباقي {N(q)}"], "أقسم وأتحقق: الخارج × المقسوم عليه + الباقي = المقسوم.")


les("قسمة عدد من منزلتين على عدد من منزلتين", [
    "# القسمة الطويلة",
    "لقسمة ٨٤٠ ÷ ٢١ نسأل: كم مرّةً يتّسع ٢١ في ٨٤؟ ٤ مرّات (٢١ × ٤ = ٨٤).",
    "- نكتب ٤ في الخارج، ونطرح: ٨٤ − ٨٤ = ٠، ثم ننزل ٠ فيصير الباقي ٠.",
    "- لا يتّسع ٢١ في ٠ فنكتب ٠ في الخارج: الناتج ٤٠.",
    "! نتحقق من الجواب — ٢١ × ٤٠ = ٨٤٠.",
    "# قسمةٌ مع باقٍ",
    "٧٥ ÷ ٢٤: ٢٤ × ٣ = ٧٢ والباقي ٣، فالخارج ٣ والباقي ٣.",
    "- الباقي يجب أن يكون أصغر من المقسوم عليه.",
    "- التحقق — ٢٤ × ٣ + ٣ = ٧٥.",
    "# التقدير",
    "نقرّب المقسوم عليه إلى أقرب عشرة: ٧٥ ÷ ٢٤ ≈ ٧٥ ÷ ٢٠ ≈ ٣ (أقرب بقليل).",
    "# مسائل",
    "- وُزّع ٩٦ كتاباً على ٢٤ طالباً، فنصيب كل طالبٍ ٤ كتب.",
    "? أجد ٩٠ ÷ ٣٠ || ٣.",
    "? ما الخارج والباقي في ٥٨ ÷ ١٢؟ || الخارج ٤ والباقي ١٠ (١٢ × ٤ = ٤٨).",
], ["- أقسم عدداً على عددٍ من منزلتين.", "- أجد الخارج والباقي وأتحقق منهما.", "- أحلّ مسائل التوزيع بالقسمة."],
    [(0, div_exact(11, 29, 2, 9)), (0, div_tens), (0, div_miss(11, 29, 2, 9)), (0, div_word(11, 29, 2, 9)),
     (1, div_rem(12, 35, 2, 9)), (1, div_rem_r(12, 35, 2, 9)), (1, div_check(12, 35, 2, 9)), (1, div_word_rem(12, 35, 2, 9)),
     (2, div_which_rem), (2, div_valid_rem), (2, div_est(21, 49, 2, 9)), (2, div_miss(21, 49, 3, 15, "أيّ عددٍ إذا قُسم على {} كان الخارج {} بلا باقٍ؟"))])


les("قسمة عدد من ثلاث منازل على عدد من منزلتين", [
    "# القسمة الطويلة بثلاث منازل",
    "لقسمة ٥٨٨ ÷ ١٤: نجد ٥٨ ÷ ١٤ = ٤ (١٤ × ٤ = ٥٦) والباقي ٢، فننزل ٨ فيصير ٢٨ ÷ ١٤ = ٢.",
    "- الناتج: ٤٢.",
    "! نتحقق دائماً — ١٤ × ٤٢ = ٥٨٨.",
    "# قسمةٌ مع باقٍ",
    "٦١٥ ÷ ٢٥: ٦١ ÷ ٢٥ = ٢ والباقي ١١، ننزل ٥ فنقسم ١١٥ ÷ ٢٥ = ٤ والباقي ١٥.",
    "- الخارج ٢٤ والباقي ١٥، والتحقق: ٢٥ × ٢٤ + ١٥ = ٦١٥.",
    "# التقدير",
    "٦١٥ ÷ ٢٥: نقرّب ٢٥ إلى ٣٠ فنحصل ٦٠٠ ÷ ٣٠ = ٢٠، والجواب قريبٌ من ٢٤.",
    "# مسائل",
    "- ٣٦٠ كرّاسة توزَّع على ١٢ فصلاً، لكل فصلٍ ٣٠ كرّاسة.",
    "? أجد ٧٢٠ ÷ ٢٤ || ٣٠.",
    "? ما باقي ٩٥٠ ÷ ٤٠؟ || ٤٠ × ٢٣ = ٩٢٠، والباقي ٣٠.",
], ["- أقسم عدداً من ٣ منازل على عددٍ من منزلتين.", "- أجد الخارج والباقي.", "- أتحقق بالضرب والجمع."],
    [(0, div_exact(11, 29, 12, 40)), (0, div_tens), (0, div_miss(11, 29, 12, 40)), (0, div_word(11, 29, 12, 40)),
     (1, div_rem(12, 35, 12, 28)), (1, div_rem_r(12, 35, 12, 28)), (1, div_check(12, 35, 12, 28)), (1, div_word_rem(12, 35, 12, 28)),
     (2, div_which_rem), (2, div_dig), (2, div_est(21, 49, 12, 20)), (2, div_miss(21, 49, 12, 25, "أيّ عددٍ إذا قُسم على {} كان الخارج {} بلا باقٍ؟"))])
