"""مولّدات أعداد مشتركة."""
from lib import *

PL = ["الآحاد", "العشرات", "المئات", "آحاد الألوف", "عشرات الألوف", "مئات الألوف", "آحاد الملايين", "عشرات الملايين", "مئات الملايين"]


def dnum(r, d, zero=False):
    """عدد من d منازل أرقامه مختلفة (الأول غير صفر)."""
    ds = r.sample(range(0 if zero else 1, 10), d)
    while ds[0] == 0:
        r.shuffle(ds)
    return int("".join(map(str, ds)))


def rnum(r, d):
    return r.randrange(10 ** (d - 1), 10 ** d)


def digits(n):
    return [int(c) for c in str(n)][::-1]   # من الآحاد


def carry_pair(r, d, nc=2):
    """عددان من d منازل جمعُهما بحمل في nc منازل على الأقل (دون أن يزيد عدد المنازل)."""
    for _ in range(500):
        a, b = rnum(r, d), rnum(r, d)
        if len(str(a + b)) == d and carries(a, b) >= nc:
            return a, b
    return a, b


def carries(a, b):
    c = k = 0
    da, db = digits(a), digits(b)
    for i in range(max(len(da), len(db))):
        s = (da[i] if i < len(da) else 0) + (db[i] if i < len(db) else 0) + c
        c = 1 if s >= 10 else 0
        k += c
    return k


def carry_places(a, b):
    out, c = [], 0
    da, db = digits(a), digits(b)
    for i in range(max(len(da), len(db))):
        s = (da[i] if i < len(da) else 0) + (db[i] if i < len(db) else 0) + c
        c = 1 if s >= 10 else 0
        if c:
            out.append(i + 1)   # الحمل يصل إلى المنزلة i+1
    return out


def sub_pair(r, d, nb=2):
    """A>B من d منازل بفرقٍ فيه استلاف في nb منازل على الأقل (بلا استلاف متسلسل عبر أصفار)."""
    for _ in range(500):
        a, b = rnum(r, d), rnum(r, d)
        if a > b and borrows(a, b) >= nb:
            return a, b
    return a, b


def borrows(a, b):
    da, db = digits(a), digits(b)
    c = k = 0
    for i in range(len(da)):
        x = da[i] - c - (db[i] if i < len(db) else 0)
        c = 1 if x < 0 else 0
        k += c
    return k


def shuf_digits_wrongs(n, r):
    """مشتّتات لعددٍ مكتوبٍ بالأرقام: تبديل رقمين متجاورين، أو تغيير رقمٍ واحد، أو حذف/إضافة صفر."""
    s = str(n)
    out = []
    for i in range(len(s) - 1):
        if s[i] != s[i + 1]:
            t = s[:i] + s[i + 1] + s[i] + s[i + 2:]
            if t[0] != "0":
                out.append(int(t))
    for i in range(1, len(s)):
        t = s[:i] + str((int(s[i]) + r.choice([1, 2, 3])) % 10) + s[i + 1:]
        out.append(int(t))
    out += [n * 10, n // 10]
    out = [x for x in dict.fromkeys(out) if x != n and x > 0]
    r.shuffle(out)
    return out


STORY_ADD = [("تبرّعت مؤسسة خيرية بـ", "ديناراً في الأسبوع الأول وبـ", "ديناراً في الأسبوع الثاني", "المبلغ المتبرَّع به", "دينار"),
             ("زرعت مبادرة لتشجير الجبال", "شتلة في الشهر الأول و", "شتلة في الشهر الثاني", "عدد الشتلات المزروعة", "شتلة"),
             ("باع مصنع للزيتون ", "علبة في الصيف و", "علبة في الشتاء", "عدد العلب المباعة", "علبة"),
             ("زار معرضٌ للكتب ", "زائراً يوم الجمعة و", "زائراً يوم السبت", "عدد الزوار", "زائر")]
