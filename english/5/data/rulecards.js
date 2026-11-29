/* بطاقات شرح القواعد: لكلّ قاعدة سلسلة بطاقات (تعريف ← تكوين ← نفي ← سؤال ← ملاحظة).
   المفتاح: <رقم الدرس>#<رقم القاعدة>.   وسوم التلوين: {s|فاعل} {v|فعل} {t|أداة تكوين} {n|أداة نفي} */
window.LEXORA_RULECARDS = {
 "1-1#0": [
  {
   "k": "intro",
   "useEn": "We use the {t|present simple} for facts and for things we do often.",
   "useAr": "نستعمل {t|المضارع البسيط} للحقائق وللأشياء التي نفعلها دائماً.",
   "signals": [
    "live",
    "work",
    "come from",
    "every day"
   ]
  },
  {
   "k": "pos",
   "label": "I / You / We / They",
   "labelAr": "مع I / you / we / they",
   "formula": "{s|I / You / We / They} + {v|V}",
   "examples": [
    {
     "en": "{s|I} {v|live} in Ramallah.",
     "ar": "أنا أسكن في رام الله."
    },
    {
     "en": "{s|They} {v|like} writing emails.",
     "ar": "هم يحبّون كتابة الرسائل."
    }
   ],
   "tip": "الفعل يبقى كما هو بلا s."
  },
  {
   "k": "pos",
   "label": "He / She / It",
   "labelAr": "مع he / she / it",
   "formula": "{s|He / She / It} + {v|V + s}",
   "examples": [
    {
     "en": "{s|My dad} {v|works} in Ramallah.",
     "ar": "أبي يعمل في رام الله."
    },
    {
     "en": "{s|Nadia} {v|comes} from Palestine.",
     "ar": "ناديا تأتي من فلسطين."
    }
   ],
   "tip": "نضيف s للفعل مع المفرد الغائب."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|He / She} + {n|does not} + {v|V}",
   "examples": [
    {
     "en": "{s|She} {n|does not} {v|have} brothers.",
     "ar": "ليس لها إخوة."
    },
    {
     "en": "{s|I} {n|do not} {v|have} a sister.",
     "ar": "ليس عندي أخت."
    }
   ],
   "tip": "بعد does not يعود الفعل بلا s."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Where do} + {s|you} + {v|V}?",
   "examples": [
    {
     "en": "{t|Where do} {s|you} {v|live}?",
     "ar": "أين تسكن؟"
    },
    {
     "en": "{t|What} {t|do} {s|you} {v|like}?",
     "ar": "ماذا تحبّ؟"
    }
   ]
  },
  {
   "k": "note",
   "label": "Note",
   "labelAr": "ملاحظة",
   "body": "الفعل have يصبح <b>has</b> مع he / she / it.",
   "examples": [
    {
     "en": "She **has** five sisters.",
     "ar": "عندها خمس أخوات."
    }
   ]
  }
 ],
 "1-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|am / is / are} to say our name, age and where we are from.",
   "useAr": "نستعمل {t|am / is / are} لنذكر اسمنا وعمرنا ومن أين نحن.",
   "signals": [
    "I'm",
    "years old",
    "from",
    "favourite"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|I} {t|am}  ·  {s|He / She / It} {t|is}  ·  {s|We / You / They} {t|are}",
   "examples": [
    {
     "en": "{s|I} {t|am} eleven years old.",
     "ar": "عمري إحدى عشرة سنة."
    },
    {
     "en": "{s|We} {t|are} twins.",
     "ar": "نحن توأمان."
    },
    {
     "en": "{s|Her favourite subject} {t|is} English.",
     "ar": "مادّتها المفضّلة الإنجليزية."
    }
   ],
   "tip": "am مع I فقط، وis للمفرد، وare للجمع."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {t|am / is / are} + {n|not}",
   "examples": [
    {
     "en": "{s|Ben} {t|is} {n|not} from Palestine.",
     "ar": "بن ليس من فلسطين."
    }
   ]
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|How old} + {t|are} + {s|you}?",
   "examples": [
    {
     "en": "{t|How old} {t|are} {s|you}?",
     "ar": "كم عمرك؟"
    },
    {
     "en": "{t|Where} {t|are} {s|you} from?",
     "ar": "من أين أنت؟"
    }
   ]
  },
  {
   "k": "note",
   "label": "Short forms",
   "labelAr": "الصيغ المختصرة",
   "body": "نختصر: I am = <b>I'm</b>، he is = <b>he's</b>، we are = <b>we're</b>.",
   "examples": [
    {
     "en": "**I'm** from Britain.",
     "ar": "أنا من بريطانيا."
    },
    {
     "en": "**We're** 11 years old.",
     "ar": "عمرنا ١١ سنة."
    }
   ]
  }
 ],
 "1-1#2": [
  {
   "k": "intro",
   "useEn": "We use {t|like + V-ing} to talk about the things we enjoy doing.",
   "useAr": "نستعمل {t|like + فعل-ing} للحديث عمّا نستمتع بفعله.",
   "signals": [
    "like",
    "likes",
    "What do you like doing?"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|like / likes} + {v|V-ing}",
   "examples": [
    {
     "en": "{s|I} {t|like} {v|drawing} pictures.",
     "ar": "أحبّ رسم الصور."
    },
    {
     "en": "{s|Ben} {t|likes} {v|writing} emails.",
     "ar": "يحبّ بن كتابة الرسائل."
    },
    {
     "en": "{s|Omar and Ben} {t|like} {v|watching} films.",
     "ar": "يحبّ عمر وبن مشاهدة الأفلام."
    }
   ],
   "tip": "likes مع he / she، وlike مع الباقي."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|What do} + {s|you} + {t|like} + {v|doing}?",
   "examples": [
    {
     "en": "{t|What do} {s|you} {t|like} {v|doing}, Ben?",
     "ar": "ماذا تحبّ أن تفعل يا بن؟"
    },
    {
     "en": "{t|What do} {s|you} {t|like} {v|doing}, Rania?",
     "ar": "ماذا تحبّين أن تفعلي يا رانيا؟"
    }
   ]
  },
  {
   "k": "note",
   "label": "Spelling",
   "labelAr": "الهجاء",
   "body": "نضيف <b>-ing</b> للفعل: draw ← drawing، write ← <b>writing</b> (نحذف e)، watch ← watching.",
   "examples": [
    {
     "en": "I like **writing** emails.",
     "ar": "أحبّ كتابة الرسائل."
    }
   ]
  }
 ],
 "2-1#0": [
  {
   "k": "intro",
   "useEn": "We use the {t|present continuous} for things that are happening {t|now}.",
   "useAr": "نستعمل {t|المضارع المستمر} للأشياء التي تحدث {t|الآن}.",
   "signals": [
    "now",
    "at the moment",
    "Look!",
    "What are you doing?"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|am / is / are} + {v|V-ing}",
   "examples": [
    {
     "en": "{s|Ben and Amy} {t|are} {v|drinking} lemonade.",
     "ar": "بن وإيمي يشربان عصير الليمون."
    },
    {
     "en": "{s|Ben} {t|is} {v|showing} Omar a photo.",
     "ar": "بن يُري عمر صورة."
    },
    {
     "en": "{s|I'm} {v|sitting} on a chair.",
     "ar": "أنا جالس على كرسيّ."
    }
   ],
   "tip": "am مع I، وis مع he / she / it، وare مع we / you / they."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {t|am / is / are} + {n|not} + {v|V-ing}",
   "examples": [
    {
     "en": "{s|Amy} {t|is} {n|not} {v|sleeping}.",
     "ar": "إيمي لا تنام."
    },
    {
     "en": "{s|We} {t|are} {n|not} {v|writing}.",
     "ar": "نحن لا نكتب."
    }
   ]
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|What} + {t|are} + {s|you} + {v|doing} + now?",
   "examples": [
    {
     "en": "{t|What} {t|are} {s|you} {v|doing} now?",
     "ar": "ماذا تفعل الآن؟"
    },
    {
     "en": "{t|What} {t|is} {s|he} {v|doing} now?",
     "ar": "ماذا يفعل الآن؟"
    }
   ]
  },
  {
   "k": "note",
   "label": "Now or every day?",
   "labelAr": "الآن أم كلّ يوم؟",
   "body": "للشيء الذي يحدث <b>الآن</b> نقول I'm reading. وللشيء الذي نفعله <b>كلّ يوم</b> نقول I read. وبعض الأفعال تضاعف الحرف الأخير: run ← running.",
   "examples": [
    {
     "en": "What do you do **every day**? I read.",
     "ar": "ماذا تفعل كلّ يوم؟ أقرأ."
    },
    {
     "en": "He's **running**.",
     "ar": "إنه يركض."
    }
   ]
  }
 ],
 "2-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|is} for one thing and {t|are} for more than one.",
   "useAr": "نستعمل {t|is} للشيء الواحد و{t|are} لأكثر من واحد.",
   "signals": [
    "It is",
    "They are",
    "The … is",
    "The … are"
   ]
  },
  {
   "k": "pos",
   "label": "One thing",
   "labelAr": "المفرد",
   "formula": "{s|He / She / It / one thing} + {t|is}",
   "examples": [
    {
     "en": "{s|The Olympic Stadium} {t|is} in London.",
     "ar": "الملعب الأولمبي في لندن."
    },
    {
     "en": "{s|It} {t|is} a big new building.",
     "ar": "إنه مبنى جديد كبير."
    }
   ],
   "tip": "لشيء واحد نقول is."
  },
  {
   "k": "pos",
   "label": "More than one",
   "labelAr": "الجمع",
   "formula": "{s|They / more than one thing} + {t|are}",
   "examples": [
    {
     "en": "{s|The Gates of Jerusalem} {t|are} in the old city.",
     "ar": "بوّابات القدس في المدينة القديمة."
    },
    {
     "en": "{s|They} {t|are} famous and old.",
     "ar": "إنها مشهورة وقديمة."
    }
   ],
   "tip": "الاسم الجمع (gates, wheels, people) يأخذ are."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {t|is / are} + {n|not}",
   "examples": [
    {
     "en": "{s|It} {t|is} {n|not} a boat.",
     "ar": "إنه ليس قارباً."
    }
   ]
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Is / Are} + {s|subject} + …?",
   "examples": [
    {
     "en": "{t|Is} {s|it} a boat?",
     "ar": "هل هو قارب؟"
    },
    {
     "en": "{t|Are} {s|they} famous?",
     "ar": "هل هم مشهورون؟"
    }
   ]
  }
 ],
 "2-1#2": [
  {
   "k": "intro",
   "useEn": "We ask {t|What's that?} about things and {t|Who's this?} about people.",
   "useAr": "نسأل {t|What's that?} عن الأشياء و{t|Who's this?} عن الأشخاص.",
   "signals": [
    "What's that?",
    "Who's this?",
    "Is it …?"
   ]
  },
  {
   "k": "pos",
   "label": "Things",
   "labelAr": "الأشياء",
   "formula": "{t|What's that?} → {s|It's} + {v|a …}",
   "examples": [
    {
     "en": "{t|What's that?} {s|It's} {v|a very big building}!",
     "ar": "ما هذا؟ إنه مبنى كبير جدّاً!"
    },
    {
     "en": "{t|What's that?} {s|It's} {v|a duck bus}!",
     "ar": "ما هذا؟ إنها حافلة بطّة!"
    }
   ],
   "tip": "نجيب بـ It's a … عن الأشياء."
  },
  {
   "k": "pos",
   "label": "People",
   "labelAr": "الأشخاص",
   "formula": "{t|Who's this?} → {s|This is} + {v|my …}",
   "examples": [
    {
     "en": "{t|Who's this?} {s|This is} {v|my father}.",
     "ar": "من هذا؟ هذا أبي."
    },
    {
     "en": "{s|These are} {v|my mother and father}.",
     "ar": "هذان أمّي وأبي."
    }
   ],
   "tip": "للجمع نقول These are."
  },
  {
   "k": "q",
   "label": "Yes / No question",
   "labelAr": "سؤال بنعم أو لا",
   "formula": "{t|Is} + {s|it} + {v|a …}?",
   "examples": [
    {
     "en": "{t|Is} {s|it} {v|a boat}?",
     "ar": "هل هو قارب؟"
    },
    {
     "en": "{t|Is} {s|it} {v|a bus}?",
     "ar": "هل هي حافلة؟"
    }
   ]
  }
 ],
 "3-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|ordinal numbers} to say the place of a person or thing: {t|first}, {t|second}, {t|third} …",
   "useAr": "نستعمل {t|الأعداد الترتيبية} لنقول مركز الشخص أو الشيء: {t|first}، {t|second}، {t|third} …",
   "signals": [
    "first",
    "second",
    "third",
    "tenth",
    "in the race"
   ]
  },
  {
   "k": "pos",
   "label": "Place in a race",
   "labelAr": "المركز في السباق",
   "formula": "{s|Name} + {t|is} + {v|first / second / third …}",
   "examples": [
    {
     "en": "Reem {t|is} {v|first}.",
     "ar": "ريم هي الأولى."
    },
    {
     "en": "Rania {t|is} {v|fifth} in the 200 metre race.",
     "ar": "رانيا هي الخامسة في سباق ٢٠٠ متر."
    }
   ],
   "tip": "نستعمل is مع شخصٍ واحد."
  },
  {
   "k": "pos",
   "label": "Adding th",
   "labelAr": "إضافة th",
   "formula": "{s|number} + {v|th}",
   "examples": [
    {
     "en": "{s|four} → {v|fourth}",
     "ar": "أربعة ← الرابع"
    },
    {
     "en": "{s|six} → {v|sixth}",
     "ar": "ستة ← السادس"
    },
    {
     "en": "{s|ten} → {v|tenth}",
     "ar": "عشرة ← العاشر"
    }
   ],
   "tip": "بعد الثالث نضيف th في معظم الأعداد."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Who} + {t|is} + {v|first / second …}?",
   "examples": [
    {
     "en": "{t|Who} {t|is} {v|first} in the race?",
     "ar": "مَن الأوّل في السباق؟"
    }
   ]
  },
  {
   "k": "note",
   "label": "Careful",
   "labelAr": "انتبه للتغييرات",
   "body": "first وsecond وthird كلمات خاصّة. وبعدها: five ← fifth، eight ← eighth، nine ← ninth (بلا e)، twelve ← twelfth.",
   "examples": [
    {
     "en": "five → fifth",
     "ar": "خمسة ← الخامس"
    },
    {
     "en": "nine → ninth",
     "ar": "تسعة ← التاسع"
    },
    {
     "en": "twelve → twelfth",
     "ar": "اثنا عشر ← الثاني عشر"
    }
   ]
  }
 ],
 "3-1#1": [
  {
   "k": "intro",
   "useEn": "We use the {t|present continuous} for things that are {t|happening now}.",
   "useAr": "نستعمل {t|المضارع المستمر} للأشياء التي {t|تحدث الآن}.",
   "signals": [
    "now",
    "Look!",
    "at the moment",
    "right now"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|am / is / are} + {v|V-ing}",
   "examples": [
    {
     "en": "Omar {t|is} {v|swimming}.",
     "ar": "عمر يسبح."
    },
    {
     "en": "His father {t|is} {v|taking} a photo.",
     "ar": "أبوه يلتقط صورة."
    },
    {
     "en": "Ten girls {t|are} {v|running}.",
     "ar": "عشر بنات يركضن."
    }
   ],
   "tip": "is مع المفرد وare مع الجمع وam مع I."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {t|is / are} + {n|not} + {v|V-ing}",
   "examples": [
    {
     "en": "He {t|isn't} {v|swimming} in the 200 metre race.",
     "ar": "إنه لا يسبح في سباق ٢٠٠ متر."
    },
    {
     "en": "Fatima {t|isn't} {v|running} fast.",
     "ar": "فاطمة لا تركض بسرعة."
    }
   ]
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|What} + {t|are / is} + {s|Subject} + {v|doing}?",
   "examples": [
    {
     "en": "{t|What} {t|are} {s|they} {v|doing}?",
     "ar": "ماذا يفعلون؟"
    },
    {
     "en": "{t|Is} {s|Rania} {v|walking} fast?",
     "ar": "هل رانيا تمشي بسرعة؟"
    }
   ]
  },
  {
   "k": "note",
   "label": "Spelling",
   "labelAr": "إملاء ing",
   "body": "مع بعض الأفعال نكرّر الحرف الأخير: run ← running، swim ← swimming. ومع الفعل المنتهي بـ e نحذفها: take ← taking.",
   "examples": [
    {
     "en": "run → running",
     "ar": "يركض"
    },
    {
     "en": "swim → swimming",
     "ar": "يسبح"
    },
    {
     "en": "take → taking",
     "ar": "يأخذ / يلتقط"
    }
   ]
  }
 ],
 "4-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|in} before a {s|month} or a {s|season}.",
   "useAr": "نستعمل {t|in} قبل {s|الشهر} أو {s|الفصل}.",
   "signals": [
    "in June",
    "in October",
    "in winter",
    "in spring"
   ]
  },
  {
   "k": "pos",
   "label": "Months",
   "labelAr": "الشهور",
   "formula": "{s|Event} + {t|in} + {v|Month}",
   "examples": [
    {
     "en": "We fly our kites {t|in} {v|October}.",
     "ar": "نطيّر طائراتنا الورقية في تشرين الأول."
    },
    {
     "en": "{t|In} {v|February} we have a holiday.",
     "ar": "في شباط لدينا عطلة."
    }
   ],
   "tip": "نكتب اسم الشهر دائماً بحرفٍ كبير."
  },
  {
   "k": "pos",
   "label": "Seasons",
   "labelAr": "الفصول",
   "formula": "{s|Season} + {t|is in} + {v|three months}",
   "examples": [
    {
     "en": "{s|Spring} {t|is in} {v|March, April and May}.",
     "ar": "الربيع في آذار ونيسان وأيار."
    },
    {
     "en": "{s|Autumn} {t|is in} {v|September, October and November}.",
     "ar": "الخريف في أيلول وتشرين الأول وتشرين الثاني."
    }
   ],
   "tip": "كلّ فصلٍ ثلاثة أشهر."
  },
  {
   "k": "note",
   "label": "Days in the months",
   "labelAr": "عدد أيام الشهور",
   "body": "نحفظ هذه الأنشودة: Thirty days in September, April, June and November. باقي الشهور ٣١ يوماً، ما عدا شباط (February): ٢٨ يوماً، و٢٩ في السنة الكبيسة (leap year).",
   "examples": [
    {
     "en": "April has thirty days.",
     "ar": "نيسان فيه ثلاثون يوماً."
    },
    {
     "en": "February has 28 and sometimes 29 days.",
     "ar": "شباط فيه ٢٨ يوماً وأحياناً ٢٩."
    }
   ]
  }
 ],
 "4-1#1": [
  {
   "k": "intro",
   "useEn": "We use the {t|present simple} for things we do {t|every day}. We use the {t|present continuous} for things happening {t|now}.",
   "useAr": "نستعمل {t|المضارع البسيط} لما نفعله {t|كلّ يوم}، و{t|المضارع المستمر} لما يحدث {t|الآن}.",
   "signals": [
    "every day",
    "usually",
    "now",
    "Look!"
   ]
  },
  {
   "k": "pos",
   "label": "Every day: I / you / we / they",
   "labelAr": "كلّ يوم: I / you / we / they",
   "formula": "{s|I / we / they} + {v|V}",
   "examples": [
    {
     "en": "I {v|wash} my hands every day.",
     "ar": "أغسل يديّ كلّ يوم."
    },
    {
     "en": "We {v|eat} breakfast every day.",
     "ar": "نتناول الفطور كلّ يوم."
    }
   ],
   "tip": "الفعل كما هو بلا تغيير."
  },
  {
   "k": "pos",
   "label": "Every day: he / she / it",
   "labelAr": "كلّ يوم: he / she / it",
   "formula": "{s|He / she} + {v|V + s / es}",
   "examples": [
    {
     "en": "She {v|rides} her bike.",
     "ar": "تركب درّاجتها."
    },
    {
     "en": "He {v|brushes} his teeth.",
     "ar": "ينظّف أسنانه بالفرشاة."
    },
    {
     "en": "He {v|goes} to the mosque.",
     "ar": "يذهب إلى المسجد."
    }
   ],
   "tip": "نضيف es بعد wash وbrush وgo وdo."
  },
  {
   "k": "pos",
   "label": "Now",
   "labelAr": "الآن",
   "formula": "{s|Subject} + {t|am / is / are} + {v|V-ing}",
   "examples": [
    {
     "en": "Omar and his friends {t|are} {v|flying} their kites.",
     "ar": "عمر وأصدقاؤه يطيّرون طائراتهم الورقية الآن."
    }
   ],
   "tip": "نستعمله مع now وLook!"
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|He / she} + {n|doesn't} + {v|V}",
   "examples": [
    {
     "en": "Amy {n|doesn't} {v|like} snowy days.",
     "ar": "إيمي لا تحبّ الأيام الثلجية."
    },
    {
     "en": "Rania {n|doesn't} {v|like} to get wet.",
     "ar": "رانيا لا تحبّ أن تتبلّل."
    }
   ]
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|What} + {t|do / does} + {s|Subject} + {v|do} + every day?",
   "examples": [
    {
     "en": "{t|What} {t|do} {s|you} {v|do} every day?",
     "ar": "ماذا تفعل كلّ يوم؟"
    },
    {
     "en": "{t|What} {t|does} {s|he} {v|do} every day?",
     "ar": "ماذا يفعل كلّ يوم؟"
    }
   ]
  }
 ],
 "4-1#2": [
  {
   "k": "intro",
   "useEn": "We use {t|and} to join words or sentences that go together.",
   "useAr": "نستعمل {t|and} (و) لنربط الكلمات أو الجمل المتقاربة في المعنى.",
   "signals": [
    "and",
    "June, July and August"
   ]
  },
  {
   "k": "pos",
   "label": "Joining words",
   "labelAr": "ربط كلمتين",
   "formula": "{s|Word 1} + {t|and} + {s|Word 2}",
   "examples": [
    {
     "en": "We collect {s|oranges} {t|and} {s|lemons} in December.",
     "ar": "نقطف البرتقال والليمون في كانون الأول."
    },
    {
     "en": "In July we collect {s|grapes} {t|and} {s|figs}.",
     "ar": "في تموز نقطف العنب والتين."
    }
   ],
   "tip": "لا نكرّر بقية الجملة."
  },
  {
   "k": "pos",
   "label": "Joining actions",
   "labelAr": "ربط فعلين",
   "formula": "{s|Subject} + {v|action 1} + {t|and} + {v|action 2}",
   "examples": [
    {
     "en": "In August you can {v|collect apples} {t|and} {v|go swimming}.",
     "ar": "في آب تستطيع قطف التفّاح والسباحة."
    }
   ],
   "tip": "الجملة تبدأ بحرف كبير وتنتهي بنقطة."
  },
  {
   "k": "note",
   "label": "Three things",
   "labelAr": "ثلاثة أشياء",
   "body": "عند ذكر ثلاثة أشياء نفصل بين الأوّلين بفاصلة ونضع and قبل الأخير.",
   "examples": [
    {
     "en": "June, July {t|and} August are very hot.",
     "ar": "حزيران وتموز وآب حارّة جدّاً."
    }
   ]
  }
 ],
 "5-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|comparative adjectives} to compare two people or things: adjective + {t|-er} + {t|than}.",
   "useAr": "نستعمل {t|صفة المقارنة} لنقارن بين شخصين أو شيئين: الصفة + {t|er} + {t|than}.",
   "signals": [
    "than",
    "younger",
    "heavier"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + is + {v|adjective-er} + {t|than} + ...",
   "examples": [
    {
     "en": "Dwight Howard is {v|heavier} {t|than} Ben.",
     "ar": "دوايت هوارد أثقل من بن."
    },
    {
     "en": "He's {v|stronger} {t|than} me.",
     "ar": "هو أقوى منّي."
    }
   ],
   "tip": "لا تنسَ كلمة than بعد الصفة."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + is {n|not} + {v|adjective-er} + {t|than} + ...",
   "examples": [
    {
     "en": "I am {n|not} {v|heavier} {t|than} Dwight Howard.",
     "ar": "أنا لست أثقل من دوايت هوارد."
    }
   ],
   "tip": "نضع not بعد is أو am أو are."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Is} + {s|Subject} + {v|adjective-er} + {t|than} + ...?",
   "examples": [
    {
     "en": "{t|Is} Dwight Howard {v|heavier} {t|than} Ben?",
     "ar": "هل دوايت هوارد أثقل من بن؟"
    }
   ],
   "tip": "الجواب: Yes, he is. أو No, he isn't."
  },
  {
   "k": "note",
   "label": "Spelling",
   "labelAr": "الإملاء",
   "body": "fat ← fatter و thin ← thinner (نكرّر الحرف الأخير)، heavy ← heavier (y تصبح ier)، وبقيّة الصفات القصيرة نضيف er فقط: strong ← stronger.",
   "examples": [
    {
     "en": "fat → fatter",
     "ar": "سمين → أسمن"
    },
    {
     "en": "heavy → heavier",
     "ar": "ثقيل → أثقل"
    }
   ]
  }
 ],
 "5-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|like} + {v|verb-ing} to talk about things we enjoy doing.",
   "useAr": "نستعمل {t|like} + {v|الفعل مع ing} للكلام عمّا نحبّ فعله.",
   "signals": [
    "I like",
    "likes",
    "playing"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|like(s)} + {v|verb-ing}",
   "examples": [
    {
     "en": "I {t|like} {v|playing} basketball.",
     "ar": "أحبّ لعب كرة السلة."
    },
    {
     "en": "Ben {t|likes} {v|playing} basketball.",
     "ar": "بن يحبّ لعب كرة السلة."
    }
   ],
   "tip": "مع he / she / الاسم المفرد نكتب likes."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|do not / does not} + like + {v|verb-ing}",
   "examples": [
    {
     "en": "I {n|do not} like {v|swimming}.",
     "ar": "لا أحبّ السباحة."
    }
   ],
   "tip": "مع he / she نقول does not ويبقى like بلا s."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Do / Does} + {s|Subject} + like + {v|verb-ing}?",
   "examples": [
    {
     "en": "{t|Do} you like {v|playing} basketball?",
     "ar": "هل تحبّ لعب كرة السلة؟"
    }
   ],
   "tip": "الجواب: Yes, I do. أو No, I don't."
  }
 ],
 "5-1#2": [
  {
   "k": "intro",
   "useEn": "We use {t|need to} for things that are necessary and {t|can} for things we are able to do.",
   "useAr": "نستعمل {t|need to} لما هو لازم، و{t|can} لما نقدر على فعله.",
   "signals": [
    "need to",
    "can",
    "everyone"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|need to / can} + {v|verb}",
   "examples": [
    {
     "en": "You {t|need to} {v|be} strong and fast.",
     "ar": "عليك أن تكون قويّاً وسريعاً."
    },
    {
     "en": "He {t|can} {v|throw} the ball low and high.",
     "ar": "يستطيع أن يرمي الكرة منخفضة وعالية."
    }
   ],
   "tip": "بعد can يأتي الفعل بلا to وبلا s."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|cannot (can't)} + {v|verb}",
   "examples": [
    {
     "en": "I {n|can't} {v|throw} the ball very high.",
     "ar": "لا أستطيع أن أرمي الكرة عالياً جدّاً."
    }
   ],
   "tip": "can't اختصار cannot."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Can} + {s|Subject} + {v|verb}?",
   "examples": [
    {
     "en": "{t|Can} girls {v|play} basketball?",
     "ar": "هل تستطيع البنات لعب كرة السلة؟"
    }
   ],
   "tip": "الجواب: Yes, they can."
  }
 ],
 "6-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|more} + a long adjective + {t|than} to compare two things.",
   "useAr": "نستعمل {t|more} + صفة طويلة + {t|than} للمقارنة بين شيئين.",
   "signals": [
    "more",
    "than",
    "beautiful",
    "expensive"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + is + {t|more} + {v|adjective} + {t|than} + ...",
   "examples": [
    {
     "en": "It's {t|more} {v|beautiful} {t|than} the birds in London.",
     "ar": "إنه أجمل من طيور لندن."
    },
    {
     "en": "A car is {t|more} {v|expensive} {t|than} a bike.",
     "ar": "السيّارة أغلى من الدرّاجة."
    }
   ],
   "tip": "لا نقول more beautifuler؛ إمّا more أو er وليس الاثنين معاً."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + is {n|not} + {t|more} + {v|adjective} + {t|than} + ...",
   "examples": [
    {
     "en": "A bike is {n|not} {t|more} {v|expensive} {t|than} a car.",
     "ar": "الدرّاجة ليست أغلى من السيّارة."
    }
   ]
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Is} + {s|Subject} + {t|more} + {v|adjective} + {t|than} + ...?",
   "examples": [
    {
     "en": "{t|Is} a car {t|more} {v|expensive} {t|than} a bike?",
     "ar": "هل السيّارة أغلى من الدرّاجة؟"
    }
   ],
   "tip": "الجواب: Yes, it is."
  },
  {
   "k": "note",
   "label": "Short adjectives",
   "labelAr": "الصفات القصيرة",
   "body": "الصفات القصيرة مثل cheap وcool وwarm نضيف إليها er فقط: cheaper وcooler وwarmer، ولا نستعمل more معها.",
   "examples": [
    {
     "en": "England is cooler than Palestine.",
     "ar": "إنجلترا أبرد من فلسطين."
    },
    {
     "en": "Volleyball is earlier than football.",
     "ar": "الكرة الطائرة أبكر من كرة القدم."
    }
   ]
  }
 ],
 "6-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|the + adjective-est} or {t|the most + adjective} to say that something is number one among three or more.",
   "useAr": "نستعمل {t|the + الصفة مع est} أو {t|the most + الصفة} لنقول إنّ شيئاً هو الأول بين ثلاثة أشياء أو أكثر.",
   "signals": [
    "the most",
    "the -est",
    "in the street"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + is + {t|the} + {v|adjective-est}  /  {t|the most} + {v|adjective}",
   "examples": [
    {
     "en": "The yellow car is {t|the} {v|cheapest}.",
     "ar": "السيّارة الصفراء هي الأرخص."
    },
    {
     "en": "That's {t|the most} {v|expensive} house in that street.",
     "ar": "هذا أغلى بيت في ذلك الشارع."
    }
   ],
   "tip": "لا ننسى the قبل صيغة التفضيل."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + is {n|not} + {t|the most} + {v|adjective}",
   "examples": [
    {
     "en": "This house is {n|not} {t|the most} {v|expensive}.",
     "ar": "هذا البيت ليس الأغلى."
    }
   ]
  },
  {
   "k": "note",
   "label": "Spelling",
   "labelAr": "الإملاء",
   "body": "big ← the biggest، hot ← the hottest (نكرّر الحرف الأخير)، dirty ← the dirtiest (y تصبح iest)، وcool ← the coolest.",
   "examples": [
    {
     "en": "August is the hottest month.",
     "ar": "آب أشدّ الشهور حرّاً."
    },
    {
     "en": "Big cars are the dirtiest.",
     "ar": "السيّارات الكبيرة هي الأوسخ."
    }
   ]
  }
 ],
 "6-1#2": [
  {
   "k": "intro",
   "useEn": "We use {t|Which} + noun to ask about a choice between things.",
   "useAr": "نستعمل {t|Which} + اسم للسؤال عن الاختيار بين أشياء.",
   "signals": [
    "Which",
    "this one",
    "that one"
   ]
  },
  {
   "k": "pos",
   "label": "Answer",
   "labelAr": "الجواب",
   "formula": "{s|I} + {v|like} + this one / that one.",
   "examples": [
    {
     "en": "{s|I} {v|like} this one.",
     "ar": "تعجبني هذه."
    },
    {
     "en": "{s|I} {v|like} the red one.",
     "ar": "تعجبني الحمراء."
    }
   ],
   "tip": "نستعمل one لنتجنّب تكرار الاسم."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Which} + noun + {t|do / does} + {s|subject} + {v|verb}?",
   "examples": [
    {
     "en": "{t|Which} car {t|do} you {v|like}?",
     "ar": "أيّ سيّارة تعجبك؟"
    },
    {
     "en": "{t|Which} house {t|does} Ben's mum {v|like}?",
     "ar": "أيّ بيت تحبّه أمّ بن؟"
    }
   ],
   "tip": "مع he / she / الاسم المفرد نستعمل does."
  }
 ],
 "7-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|-er / -est} with short adjectives and {t|more / most} with long adjectives to compare things.",
   "useAr": "نستعمل {t|-er / -est} مع الصفات القصيرة و{t|more / most} مع الصفات الطويلة للمقارنة بين الأشياء.",
   "signals": [
    "than",
    "the fastest",
    "more … than",
    "the most"
   ]
  },
  {
   "k": "pos",
   "label": "Short adjectives",
   "labelAr": "الصفات القصيرة",
   "formula": "{s|Subject} + {t|is} + {v|adj + er} + {t|than} …",
   "examples": [
    {
     "en": "Basketball {t|is} {v|faster} {t|than} tennis.",
     "ar": "كرة السلة أسرع من التنس."
    },
    {
     "en": "A bus {t|is} {v|wider} {t|than} a car.",
     "ar": "الحافلة أعرض من السيّارة."
    }
   ],
   "tip": "وللتفضيل نقول: the + adj + est (the fastest)."
  },
  {
   "k": "pos",
   "label": "Long adjectives",
   "labelAr": "الصفات الطويلة",
   "formula": "{s|Subject} + {t|is} + {v|more + adj} + {t|than} …",
   "examples": [
    {
     "en": "The tiger {t|is} {v|more interesting} {t|than} a lion.",
     "ar": "النمر أكثر إثارة للاهتمام من الأسد."
    },
    {
     "en": "It's {t|the most} {v|exciting} animal.",
     "ar": "إنه أكثر الحيوانات إثارة."
    }
   ],
   "tip": "لا نكتب more مع -er معاً (لا نقول more faster)."
  },
  {
   "k": "note",
   "label": "Spelling",
   "labelAr": "الإملاء",
   "body": "wide ← wider / widest (نضيف r أو st فقط). thin ← thinner / thinnest (نُضاعف الحرف الأخير). heavy ← heavier / heaviest (نبدّل y بـ i).",
   "examples": [
    {
     "en": "thin → {v|thinner} → {v|thinnest}",
     "ar": "رفيع ← أرفع ← الأرفع"
    },
    {
     "en": "heavy → {v|heavier} → {v|heaviest}",
     "ar": "ثقيل ← أثقل ← الأثقل"
    }
   ]
  }
 ],
 "7-1#1": [
  {
   "k": "intro",
   "useEn": "{t|Good} and {t|bad} are special. They change to {t|better / best} and {t|worse / worst}.",
   "useAr": "الصفتان {t|good} و{t|bad} خاصّتان، فتتحوّلان إلى {t|better / best} و{t|worse / worst}.",
   "signals": [
    "better than",
    "the best",
    "worse than",
    "the worst",
    "getting better"
   ]
  },
  {
   "k": "pos",
   "label": "Good",
   "labelAr": "جيّد",
   "formula": "{s|Subject} + {t|is} + {v|better} + {t|than} … / {t|the} {v|best}",
   "examples": [
    {
     "en": "I am getting {v|better} at English.",
     "ar": "أنا أتحسّن في اللغة الإنجليزية."
    },
    {
     "en": "Coming first is {t|the} {v|best}.",
     "ar": "المركز الأول هو الأفضل."
    }
   ],
   "tip": "good → better → best."
  },
  {
   "k": "pos",
   "label": "Bad",
   "labelAr": "سيّئ",
   "formula": "{s|Subject} + {t|is} + {v|worse} + {t|than} … / {t|the} {v|worst}",
   "examples": [
    {
     "en": "The weather is going to get {v|worse}.",
     "ar": "سيصبح الطقس أسوأ."
    },
    {
     "en": "It's {t|the} {v|worst} weather to play football.",
     "ar": "إنه أسوأ طقس للعب كرة القدم."
    }
   ],
   "tip": "bad → worse → worst."
  },
  {
   "k": "note",
   "label": "Don't say",
   "labelAr": "لا تقل",
   "body": "لا نقول gooder ولا more good ولا badder ولا more bad.",
   "examples": [
    {
     "en": "✗ gooder → ✓ {v|better}",
     "ar": "الصحيح: better"
    },
    {
     "en": "✗ more bad → ✓ {v|worse}",
     "ar": "الصحيح: worse"
    }
   ]
  }
 ],
 "7-1#2": [
  {
   "k": "intro",
   "useEn": "We use {t|Which … or …?} to ask someone to choose between two things.",
   "useAr": "نستعمل {t|Which … or …؟} لنطلب من المخاطَب أن يختار بين شيئين.",
   "signals": [
    "Which",
    "or",
    "?"
   ]
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Which} + {t|is} + {v|comparative} + , + {s|A} + {t|or} + {s|B} + ?",
   "examples": [
    {
     "en": "{t|Which} is {v|faster}, {s|swimming} {t|or} {s|running}?",
     "ar": "أيّهما أسرع: السباحة أم الجري؟"
    },
    {
     "en": "{t|Which} is {v|more interesting}, {s|cartoons} {t|or} {s|sports}?",
     "ar": "أيّهما أكثر إثارة للاهتمام: الرسوم المتحرّكة أم الرياضة؟"
    }
   ],
   "tip": "الأسئلة كلّها تنتهي بعلامة الاستفهام."
  },
  {
   "k": "pos",
   "label": "Answer",
   "labelAr": "الجواب",
   "formula": "{s|A / B} + {t|is} + {v|comparative} + {t|than} …",
   "examples": [
    {
     "en": "{s|Running} {t|is} {v|faster} {t|than} swimming.",
     "ar": "الجري أسرع من السباحة."
    }
   ],
   "tip": "نختار أحد الشيئين ونجيب بجملة كاملة."
  },
  {
   "k": "note",
   "label": "Remember",
   "labelAr": "تذكّر",
   "body": "ابدأ الجملة بحرف كبير (Which) وانهِها بعلامة الاستفهام (?).",
   "examples": [
    {
     "en": "{t|Which} is {v|worse}, snowy {t|or} windy weather?",
     "ar": "أيّهما أسوأ: الطقس الثلجي أم العاصف؟"
    }
   ]
  }
 ],
 "8-1#0": [
  {
   "k": "intro",
   "useEn": "We use the {t|past simple} for things that happened and finished. With regular verbs we add {t|-ed}.",
   "useAr": "نستعمل {t|الماضي البسيط} لما حدث وانتهى. ومع الأفعال المنتظمة نضيف {t|-ed}.",
   "signals": [
    "yesterday",
    "last summer",
    "last night",
    "in the summer"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {v|V-ed}",
   "examples": [
    {
     "en": "Amy {v|showed} Rania her storybook.",
     "ar": "أرَت إيمي رانيا كتاب قصّتها."
    },
    {
     "en": "Her aunt {v|looked} like a princess.",
     "ar": "كانت عمّتها تبدو مثل أميرة."
    }
   ],
   "tip": "الفعل الذي ينتهي بـ e نضيف له d فقط (like ← liked)."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|did not} + {v|V}",
   "examples": [
    {
     "en": "Ben's dad {n|did not} {v|want} to drive for six hours again.",
     "ar": "لم يرغب أبو بن في القيادة ست ساعات مرّة أخرى."
    }
   ],
   "tip": "بعد did not نرجع إلى الفعل الأصلي (want وليس wanted)."
  },
  {
   "k": "note",
   "label": "Remember",
   "labelAr": "تذكّر",
   "body": "ابدأ الجملة بحرف كبير، وإذا كتبت الاسم فاجعل أول حرف منه كبيراً أيضاً (Amy، Omar).",
   "examples": [
    {
     "en": "{s|Omar} {v|played} sports.",
     "ar": "لعب عمر الرياضة."
    }
   ]
  }
 ],
 "8-1#1": [
  {
   "k": "intro",
   "useEn": "Some verbs are {t|irregular}. They change in the past and do not take {t|-ed}.",
   "useAr": "بعض الأفعال {t|شاذّة}: تتغيّر في الماضي ولا تأخذ {t|-ed}.",
   "signals": [
    "went",
    "wore",
    "took",
    "got",
    "came",
    "did"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {v|irregular past}",
   "examples": [
    {
     "en": "Ben {v|went} in his uncle's boat.",
     "ar": "ركب بن قارب عمّه."
    },
    {
     "en": "Amy {v|wore} a yellow dress.",
     "ar": "ارتدت إيمي فستاناً أصفر."
    },
    {
     "en": "Ben {v|took} lots of photos of mountains.",
     "ar": "التقط بن صوراً كثيرة للجبال."
    }
   ],
   "tip": "احفظ: go ← went، wear ← wore، take ← took، get ← got."
  },
  {
   "k": "note",
   "label": "More irregular verbs",
   "labelAr": "أفعال شاذّة أخرى",
   "body": "come ← came، do ← did، sleep ← slept. لا نقول goed ولا taked ولا weared.",
   "examples": [
    {
     "en": "My uncle {v|came} first!",
     "ar": "جاء عمّي الأول!"
    },
    {
     "en": "I {v|slept} early.",
     "ar": "نمتُ باكراً."
    }
   ]
  }
 ],
 "8-1#2": [
  {
   "k": "intro",
   "useEn": "We ask about yesterday with {t|did} and about now with {t|is / are + V-ing}. We answer in the {t|same tense}.",
   "useAr": "نسأل عن الأمس بـ{t|did} وعن الآن بـ{t|is / are + V-ing}، ونجيب بـ{t|الزمن نفسه}.",
   "signals": [
    "yesterday",
    "now",
    "What did",
    "What are"
   ]
  },
  {
   "k": "q",
   "label": "Question (yesterday)",
   "labelAr": "السؤال عن الأمس",
   "formula": "{t|What} + {t|did} + {s|Subject} + {v|do} + {t|yesterday}?",
   "examples": [
    {
     "en": "{t|What} {t|did} {s|they} {v|do} yesterday?",
     "ar": "ماذا فعلوا أمس؟"
    }
   ]
  },
  {
   "k": "pos",
   "label": "Answer (yesterday)",
   "labelAr": "الجواب عن الأمس",
   "formula": "{s|Subject} + {v|V-ed / irregular past}",
   "examples": [
    {
     "en": "{s|They} {v|watched} TV.",
     "ar": "شاهدوا التلفاز."
    },
    {
     "en": "{s|He} {v|brushed} his teeth.",
     "ar": "نظّف أسنانه."
    }
   ],
   "tip": "الجواب بالماضي لأنّ السؤال بالماضي."
  },
  {
   "k": "pos",
   "label": "Answer (now)",
   "labelAr": "الجواب عن الآن",
   "formula": "{s|Subject} + {t|is / are} + {v|V-ing}",
   "examples": [
    {
     "en": "{s|He} {t|is} {v|brushing} his teeth.",
     "ar": "إنه ينظّف أسنانه الآن."
    }
   ],
   "tip": "الآن: is / are + V-ing."
  }
 ],
 "9-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|didn't} + {v|base verb} to say something did not happen in the past.",
   "useAr": "نستعمل {t|didn't} + {v|الفعل الأصلي} لنقول إنّ شيئاً لم يحدث في الماضي.",
   "signals": [
    "yesterday",
    "last week",
    "didn't"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {v|V2 (past form)}",
   "examples": [
    {
     "en": "The wolf {v|took} the goat.",
     "ar": "أخذ الذئب الماعز."
    },
    {
     "en": "He {v|hid} behind a tree.",
     "ar": "اختبأ خلف شجرة."
    }
   ],
   "tip": "في المثبت نستعمل صيغة الماضي: took وhid وsaw."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "المنفي",
   "formula": "{s|Subject} + {n|didn't} + {v|V (base)}",
   "examples": [
    {
     "en": "I {n|didn't} {v|take} it.",
     "ar": "لم آخذه."
    },
    {
     "en": "The farmer {n|didn't} {v|laugh}.",
     "ar": "لم يضحك المزارع."
    }
   ],
   "tip": "بعد didn't يرجع الفعل إلى أصله: didn't take لا didn't took."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Did} + {s|subject} + {v|V (base)}?",
   "examples": [
    {
     "en": "{t|Did} the wolf {v|take} the goat?",
     "ar": "هل أخذ الذئب الماعز؟"
    }
   ],
   "tip": "الجواب المختصر: No, he didn't."
  },
  {
   "k": "note",
   "label": "Note",
   "labelAr": "ملاحظة",
   "body": "did وdidn't يحملان معنى الماضي وحدهما، فلا نضيف -ed ولا نستعمل V2 معهما.",
   "examples": [
    {
     "en": "He didn't see the goat.",
     "ar": "لم يرَ الماعز."
    }
   ]
  }
 ],
 "9-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|Did} to ask about the past. The answer is {v|Yes, I did} or {n|No, I didn't}.",
   "useAr": "نستعمل {t|Did} لنسأل عن الماضي. والجواب {v|Yes, I did} أو {n|No, I didn't}.",
   "signals": [
    "yesterday",
    "last week",
    "Did"
   ]
  },
  {
   "k": "pos",
   "label": "Yes / No questions",
   "labelAr": "أسئلة نعم/لا",
   "formula": "{t|Did} + {s|subject} + {v|V (base)}?",
   "examples": [
    {
     "en": "{t|Did} you {v|see} your friend yesterday?",
     "ar": "هل رأيتَ صديقك أمس؟"
    },
    {
     "en": "{t|Did} the wolf {v|laugh}?",
     "ar": "هل ضحك الذئب؟"
    }
   ],
   "tip": "الجواب: Yes, he did. / No, he didn't."
  },
  {
   "k": "q",
   "label": "Wh- questions",
   "labelAr": "أسئلة المعلومات",
   "formula": "{t|Wh-word} + did + {s|subject} + {v|V (base)}?",
   "examples": [
    {
     "en": "Where {t|did} you {v|go} yesterday?",
     "ar": "إلى أين ذهبتَ أمس؟"
    },
    {
     "en": "What {t|did} you {v|buy} last week?",
     "ar": "ماذا اشتريتَ الأسبوع الماضي؟"
    }
   ],
   "tip": "الجواب بجملة كاملة: I went to the market."
  },
  {
   "k": "note",
   "label": "Note",
   "labelAr": "ملاحظة",
   "body": "بعد Did يأتي الفعل بصورته الأصلية دائماً: Did he take? لا Did he took?",
   "examples": [
    {
     "en": "Did the farmer get the goat?",
     "ar": "هل حصل المزارع على الماعز؟"
    }
   ]
  }
 ],
 "9-1#2": [
  {
   "k": "intro",
   "useEn": "We use {t|was} and {t|were} for the past of {v|am / is / are}.",
   "useAr": "نستعمل {t|was} و{t|were} للماضي من {v|am / is / are}.",
   "signals": [
    "yesterday",
    "last Monday",
    "was / were"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|I / he / she / it} + {v|was}  ·  {s|you / we / they} + {v|were}",
   "examples": [
    {
     "en": "The wolf {v|was} clever.",
     "ar": "كان الذئب ذكيّاً."
    },
    {
     "en": "Both shoes {v|were} on the road.",
     "ar": "كانت الفردتان على الطريق."
    }
   ],
   "tip": "المفرد مع was، والجمع مع were."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "المنفي",
   "formula": "{s|Subject} + {v|was / were} + {n|not}",
   "examples": [
    {
     "en": "The farmer {v|was} {n|not} happy.",
     "ar": "لم يكن المزارع سعيداً."
    },
    {
     "en": "They {v|were} {n|not} at home.",
     "ar": "لم يكونوا في البيت."
    }
   ],
   "tip": "الاختصار: wasn't وweren't."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{v|Was / Were} + {s|subject} + ...?",
   "examples": [
    {
     "en": "{v|Was} the wolf clever?",
     "ar": "هل كان الذئب ذكيّاً؟"
    },
    {
     "en": "{v|Were} they at the market?",
     "ar": "هل كانوا في السوق؟"
    }
   ],
   "tip": "الجواب: Yes, he was. / No, they weren't."
  }
 ],
 "10-1#0": [
  {
   "k": "intro",
   "useEn": "We use the {t|past simple} for things that happened and finished. For regular verbs we add {v|-ed}.",
   "useAr": "نستعمل {t|الماضي البسيط} لما حدث وانتهى. وفي الأفعال المنتظمة نضيف {v|-ed}.",
   "signals": [
    "last weekend",
    "yesterday",
    "last week"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {v|V-ed}",
   "examples": [
    {
     "en": "The family {v|visited} the zoo.",
     "ar": "زارت العائلة حديقة الحيوان."
    },
    {
     "en": "Rania {v|liked} the rabbits.",
     "ar": "أحبّت رانيا الأرانب."
    }
   ],
   "tip": "الفعل الذي ينتهي بـ e نضيف له d فقط: like ← liked."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "المنفي",
   "formula": "{s|Subject} + {n|didn't} + {v|V (base)}",
   "examples": [
    {
     "en": "Omar {n|didn't} {v|touch} the rabbit.",
     "ar": "لم يلمس عمر الأرنب."
    },
    {
     "en": "The car {n|didn't} {v|move}.",
     "ar": "لم تتحرّك السيارة."
    }
   ],
   "tip": "في النفي يرجع الفعل إلى أصله بلا -ed."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Did} + {s|subject} + {v|V (base)}?",
   "examples": [
    {
     "en": "{t|Did} you {v|play} yesterday?",
     "ar": "هل لعبتَ أمس؟"
    }
   ],
   "tip": "الجواب: Yes, I did. / No, I didn't."
  }
 ],
 "10-1#1": [
  {
   "k": "intro",
   "useEn": "Some verbs are {t|irregular}. They do not take -ed. We must learn their {v|past form}.",
   "useAr": "بعض الأفعال {t|شاذّة}: لا تأخذ -ed، وعلينا أن نحفظ {v|صيغة الماضي} لها.",
   "signals": [
    "last weekend",
    "yesterday",
    "then"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {v|V2 (irregular)}",
   "examples": [
    {
     "en": "The family {v|went} to a restaurant.",
     "ar": "ذهبت العائلة إلى مطعم."
    },
    {
     "en": "Mum, Omar and Rania {v|sang}.",
     "ar": "غنّت الأم وعمر ورانيا."
    }
   ],
   "tip": "go ← went ، see ← saw ، sing ← sang ، get ← got ، give ← gave."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "المنفي",
   "formula": "{s|Subject} + {n|didn't} + {v|V (base)}",
   "examples": [
    {
     "en": "They {n|didn't} {v|see} the giraffe.",
     "ar": "لم يروا الزرافة."
    },
    {
     "en": "I {n|didn't} {v|go} to the zoo.",
     "ar": "لم أذهب إلى حديقة الحيوان."
    }
   ],
   "tip": "في النفي نعود إلى الفعل الأصلي: didn't go لا didn't went."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Did} + {s|subject} + {v|V (base)}?",
   "examples": [
    {
     "en": "{t|Did} the family {v|go} to the zoo?",
     "ar": "هل ذهبت العائلة إلى حديقة الحيوان؟"
    }
   ],
   "tip": "الجواب: Yes, they did."
  },
  {
   "k": "note",
   "label": "Note",
   "labelAr": "ملاحظة",
   "body": "أزواج الأفعال الشاذّة في الوحدة: drive ← drove ، sit ← sat ، sing ← sang ، give ← gave.",
   "examples": [
    {
     "en": "Dad drove the car.",
     "ar": "قاد الأب السيارة."
    }
   ]
  }
 ],
 "10-1#2": [
  {
   "k": "intro",
   "useEn": "We use {t|some} in positive sentences and {t|any} in negatives and questions. {t|These} is near, {t|those} is far.",
   "useAr": "نستعمل {t|some} في المثبت، و{t|any} في النفي والأسئلة. و{t|these} للقريب، و{t|those} للبعيد.",
   "signals": [
    "some",
    "any",
    "these / those"
   ]
  },
  {
   "k": "pos",
   "label": "Positive (some)",
   "labelAr": "المثبت (some)",
   "formula": "{s|Subject} + verb + {t|some} + {v|noun}",
   "examples": [
    {
     "en": "Can I have {t|some} apples?",
     "ar": "هل يمكنني بعض التفّاح؟"
    },
    {
     "en": "Eat your meat and {t|some} vegetables.",
     "ar": "كُل لحمك وبعض الخضار."
    }
   ],
   "tip": "some تُستعمل أيضاً في الطلب اللطيف."
  },
  {
   "k": "neg",
   "label": "Negative (any)",
   "labelAr": "المنفي (any)",
   "formula": "{s|Subject} + {n|don't / didn't} + verb + {t|any} + {v|noun}",
   "examples": [
    {
     "en": "I {n|don't} have {t|any} green apples.",
     "ar": "ليس عندي أيّ تفّاح أخضر."
    },
    {
     "en": "I {n|don't} want {t|any} of these books.",
     "ar": "لا أريد أيّاً من هذه الكتب."
    }
   ],
   "tip": "في النفي نستعمل any لا some."
  },
  {
   "k": "q",
   "label": "Question (any)",
   "labelAr": "السؤال (any)",
   "formula": "{t|Do / Are there} + {t|any} + {v|noun}?",
   "examples": [
    {
     "en": "Do we have {t|any} sweaters?",
     "ar": "هل لدينا أيّ سترات؟"
    },
    {
     "en": "Are there {t|any} grapes?",
     "ar": "هل هناك عنب؟"
    }
   ],
   "tip": "في السؤال نستعمل any غالباً."
  },
  {
   "k": "note",
   "label": "These / those",
   "labelAr": "هذه وتلك",
   "body": "these = هذه/هؤلاء (القريب)، those = تلك/أولئك (البعيد). نستعملهما مع الجمع.",
   "examples": [
    {
     "en": "I don't want these t-shirts, I want those trousers.",
     "ar": "لا أريد هذه القمصان، أريد تلك السراويل."
    },
    {
     "en": "Those rabbits aren't more beautiful.",
     "ar": "تلك الأرانب ليست أجمل."
    }
   ]
  }
 ],
 "11-1#0": [
  {
   "k": "intro",
   "useEn": "We use the {t|past simple} to talk about things that {t|happened and finished} in the past.",
   "useAr": "نستعمل {t|الماضي البسيط} للحديث عن أمورٍ {t|حدثت وانتهت} في الماضي.",
   "signals": [
    "last summer",
    "yesterday",
    "last week",
    "that day"
   ]
  },
  {
   "k": "pos",
   "label": "Regular verbs",
   "labelAr": "الأفعال المنتظمة",
   "formula": "{s|Subject} + {v|V + ed}",
   "examples": [
    {
     "en": "Omar {v|looked} at the photos on Ben's blog.",
     "ar": "نظر عمر إلى الصور في مدوّنة بن."
    },
    {
     "en": "Amy {v|liked} the photo of the two families.",
     "ar": "أعجبت إيمي بصورة العائلتين."
    }
   ],
   "tip": "نضيف ed إلى آخر الفعل: look → looked."
  },
  {
   "k": "pos",
   "label": "Irregular verbs",
   "labelAr": "الأفعال الشاذّة",
   "formula": "{s|Subject} + {v|V2 (special form)}",
   "examples": [
    {
     "en": "Ben {v|told} Omar about his leg.",
     "ar": "أخبر بن عمر عن ساقه."
    },
    {
     "en": "Ben {v|broke} his leg at the football game.",
     "ar": "كسر بن ساقه في مباراة كرة القدم."
    },
    {
     "en": "We {v|ate} rice and chicken.",
     "ar": "أكلنا الأرزّ والدجاج."
    }
   ],
   "tip": "تُحفظ هذه الأفعال: tell/told، break/broke، take/took، write/wrote، go/went، win/won."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|didn't} + {v|V1}",
   "examples": [
    {
     "en": "Ben {n|didn't} {v|break} his arm. He broke his leg.",
     "ar": "لم يكسر بن ذراعه. بل كسر ساقه."
    }
   ]
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Did} + {s|Subject} + {v|V1}?",
   "examples": [
    {
     "en": "{t|Did} {s|Omar} {v|read} about Ben in his blog?",
     "ar": "هل قرأ عمر عن بن في مدوّنته؟"
    },
    {
     "en": "What {t|did} {s|they} {v|do}?",
     "ar": "ماذا فعلوا؟"
    }
   ]
  }
 ],
 "11-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|object pronouns} after a verb or a preposition, so we don't say the same name again.",
   "useAr": "نستعمل {t|ضمائر المفعول} بعد الفعل أو حرف الجرّ حتى لا نكرّر الاسم نفسه.",
   "signals": [
    "me",
    "him",
    "her",
    "us",
    "them"
   ]
  },
  {
   "k": "pos",
   "label": "After a verb",
   "labelAr": "بعد الفعل",
   "formula": "{s|Subject} + {v|verb} + {t|me / him / her / us / them}",
   "examples": [
    {
     "en": "My dad took {t|me} to the hospital.",
     "ar": "أخذني أبي إلى المستشفى."
    },
    {
     "en": "Let's ask {t|her} to come too.",
     "ar": "لنطلب منها أن تأتي أيضاً."
    }
   ],
   "tip": "him للمذكّر، her للمؤنّث، them للجمع."
  },
  {
   "k": "pos",
   "label": "After a preposition",
   "labelAr": "بعد حرف الجرّ",
   "formula": "{s|Subject} + {v|verb} + {t|preposition} + {t|him / her / them}",
   "examples": [
    {
     "en": "Look {t|at} {t|them}!",
     "ar": "انظر إليهم!"
    },
    {
     "en": "Please talk {t|to} {t|her}.",
     "ar": "تحدّث معها من فضلك."
    }
   ]
  },
  {
   "k": "note",
   "label": "The pairs",
   "labelAr": "الأزواج",
   "body": "I → {t|me}\nhe → {t|him}\nshe → {t|her}\nwe → {t|us}\nthey → {t|them}\nyou, it → {t|you, it} (لا يتغيّران)",
   "examples": [
    {
     "en": "Ben's dad took {t|him} to the hospital.",
     "ar": "أخذه والد بن إلى المستشفى."
    }
   ]
  }
 ],
 "12-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|be + going to} to talk about {t|plans} for the future, things we are going to do.",
   "useAr": "نستعمل {t|be + going to} للحديث عن {t|الخطط} المستقبلية، أي ما سنفعله.",
   "signals": [
    "tomorrow",
    "next October",
    "next month",
    "in five minutes"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|am / is / are} + {t|going to} + {v|V1}",
   "examples": [
    {
     "en": "We're {t|going to} {v|visit} Ein Kenya.",
     "ar": "سنزور عين كينيا."
    },
    {
     "en": "They are {t|going to} {v|pick} olives.",
     "ar": "سيقطفون الزيتون."
    }
   ],
   "tip": "بعد going to نكتب الفعل بصيغته الأولى بلا s ولا ing."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {t|am / is / are} + {n|not} + {t|going to} + {v|V1}",
   "examples": [
    {
     "en": "I'm {n|not} {t|going to} {v|tell} Omar today.",
     "ar": "لن أخبر عمر اليوم."
    }
   ]
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Am / Is / Are} + {s|Subject} + {t|going to} + {v|V1}?",
   "examples": [
    {
     "en": "{t|Are} {s|you} {t|going to} {v|visit} Ein Kenya?",
     "ar": "هل ستزور عين كينيا؟"
    },
    {
     "en": "What {t|are} {s|you} {t|going to} {v|do} tomorrow?",
     "ar": "ماذا ستفعل غداً؟"
    }
   ]
  },
  {
   "k": "note",
   "label": "Short answers",
   "labelAr": "إجابات قصيرة",
   "body": "Yes, we {t|are}. / No, we {t|aren't}.\nYes, I {t|am}. / No, I {t|'m not}.\nYes, he {t|is}. / No, he {t|isn't}.",
   "examples": [
    {
     "en": "Yes, we're going to see the animals and birds.",
     "ar": "نعم، سنرى الحيوانات والطيور."
    }
   ]
  }
 ],
 "12-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|time words} to say {t|when} something is going to happen and in which {t|order}.",
   "useAr": "نستعمل {t|كلمات الزمن} لنقول {t|متى} سيحدث الأمر وبأيّ {t|ترتيب}.",
   "signals": [
    "tomorrow",
    "next",
    "before",
    "after",
    "last"
   ]
  },
  {
   "k": "pos",
   "label": "Future time",
   "labelAr": "زمن المستقبل",
   "formula": "{s|Subject} + {t|am / is / are going to} + {v|V1} + {t|tomorrow / next ...}",
   "examples": [
    {
     "en": "I'm going to tell Omar {t|tomorrow}.",
     "ar": "سأخبر عمر غداً."
    },
    {
     "en": "We're going {t|next} October.",
     "ar": "سنذهب في تشرين الأول القادم."
    }
   ],
   "tip": "next للمستقبل وlast للماضي: next October ≠ last October."
  },
  {
   "k": "note",
   "label": "Order of events",
   "labelAr": "ترتيب الأحداث",
   "body": "{t|before} = قبل\n{t|after} = بعد\nJerusalem {t|before} Ramallah\nBethlehem {t|before} Hebron\nGaza {t|after} Hebron",
   "examples": [
    {
     "en": "{t|Before} lunch visit the old ruins.",
     "ar": "قبل الغداء زُر الآثار القديمة."
    },
    {
     "en": "{t|After} Hebron they are going to arrive in Gaza.",
     "ar": "بعد الخليل سيصلون إلى غزة."
    }
   ]
  },
  {
   "k": "note",
   "label": "Past or future?",
   "labelAr": "ماضٍ أم مستقبل؟",
   "body": "{t|last} summer / yesterday   → الماضي\n{t|next} October / tomorrow → المستقبل",
   "examples": [
    {
     "en": "Ben is going to tell Omar tomorrow.",
     "ar": "سيخبر بن عمر غداً."
    }
   ]
  }
 ],
 "13-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|Can I …?} to ask for {t|permission} or to borrow something.",
   "useAr": "نستعمل {t|Can I …؟} لنطلب {t|الإذن} أو لنستعير شيئاً.",
   "signals": [
    "Can I",
    "Can we",
    "please",
    "Sure!",
    "Here you are"
   ]
  },
  {
   "k": "pos",
   "label": "Asking",
   "labelAr": "طلب الإذن",
   "formula": "{t|Can} + {s|I / we} + {v|verb} + please?",
   "examples": [
    {
     "en": "{t|Can} {s|I} {v|try} your mobile phone please?",
     "ar": "هل أستطيع أن أجرّب هاتفك المحمول من فضلك؟"
    },
    {
     "en": "{t|Can} {s|we} {v|watch} the cartoons?",
     "ar": "هل نستطيع أن نشاهد الرسوم المتحرّكة؟"
    }
   ],
   "tip": "بعد can نكتب الفعل الأصلي دون s أو ing أو ed."
  },
  {
   "k": "q",
   "label": "With 'borrow'",
   "labelAr": "الاستعارة",
   "formula": "{t|Can} {s|I} {v|borrow} + {t|something} + please?",
   "examples": [
    {
     "en": "{t|Can} {s|I} {v|borrow} your bike, please?",
     "ar": "هل أستطيع أن أستعير دراجتك من فضلك؟"
    },
    {
     "en": "Rania, {t|can} {s|I} {v|borrow} your mobile phone again, please?",
     "ar": "يا رانيا، هل أستطيع أن أستعير هاتفك المحمول مرّة أخرى من فضلك؟"
    }
   ]
  },
  {
   "k": "note",
   "label": "Answering",
   "labelAr": "الجواب",
   "body": "نجيب بكلمات مهذّبة: Sure! أو OK. وعندما نُعطي الشيء نقول Here you are (تفضّل).",
   "examples": [
    {
     "en": "Can I play this game? – Sure!",
     "ar": "هل أستطيع أن ألعب هذه اللعبة؟ – طبعاً!"
    },
    {
     "en": "Omar, give me the remote control please. – Sure! Here you are.",
     "ar": "يا عمر، أعطني جهاز التحكّم من فضلك. – طبعاً! تفضّل."
    }
   ]
  }
 ],
 "13-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|You + verb} or {t|You need to + verb} to explain what to do with a machine.",
   "useAr": "نستعمل {t|You + فعل} أو {t|You need to + فعل} لنشرح ما يجب فعله بجهاز.",
   "signals": [
    "first",
    "next",
    "then",
    "You need to",
    "press",
    "click"
   ]
  },
  {
   "k": "pos",
   "label": "Steps",
   "labelAr": "الخطوات",
   "formula": "{s|You} + {v|verb} + {t|the button / the mouse}",
   "examples": [
    {
     "en": "{s|You} {v|press} the blue button to turn on the mobile phone.",
     "ar": "تضغط الزرّ الأزرق لتُشغّل الهاتف المحمول."
    },
    {
     "en": "{t|Next} {s|you} {v|press} the green button.",
     "ar": "بعد ذلك تضغط الزرّ الأخضر."
    }
   ],
   "tip": "كلمة Next تعني «بعد ذلك»، وFirst تعني «أوّلاً»."
  },
  {
   "k": "pos",
   "label": "Need to",
   "labelAr": "عليك أن",
   "formula": "{s|You} + {t|need to} + {v|verb}",
   "examples": [
    {
     "en": "{s|You} {t|need to} {v|press} this button.",
     "ar": "عليك أن تضغط هذا الزرّ."
    },
    {
     "en": "{s|You} {t|need to} {v|click} the mouse to choose the game.",
     "ar": "عليك أن تنقر بالفأرة لتختار اللعبة."
    }
   ]
  },
  {
   "k": "note",
   "label": "Short commands",
   "labelAr": "الأمر المباشر",
   "body": "يمكن أن نبدأ بالفعل مباشرةً بلا You، وتُضاف please للأدب.",
   "examples": [
    {
     "en": "Click on the mouse.",
     "ar": "انقر بالفأرة."
    },
    {
     "en": "Please turn on the light.",
     "ar": "من فضلك أشعل الضوء."
    }
   ]
  }
 ],
 "14-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|will} to talk about the {t|future}: things that will happen later.",
   "useAr": "نستعمل {t|will} للكلام عن {t|المستقبل}: أمورٍ ستحدث فيما بعد.",
   "signals": [
    "in the future",
    "one hundred years from now",
    "will",
    "won't",
    "tomorrow"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|will} + {v|verb}",
   "examples": [
    {
     "en": "People {t|will} {v|live} on the moon.",
     "ar": "سيعيش الناس على القمر."
    },
    {
     "en": "Everyone {t|will} {v|wear} spacesuits.",
     "ar": "سيرتدي الجميع بدلات الفضاء."
    }
   ],
   "tip": "will بعدها فعل أصلي، ولا نضيف s حتى مع he / she."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|won't} + {v|verb}",
   "examples": [
    {
     "en": "Children {n|won't} {v|go} to school.",
     "ar": "لن يذهب الأطفال إلى المدرسة."
    },
    {
     "en": "People {n|won't} {v|do} the cleaning. Robots will help them.",
     "ar": "لن يقوم الناس بالتنظيف. ستساعدهم الروبوتات."
    }
   ]
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Will} + {s|subject} + {v|verb}?",
   "examples": [
    {
     "en": "{t|Will} {s|everyone} {v|have} a light and cheap computer?",
     "ar": "هل سيملك الجميع حاسوباً خفيفاً ورخيصاً؟"
    }
   ]
  },
  {
   "k": "note",
   "label": "There will be",
   "labelAr": "ستوجد",
   "body": "للكلام عن وجود شيء في المستقبل نقول There will be + اسم.",
   "examples": [
    {
     "en": "There will be robots.",
     "ar": "ستوجد روبوتات."
    },
    {
     "en": "There will be cheap and light computers.",
     "ar": "ستوجد حواسيب رخيصة وخفيفة."
    }
   ]
  }
 ],
 "14-1#1": [
  {
   "k": "intro",
   "useEn": "To ask about the future we use {t|Wh- + will} or {t|Will + subject}.",
   "useAr": "لنسأل عن المستقبل نستعمل {t|كلمة سؤال + will} أو {t|Will + الفاعل}.",
   "signals": [
    "What will",
    "Where will",
    "How will",
    "Who will",
    "Will …?"
   ]
  },
  {
   "k": "pos",
   "label": "Wh- questions",
   "labelAr": "أسئلة المعلومات",
   "formula": "{t|Wh-word} + {t|will} + {s|subject} + {v|verb}?",
   "examples": [
    {
     "en": "{t|Where} {t|will} {s|people} {v|live}?",
     "ar": "أين سيعيش الناس؟"
    },
    {
     "en": "{t|How} {t|will} {s|people} {v|travel} to outer space?",
     "ar": "كيف سيسافر الناس إلى الفضاء الخارجي؟"
    }
   ],
   "tip": "What للأشياء، Where للمكان، Who للشخص، How للطريقة."
  },
  {
   "k": "q",
   "label": "Yes / No question",
   "labelAr": "سؤال نعم / لا",
   "formula": "{t|Will} + {s|subject} + {v|verb}?",
   "examples": [
    {
     "en": "{t|Will} {s|robots} {v|do} all the work?",
     "ar": "هل ستقوم الروبوتات بكلّ العمل؟"
    }
   ]
  },
  {
   "k": "note",
   "label": "Short answers",
   "labelAr": "الأجوبة المختصرة",
   "body": "نجيب عن سؤال Will بـ Yes, … will. أو No, … won't.",
   "examples": [
    {
     "en": "Will robots help us? – Yes, they will.",
     "ar": "هل ستساعدنا الروبوتات؟ – نعم، ستفعل."
    },
    {
     "en": "Will children go to school? – No, they won't.",
     "ar": "هل سيذهب الأطفال إلى المدرسة؟ – لا، لن يذهبوا."
    }
   ]
  }
 ],
 "14-1#2": [
  {
   "k": "intro",
   "useEn": "We add {t|-er} + {t|than} to a short adjective to {t|compare} two things.",
   "useAr": "نضيف {t|-er} ثم {t|than} إلى الصفة القصيرة {t|لنقارن} بين شيئين.",
   "signals": [
    "smaller than",
    "cheaper than",
    "lighter than",
    "faster than"
   ]
  },
  {
   "k": "pos",
   "label": "Comparing",
   "labelAr": "المقارنة",
   "formula": "{s|Thing} + {t|be} + {v|adjective-er} + {t|than} + {s|thing}",
   "examples": [
    {
     "en": "They will be {v|smaller} and {v|cheaper} {t|than} the computers today.",
     "ar": "ستكون أصغر وأرخص من حواسيب اليوم."
    },
    {
     "en": "A laptop is {v|lighter} {t|than} a computer.",
     "ar": "الحاسوب المحمول أخفّ من الحاسوب المكتبي."
    }
   ],
   "tip": "small ← smaller، cheap ← cheaper، light ← lighter."
  },
  {
   "k": "note",
   "label": "Without than",
   "labelAr": "بلا than",
   "body": "عندما يكون المقارَن معروفاً من الكلام السابق نستغني عن than.",
   "examples": [
    {
     "en": "They will be lighter.",
     "ar": "ستكون أخفّ."
    }
   ]
  }
 ]
};

/* معاني الكلمات الدالّة (تظهر في آخر بطاقات كلّ قاعدة) */
window.LEXORA_SIGNALS_AR = {
 "at the moment": "في هذه اللحظة",
 "now": "الآن",
 "always": "دائماً",
 "every week": "كلّ أسبوع",
 "usually": "عادةً",
 "in the evening": "في المساء",
 "love / like / hate": "أحبّ / يعجبني / أكره",
 "look": "يبدو (نظراً)",
 "smell": "رائحته",
 "taste": "طعمه",
 "sound": "يبدو (صوتاً)",
 "feel": "يشعر",
 "seem": "يبدو",
 "at the age of 18": "في سنّ الثامنة عشرة",
 "when I was young": "حين كنتُ صغيراً",
 "last week": "الأسبوع الماضي",
 "in the past": "في الماضي",
 "long ago": "منذ زمن بعيد",
 "before": "من قبل",
 "just": "للتوّ",
 "already": "بالفعل",
 "yet": "بعدُ",
 "recently": "مؤخّراً",
 "ever": "يوماً ما",
 "never": "أبداً",
 "so far": "حتى الآن",
 "in my life": "في حياتي",
 "every …": "every + ...",
 "foot …": "foot + ...",
 "home …": "home + ...",
 "in … / out …": "in / out + ...",
 "some …": "some + ...",
 "water …": "water + ...",
 "wild …": "wild + ...",
 "for": "لمدّة",
 "since": "منذ",
 "for several weeks": "منذ عدّة أسابيع",
 "how long": "منذ متى / كم من الوقت",
 "had better": "من الأفضل أن",
 "could": "يمكن أن",
 "What about": "ما رأيك في",
 "whose": "لمن",
 "my / mine": "ملكي",
 "her / hers": "ملكها",
 "our / ours": "ملكنا",
 "too": "أيضاً (إثبات)",
 "either": "أيضاً (نفي)",
 "something": "شيء ما",
 "someone": "شخص ما",
 "everything": "كلّ شيء",
 "everyone": "الجميع",
 "when": "حين / عندما",
 "often": "غالباً",
 "if": "إذا",
 "tomorrow": "غداً",
 "next week": "الأسبوع القادم",
 "-ly": "ـاً (ظرف)",
 "than": "من",
 "of all": "من بينها كلّها",
 "of them all": "من بينها كلّها",
 "as … as": "مثل",
 "not as … as": "ليس مثل",
 "almost": "تقريباً",
 "-ily": "ـاً (ظرف)",
 "-bly": "ـاً (ظرف)",
 "some": "بعض",
 "any": "أيّ",
 "a carton of": "علبة كرتون من",
 "a jar of": "برطمان من",
 "How many": "كم (معدود)",
 "How much": "كم (غير معدود)",
 "many": "كثير (معدود)",
 "much": "كثير (غير معدود)",
 "a / an": "أداة تنكير",
 "the": "أداة تعريف",
 "×": "بلا أداة",
 "who": "الذي / التي (لعاقل)",
 "which": "الذي / التي (لغير عاقل)",
 "that": "الذي / التي (للاثنين)",
 "she / he": "هي / هو",
 "her / him": "ها / ه (مفعول)",
 "hers / his": "ملكها / ملكه",
 "the one": "الذي (مفرد)",
 "the ones": "الذين (جمع)",
 "-ist": "ـيّ (شخص)",
 "-er": "ـيّ (شخص)",
 "-ing": "ـ (نشاط)",
 "would like": "أودّ / تودّ",
 "would love": "أحبّ جدّاً",
 "would prefer": "أفضّل",
 "-s": "جمع عادي",
 "-es": "جمع بـ es",
 "-ies": "y ← ies",
 "-ves": "f ← ves",
 ",": "فاصلة",
 ".": "نقطة",
 "'": "فاصلة عليا",
 "says": "يقول",
 "tells": "يخبر",
 "wants to know": "يريد أن يعرف",
 "asks": "يسأل",
 "needs to check": "يحتاج إلى التحقّق",
 "Dear …": "عزيزي ...",
 "Yours truly": "المخلص",
 "up": "أعلى / إنهاء",
 "down": "أسفل",
 "off": "إطفاء",
 "over": "فوق / سيطرة",
 "on": "على",
 "out": "خارج / اكتشاف",
 "and": "و",
 "but": "لكن",
 "so": "لذلك",
 "because": "لأنّ",
 "however": "مع ذلك",
 "therefore": "لذلك",
 "First": "أوّلاً",
 "Then": "ثمّ",
 "Soon": "قريباً",
 "Finally": "أخيراً"
};
