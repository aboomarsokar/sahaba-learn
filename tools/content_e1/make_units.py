"""يولّد tools/content_e1/units.json: مفردات إنجليزية الأول (English for Palestine 1) و١٤ وحدةً × ٦ أنشطة.
الاستعمال: python3 tools/content_e1/make_units.py ثم python3 tools/make_english1.py
المصدر: كتاب الطالب (الوحدات ١–١٤ بترقيم الكتاب) ووصف صاحب المشروع (الترقيم المعتمد: ١،٢،٣،٤،٦،٧،٨ | ١٠–١٣،١٥–١٧)."""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent / "units.json"
AN = {"egg", "olive", "orange", "apple", "insect", "umbrella"}
UNCOUNT = {"juice", "milk", "tea", "water", "cheese"}
PLURAL = {"jeans", "shorts", "shoes"}
# id: (English, عربي, رمز, جملة اختيارية)
V = {}
def add(i, en, ar, ic, s=None, kind="noun"):
    if s is None:
        if kind == "noun":
            if en in PLURAL: s = "They're " + en + "."
            elif en in UNCOUNT: s = "It's " + en + "."
            else: s = "It's " + ("an " if en in AN or en[0] in "aeiou" else "a ") + en + "."
        else: s = ""
    V[i] = {"en": en, "ar": ar, "ic": ic, "s": s}

# الوحدة ١: Hello
add("hello", "Hello", "مرحباً", "👋", "Hello!", "x"); add("hi", "Hi", "أهلاً", "🙋", "Hi!", "x")
add("gmorning", "Good morning", "صباح الخير", "🌞", "Good morning!", "x"); add("gafternoon", "Good afternoon", "مساء الخير", "🌤️", "Good afternoon!", "x")
for n, ar in [("amir", "أمير"), ("sami", "سامي"), ("tala", "تالا"), ("salwa", "سلوى")]:
    add(n, n.capitalize(), ar, "svg:" + n, "I'm " + n.capitalize() + ".", "x")
add("pip", "Pip", "بِب (الدلفين)", "🐬", "Hi, Pip!", "x")
# ٢: Let's Eat
add("melon", "melon", "بطيخ", "🍉"); add("egg", "egg", "بيضة", "🥚"); add("date", "date", "تمر", "svg:date"); add("olive", "olive", "زيتون", "🫒"); add("nut", "nut", "مكسّرات", "🥜"); add("cheese", "cheese", "جبنة", "🧀")
# ٣: Animals
add("insect", "insect", "حشرة", "🐜"); add("rabbit", "rabbit", "أرنب", "🐰"); add("goat", "goat", "ماعز", "🐐"); add("cat", "cat", "قطة", "🐱"); add("zebra", "zebra", "حمار وحشي", "🦓"); add("lion", "lion", "أسد", "🦁"); add("dog", "dog", "كلب", "🐶")
# ٤: My Body
add("head", "head", "رأس", "svg:head", "This is my head.", "x"); add("face", "face", "وجه", "🙂", "This is my face.", "x"); add("eye", "eye", "عين", "👁️", "This is my eye.", "x"); add("nose", "nose", "أنف", "👃", "This is my nose.", "x")
add("mouth", "mouth", "فم", "👄", "This is my mouth.", "x"); add("ear", "ear", "أذن", "👂", "This is my ear.", "x"); add("hand", "hand", "يد", "🖐️", "This is my hand.", "x"); add("finger", "finger", "إصبع", "👆", "This is my finger.", "x"); add("leg", "leg", "ساق", "🦵", "This is my leg.", "x")
# ٦: My Classroom
add("board", "board", "سبورة", "svg:board"); add("teacher", "teacher", "معلّمة", "👩‍🏫", "This is my teacher.", "x"); add("pencil", "pencil", "قلم رصاص", "✏️"); add("book", "book", "كتاب", "📖"); add("bag", "bag", "حقيبة", "🎒"); add("desk", "desk", "طاولة الطالب", "svg:desk")
# ٧: My Family
add("mum", "mum", "ماما", "👩", "This is my mum.", "x"); add("dad", "dad", "بابا", "👨", "This is my dad.", "x"); add("baby", "baby", "طفل رضيع", "👶", "This is my baby brother.", "x"); add("brother", "brother", "أخ", "👦", "This is my brother.", "x"); add("sister", "sister", "أخت", "👧", "This is my sister.", "x")
# ٨: Let's Drink
add("tea", "tea", "شاي", "🍵"); add("juice", "juice", "عصير", "🧃"); add("milk", "milk", "حليب", "🥛"); add("water", "water", "ماء", "💧")
# ١٠: Let's Play
add("kite", "kite", "طائرة ورقية", "🪁"); add("ball", "ball", "كرة", "⚽"); add("doll", "doll", "دمية", "🪆"); add("balloon", "balloon", "بالون", "🎈"); add("skate", "skate", "حذاء تزلّج", "🛼"); add("yoyo", "yo-yo", "يويو", "🪀")
# ١١: Transport
add("car", "car", "سيارة", "🚗"); add("bus", "bus", "حافلة", "🚌"); add("taxi", "taxi", "تاكسي", "🚕"); add("van", "van", "شاحنة صغيرة", "🚐"); add("bike", "bike", "دراجة", "🚲")
# ١٢: Colours
for c, ar in [("red", "أحمر"), ("blue", "أزرق"), ("green", "أخضر"), ("yellow", "أصفر"), ("white", "أبيض"), ("black", "أسود")]:
    add(c, c, ar, "svg:blob", "It's " + c + ".", "x")
# ١٣: My Clothes
add("tshirt", "T-shirt", "تي شيرت", "👕"); add("skirt", "skirt", "تنّورة", "svg:skirt"); add("jeans", "jeans", "بنطال جينز", "👖"); add("dress", "dress", "فستان", "👗"); add("shorts", "shorts", "شورت", "🩳"); add("shoes", "shoes", "حذاء", "👟")
# ١٥: My Bedroom
add("bed", "bed", "سرير", "🛏️"); add("box", "box", "صندوق", "📦"); add("window", "window", "نافذة", "🪟"); add("chair", "chair", "كرسي", "🪑"); add("door", "door", "باب", "🚪"); add("table", "table", "طاولة", "svg:table")
# ١٦: In My Country
add("fig", "fig", "تين", "svg:fig"); add("lemon", "lemon", "ليمون", "🍋"); add("banana", "banana", "موز", "🍌"); add("apple", "apple", "تفاحة", "🍎"); add("orange", "orange", "برتقال", "🍊")
# ١٧: My Friends
add("tall", "tall", "طويل", "📏", "He's tall.", "x"); add("short", "short", "قصير", "🤏", "He's short.", "x")
add("stand", "Stand up", "قِف", "🧍", "Stand up.", "x"); add("sit", "Sit down", "اجلس", "🪑", "Sit down.", "x"); add("jump", "Jump up and down", "اقفز", "🤸", "Jump up and down.", "x")

P = [["#00a152", "#2e7d32", "#006d38"], ["#ff9800", "#f57c00", "#b35900"], ["#1e88e5", "#1565c0", "#0d47a1"], ["#e53935", "#c62828", "#8e0000"],
     ["#8e24aa", "#6a1b9a", "#4a148c"], ["#00acc1", "#00838f", "#005662"], ["#f4511e", "#d84315", "#9f2d0a"]]
LS = [("🎧 Listen", "استمع"), ("📖 Learn", "تعلّم"), ("👆 Choose", "اختر"), ("🔗 Match", "صِل"), ("🎮 Play", "العب"), ("🏆 Challenge", "تحدَّ")]
LI = ["🎧", "📖", "👆", "🔗", "🎮", "🏆"]

def std(ws, bg, play, chal, dist=None, match=None):
    x = dist or []
    m = match or ([{"g": "match", "w": ws}] if len(ws) <= 5 else [{"g": "match", "w": ws[:3]}, {"g": "match", "w": ws[3:]}])
    return [
        [{"g": "hear", "w": ws, "bg": bg}],
        [{"g": "flash", "w": ws}],
        [{"g": "choose", "w": ws, "x": x, "r": 4}, {"g": "choose", "w": ws, "x": x, "mode": "word", "r": 3}],
        m,
        play,
        chal,
    ]

def ch3(ws, x=None, spell=2):
    c = [{"g": "choose", "w": ws, "x": x or [], "r": 3}, {"g": "choose", "w": ws, "x": x or [], "mode": "word", "r": 2}]
    if spell: c.append({"g": "spell", "w": ws, "r": spell})
    return c

U = []
def unit(n, ch, en, ar, icon, acts):
    i = len(U)
    ls = []
    for k, a in enumerate(acts):
        L = {"t": LS[k][0], "a": LS[k][1], "i": LI[k], "acts": a}
        if k == 5: L["chest"] = True
        ls.append(L)
    U.append({"n": n, "ch": ch, "en": en, "ar": ar, "icon": icon, "c": P[i % len(P)], "lessons": ls})

kids = ["amir", "sami", "tala", "salwa"]
unit(1, 1, "Hello", "مرحباً", "👋", [
    [{"g": "hear", "w": kids + ["pip"], "bg": "p"}],
    [{"g": "flash", "w": ["hello", "hi", "gmorning", "gafternoon"] + kids}],
    [{"g": "choose", "w": kids + ["pip"], "q": "Hello! I'm {en}.", "r": 4}, {"g": "choose", "w": kids + ["pip"], "mode": "word", "r": 3}],
    [{"g": "match", "w": kids}],
    [{"g": "qa", "gen": "greet", "type": "hello", "r": 2}, {"g": "qa", "gen": "greet", "type": "reply", "r": 3}, {"g": "qa", "gen": "greet", "type": "daytime", "r": 2}],
    [{"g": "choose", "w": kids, "q": "Hello! I'm {en}.", "r": 3}, {"g": "qa", "gen": "greet", "r": 5}],
])
food = ["melon", "egg", "date", "olive", "nut", "cheese"]
unit(2, 1, "Let's Eat", "هيا نأكل", "🍉", std(food, "food",
    [{"g": "serve", "w": food, "target": "plate", "k": 2, "line": "I'm hungry! I want {list}.", "r": 2}, {"g": "serve", "w": food, "target": "plate", "k": 3, "line": "I want {list}, please.", "r": 1}],
    ch3(food) + [{"g": "count", "w": food, "min": 1, "max": 3, "r": 3}]))
ani = ["insect", "rabbit", "goat", "cat", "zebra", "lion", "dog"]
unit(3, 1, "Animals", "الحيوانات", "🦁", std(ani, "zoo",
    [{"g": "classify", "bins": [{"k": "f", "en": "Farm", "ar": "المزرعة"}, {"k": "h", "en": "Home", "ar": "البيت"}, {"k": "w", "en": "Zoo", "ar": "الحديقة"}], "items": [{"id": "goat", "k": "f"}, {"id": "rabbit", "k": "f"}, {"id": "cat", "k": "h"}, {"id": "dog", "k": "h"}, {"id": "lion", "k": "w"}, {"id": "zebra", "k": "w"}], "say": "ساعد الحارس: اسحب كلّ حيوانٍ إلى مكانه. 🐾"},
     {"g": "seek", "w": ani[:6], "bg": "zoo", "k": 3}],
    ch3(ani) + [{"g": "count", "w": ["rabbit", "cat", "dog", "goat"], "min": 4, "max": 6, "r": 3}], match=[{"g": "match", "w": ["rabbit", "cat", "lion"]}, {"g": "match", "w": ["goat", "zebra", "dog", "insect"]}]))
body = ["head", "face", "eye", "nose", "mouth", "ear", "hand", "finger", "leg"]
unit(4, 1, "My Body", "جسمي", "🧍", std(body, "class",
    [{"g": "hot", "w": ["head", "eye", "ear", "nose", "mouth", "hand", "leg"], "r": 5}, {"g": "label", "w": ["head", "ear", "hand", "leg"]}],
    [{"g": "hot", "w": ["head", "eye", "ear", "nose", "mouth", "hand", "leg"], "r": 3}, {"g": "choose", "w": body, "r": 3}, {"g": "choose", "w": body, "mode": "word", "r": 2}, {"g": "count", "w": ["hand", "eye", "nose", "leg"], "min": 7, "max": 10, "r": 3}],
    match=[{"g": "match", "w": ["head", "eye", "nose", "mouth"]}, {"g": "match", "w": ["ear", "hand", "finger", "leg"]}]))
cls = ["board", "teacher", "pencil", "book", "bag", "desk"]
unit(6, 1, "My Classroom", "صفّي", "🏫", std(cls, "class",
    [{"g": "seek", "w": cls, "bg": "class", "k": 3}, {"g": "classify", "bins": [{"k": "b", "en": "In my bag", "ar": "في حقيبتي"}, {"k": "c", "en": "In the classroom", "ar": "في الصف"}], "items": [{"id": "pencil", "k": "b"}, {"id": "book", "k": "b"}, {"id": "board", "k": "c"}, {"id": "desk", "k": "c"}], "say": "رتّب الأغراض: اسحب كلّ غرضٍ إلى مكانه. 🎒"}],
    ch3(cls) + [{"g": "qa", "gen": "what", "w": cls, "r": 3}]))
fam = ["mum", "dad", "baby", "brother", "sister"]
unit(7, 1, "My Family", "عائلتي", "👨‍👩‍👧‍👦", std(fam, "home",
    [{"g": "qa", "gen": "who", "w": fam, "r": 4}, {"g": "seek", "w": fam, "bg": "home", "k": 3, "x": ["cat", "dog", "ball"]}],
    [{"g": "choose", "w": fam, "r": 3}, {"g": "choose", "w": fam, "mode": "word", "r": 2}, {"g": "qa", "gen": "who", "w": fam, "r": 3}, {"g": "spell", "w": fam, "r": 2}]))
drk = ["tea", "juice", "milk", "water"]
unit(8, 1, "Let's Drink", "هيا نشرب", "🧃", std(drk, "food",
    [{"g": "serve", "w": drk, "target": "tray", "k": 1, "line": "I'm thirsty! {list}, please.", "r": 3, "x": ["cheese", "egg"]}, {"g": "serve", "w": drk, "target": "tray", "k": 2, "line": "{list}, please.", "r": 2, "x": ["melon"]}],
    ch3(drk) + [{"g": "qa", "gen": "what", "w": drk, "r": 3}], match=[{"g": "match", "w": drk}]))
toy = ["kite", "ball", "doll", "balloon", "skate", "yoyo"]
unit(10, 2, "Let's Play", "هيا نلعب", "🪁", std(toy, "toys",
    [{"g": "hide", "w": toy, "r": 4}, {"g": "seek", "w": toy, "bg": "toys", "k": 3}],
    ch3(toy) + [{"g": "hide", "w": toy, "r": 2}]))
trn = ["car", "bus", "taxi", "van", "bike"]
unit(11, 2, "Transport", "المواصلات", "🚌", std(trn, "road",
    [{"g": "count", "w": trn, "min": 1, "max": 10, "r": 4}, {"g": "seek", "w": trn, "bg": "road", "k": 3, "x": ["ball", "dog"]}],
    ch3(trn) + [{"g": "count", "w": trn, "min": 1, "max": 10, "r": 3}, {"g": "qa", "gen": "what", "w": trn, "r": 2}]))
col = ["red", "blue", "green", "yellow", "white", "black"]
unit(12, 2, "Colours", "الألوان", "🎨", std(col, "color",
    [{"g": "paint", "r": 4}, {"g": "qa", "gen": "colorq", "r": 3}],
    [{"g": "choose", "w": col, "r": 3}, {"g": "choose", "w": col, "mode": "word", "r": 2}, {"g": "paint", "r": 3}, {"g": "qa", "gen": "colorq", "r": 2}]))
clo = ["tshirt", "skirt", "jeans", "dress", "shorts", "shoes"]
unit(13, 2, "My Clothes", "ملابسي", "👗", std(clo, "cloth",
    [{"g": "serve", "w": clo, "target": "kid", "k": 2, "line": "I want {list}.", "r": 3}, {"g": "serve", "w": clo, "target": "kid", "k": 3, "line": "I want {list}.", "r": 1}],
    ch3(clo, spell=2) + [{"g": "qa", "gen": "what", "w": ["tshirt", "skirt", "dress", "shoes"], "r": 2}]))
bed = ["bed", "box", "window", "chair", "door", "table"]
unit(15, 2, "My Bedroom", "غرفة نومي", "🛏️", std(bed, "home",
    [{"g": "qa", "gen": "prep", "r": 4}, {"g": "seek", "w": bed, "bg": "home", "k": 3}],
    ch3(bed) + [{"g": "qa", "gen": "prep", "r": 3}]))
cty = ["fig", "olive", "lemon", "banana", "apple", "orange"]
unit(16, 2, "In My Country", "في بلدي", "🫒", std(cty, "land",
    [{"g": "serve", "w": cty, "target": "basket", "k": 3, "line": "I want {list}.", "r": 2}, {"g": "qa", "gen": "size", "w": cty, "r": 4}],
    ch3(cty) + [{"g": "qa", "gen": "size", "w": cty, "r": 3}]))
frd = ["tall", "short", "stand", "sit", "jump"]
unit(17, 2, "My Friends", "أصدقائي", "🧑‍🤝‍🧑", [
    [{"g": "hear", "w": frd, "bg": "p"}],
    [{"g": "flash", "w": frd}],
    [{"g": "choose", "w": ["stand", "sit", "jump"], "r": 4}, {"g": "choose", "w": frd, "mode": "word", "r": 3}],
    [{"g": "match", "w": ["stand", "sit", "jump"]}, {"g": "match", "w": ["tall", "short", "jump"]}],
    [{"g": "qa", "gen": "attr", "type": "pron", "r": 3}, {"g": "qa", "gen": "attr", "type": "pick", "r": 3}, {"g": "choose", "w": ["stand", "sit", "jump"], "r": 3}],
    [{"g": "qa", "gen": "attr", "r": 4}, {"g": "choose", "w": ["stand", "sit", "jump"], "r": 3}],
])

OUT.write_text(json.dumps({"vocab": V, "units": U}, ensure_ascii=False, indent=1), encoding="utf-8")
print(len(V), "كلمة،", len(U), "وحدة،", sum(len(u["lessons"]) for u in U), "نشاطاً")
