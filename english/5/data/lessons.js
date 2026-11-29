/* محتوى دروس LEXORA.
   units: كلّ وحدةٍ { title, lessons:[درس…] } — تُملأ من الرزمة التعليمية.
   كلّ درس يمرّ بخمس محطات ثم الشهادة:
     1) اكتشف  ← vocab     (كلمات الدرس)
     2) تعلّم  ← reading   (فقرة الدرس كقصّة + أسئلة فهم)
     3) تدرّب  ← rules[0]  (القاعدة الأولى)
     4) تحدَّ نفسك ← rules[1..] (القاعدة الثانية والثالثة إن وُجدتا؛ وإلا تُتخطّى)
     5) أتقنتُ الدرس ← mastery (أسئلة متنوّعة: easy / medium / hard)
   السؤال: { q, o:[خيارات], a:رقم الصحيح, why:'شرح قصير' }  أو  { tf:true|false, q } لصح/خطأ.
   في الأمثلة: **كلمة** تُبرز الجزء المهمّ. */
window.LEXORA_DATA = {
 "units": {
  "1": {
   "title": "أصدقاء جدد",
   "titleEn": "New friends",
   "lessons": [
    {
     "id": "1-1",
     "title": "New friends",
     "titleAr": "أصدقاء جدد",
     "vocab": [
      {
       "en": "class",
       "ar": "صفّ",
       "em": "🏫",
       "ex": "Ben is a new pupil in Omar's class.",
       "exAr": "بن تلميذ جديد في صفّ عمر."
      },
      {
       "en": "parent",
       "ar": "والد / والدة (parents: الوالدان)",
       "em": "👨‍👩‍👧",
       "ex": "Omar looks at his parents and his sister.",
       "exAr": "ينظر عمر إلى والديه وأخته."
      },
      {
       "en": "twin",
       "ar": "توأم",
       "em": "👯",
       "ex": "Omar and Rania are twins.",
       "exAr": "عمر ورانيا توأمان."
      },
      {
       "en": "race",
       "ar": "سباق",
       "em": "🏃",
       "ex": "Ben's dad is in a walking race.",
       "exAr": "والد بن في سباق مشي."
      },
      {
       "en": "work",
       "ar": "يعمل / عمل",
       "em": "💼",
       "ex": "My dad works in Ramallah.",
       "exAr": "أبي يعمل في رام الله."
      },
      {
       "en": "art",
       "ar": "فنّ (مادة التربية الفنية)",
       "em": "🎨",
       "ex": "I like drawing pictures. I'm good at art.",
       "exAr": "أحبّ رسم الصور. أنا ماهر في الفنّ."
      },
      {
       "en": "email",
       "ar": "بريد إلكتروني",
       "em": "📧",
       "ex": "Ben likes writing emails.",
       "exAr": "يحبّ بن كتابة رسائل البريد الإلكتروني."
      },
      {
       "en": "film",
       "ar": "فيلم",
       "em": "🎬",
       "ex": "Omar and Ben like watching films.",
       "exAr": "يحبّ عمر وبن مشاهدة الأفلام."
      },
      {
       "en": "cinema",
       "ar": "سينما",
       "em": "🍿",
       "ex": "I like watching films at the cinema.",
       "exAr": "أحبّ مشاهدة الأفلام في السينما."
      },
      {
       "en": "internet",
       "ar": "الإنترنت",
       "em": "🌐",
       "ex": "Rania likes looking at cats on the internet.",
       "exAr": "تحبّ رانيا النظر إلى القطط على الإنترنت."
      },
      {
       "en": "pupil",
       "ar": "تلميذ",
       "em": "🧒",
       "ex": "Today we have a new pupil in our class.",
       "exAr": "عندنا اليوم تلميذ جديد في صفّنا."
      },
      {
       "en": "engineer",
       "ar": "مهندس",
       "em": "👷",
       "ex": "My dad's an engineer.",
       "exAr": "أبي مهندس."
      },
      {
       "en": "picture",
       "ar": "صورة / رسمة",
       "em": "🖼️",
       "ex": "Ben shows Omar a picture of his family.",
       "exAr": "يُري بن عمر صورة لعائلته."
      },
      {
       "en": "favourite",
       "ar": "مفضّل",
       "em": "⭐",
       "ex": "My favourite subject is maths.",
       "exAr": "مادّتي المفضّلة هي الرياضيات."
      },
      {
       "en": "subject",
       "ar": "مادّة دراسية",
       "em": "📚",
       "ex": "What's your favourite subject?",
       "exAr": "ما مادّتك المفضّلة؟"
      },
      {
       "en": "homework",
       "ar": "واجب بيتي",
       "em": "📝",
       "ex": "I help my brother do his homework.",
       "exAr": "أساعد أخي في أداء واجبه البيتي."
      }
     ],
     "reading": {
      "title": "New friends",
      "paras": [
       {
        "en": "Ben is in the classroom in his new school in Palestine. He sits next to Omar. Omar's twin sister Rania sits behind him. Teacher: Good morning. Today we have a new pupil in our class. Welcome him to our class, Omar.",
        "ar": "بن في الغرفة الصفّية في مدرسته الجديدة في فلسطين. يجلس بجانب عمر، وتجلس أخت عمر التوأم رانيا خلفه. المعلّمة: صباح الخير. عندنا اليوم تلميذ جديد في صفّنا. رحِّب به في صفّنا يا عمر."
       },
       {
        "en": "Omar: Hi, I'm Omar. This is my sister Rania. We're twins. We're 11 years old. What's your name? Ben: Hi, I'm Ben. These are my parents and this is my sister Amy. I like drawing pictures.",
        "ar": "عمر: مرحباً، أنا عمر. هذه أختي رانيا. نحن توأمان. عمرنا ١١ سنة. ما اسمك؟ بن: مرحباً، أنا بن. هذان والداي وهذه أختي إيمي. أحبّ رسم الصور."
       },
       {
        "en": "Ben shows Omar a picture of his family. Omar looks at his parents and his sister. Omar looks at a picture of Ben's dad. He's in a walking race. His mum helps his dad. She has a bottle of water in her hand.",
        "ar": "يُري بن عمر صورة لعائلته. ينظر عمر إلى والديه وأخته. وينظر إلى صورة والد بن. هو في سباق مشي. وتساعده أمّ بن، ففي يدها زجاجة ماء."
       },
       {
        "en": "Omar: Welcome to Palestine! I like drawing pictures too! I'm good at art. Where are you from? Ben: I'm from Britain. I'm British. My dad's an engineer. He works in Ramallah. He likes walking races. My mum helps him.",
        "ar": "عمر: أهلاً بك في فلسطين! أنا أيضاً أحبّ رسم الصور! أنا ماهر في الفنّ. من أين أنت؟ بن: أنا من بريطانيا، أنا بريطاني. أبي مهندس. يعمل في رام الله. يحبّ سباقات المشي، وأمّي تساعده."
       },
       {
        "en": "Omar: What do you like doing, Ben? Ben: I like writing emails. I like watching films at the cinema. What do you like doing, Rania? Rania: I like watching films at the cinema, too. I like looking at cats on the internet.",
        "ar": "عمر: ماذا تحبّ أن تفعل يا بن؟ بن: أحبّ كتابة رسائل البريد الإلكتروني، وأحبّ مشاهدة الأفلام في السينما. وأنتِ يا رانيا، ماذا تحبّين أن تفعلي؟ رانيا: أنا أيضاً أحبّ مشاهدة الأفلام في السينما. وأحبّ النظر إلى القطط على الإنترنت."
       }
      ],
      "questions": [
       {
        "q": "Where is Ben's new school?",
        "o": [
         "In Britain",
         "In Palestine",
         "In London"
        ],
        "a": 1
       },
       {
        "q": "What is Ben's dad?",
        "o": [
         "An engineer",
         "A teacher",
         "A doctor"
        ],
        "a": 0
       },
       {
        "q": "Where does Ben's dad work?",
        "o": [
         "In Jericho",
         "In London",
         "In Ramallah"
        ],
        "a": 2
       },
       {
        "q": "What does Ben like writing?",
        "o": [
         "Emails",
         "Stories",
         "Books"
        ],
        "a": 0
       },
       {
        "q": "What is Ben's dad doing in the picture?",
        "o": [
         "He is writing an email.",
         "He is in a walking race.",
         "He is watching a film."
        ],
        "a": 1
       },
       {
        "tf": true,
        "q": "Omar and Rania are twins."
       },
       {
        "tf": false,
        "q": "Ben is from Palestine.",
        "why": "Ben is from Britain."
       }
      ]
     },
     "rules": [
      {
       "title": "Present simple",
       "titleAr": "المضارع البسيط",
       "explain": "نستعمل <b>المضارع البسيط</b> للحقائق والأشياء التي نفعلها دائماً. مع <b>I / you / we / they</b> نستعمل الفعل كما هو (I <b>live</b>). ومع <b>he / she / it</b> نضيف <b>s</b> (He <b>works</b>). وفي النفي نستعمل <b>do not</b> أو <b>does not</b> ثم الفعل بلا s.",
       "form": "I / You / We / They + V   ·   He / She / It + V(s)",
       "examples": [
        {
         "en": "I **live** in Ramallah.",
         "ar": "أنا أسكن في رام الله."
        },
        {
         "en": "My dad **works** in Ramallah.",
         "ar": "أبي يعمل في رام الله."
        },
        {
         "en": "Nadia **comes** from Palestine.",
         "ar": "تأتي ناديا من فلسطين."
        },
        {
         "en": "She **does not have** brothers.",
         "ar": "ليس لها إخوة (أولاد)."
        }
       ],
       "questions": [
        {
         "q": "I ___ in Ramallah.",
         "o": [
          "live",
          "lives",
          "living"
         ],
         "a": 0,
         "why": "مع I نستعمل الفعل كما هو"
        },
        {
         "q": "Nadia ___ from Palestine.",
         "o": [
          "come",
          "comes",
          "coming"
         ],
         "a": 1,
         "why": "مع she نضيف s"
        },
        {
         "q": "They ___ writing emails.",
         "o": [
          "likes",
          "liking",
          "like"
         ],
         "a": 2,
         "why": "مع they نستعمل like"
        },
        {
         "q": "She ___ not have brothers.",
         "o": [
          "do",
          "does",
          "is"
         ],
         "a": 1,
         "why": "مع she نستعمل does في النفي"
        },
        {
         "type": "type",
         "q": "My mum ___ in a shop. (work)",
         "a": [
          "works"
         ],
         "why": "مع she/he نضيف s"
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة نفي",
         "words": [
          "She",
          "does",
          "not",
          "have",
          "brothers."
         ]
        }
       ]
      },
      {
       "title": "am / is / are",
       "titleAr": "الفعل (يكون): am / is / are",
       "explain": "نستعمل <b>am</b> مع <b>I</b>، و<b>is</b> مع المفرد (he / she / it / اسم واحد)، و<b>are</b> مع الجمع (we / you / they / اسمين فأكثر). نستعملها للعمر والجنسية والأسماء والصفات.",
       "form": "I am  ·  He / She / It is  ·  We / You / They are",
       "examples": [
        {
         "en": "I **am** eleven years old.",
         "ar": "عمري إحدى عشرة سنة."
        },
        {
         "en": "We **are** twins.",
         "ar": "نحن توأمان."
        },
        {
         "en": "Her favourite subject **is** English.",
         "ar": "مادّتها المفضّلة هي الإنجليزية."
        },
        {
         "en": "He **is** eleven years old.",
         "ar": "عمره إحدى عشرة سنة."
        }
       ],
       "questions": [
        {
         "q": "He ___ eleven years old.",
         "o": [
          "am",
          "is",
          "are"
         ],
         "a": 1,
         "why": "مع he نستعمل is"
        },
        {
         "q": "I ___ from Palestine.",
         "o": [
          "am",
          "is",
          "are"
         ],
         "a": 0,
         "why": "مع I نستعمل am"
        },
        {
         "q": "Omar and Rania ___ twins.",
         "o": [
          "is",
          "am",
          "are"
         ],
         "a": 2,
         "why": "الجمع: are"
        },
        {
         "type": "type",
         "q": "Ben ___ a new pupil. (be)",
         "a": [
          "is"
         ],
         "why": "مع Ben نستعمل is"
        },
        {
         "q": "My favourite subject ___ maths.",
         "o": [
          "are",
          "is",
          "am"
         ],
         "a": 1,
         "why": "subject مفرد فنستعمل is"
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن سؤالاً",
         "words": [
          "How",
          "old",
          "are",
          "you?"
         ]
        }
       ]
      },
      {
       "title": "like + V-ing",
       "titleAr": "التعبير عن الهوايات: like + فعل-ing",
       "explain": "نقول ماذا نحبّ أن نفعل بـ <b>like</b> (مع I / you / we / they) أو <b>likes</b> (مع he / she) ثم الفعل مع <b>-ing</b>: I like <b>drawing</b> pictures. ونسأل: <b>What do you like doing?</b>",
       "form": "like / likes + V-ing",
       "examples": [
        {
         "en": "I like **drawing** pictures.",
         "ar": "أحبّ رسم الصور."
        },
        {
         "en": "Ben likes **writing** emails.",
         "ar": "يحبّ بن كتابة رسائل البريد."
        },
        {
         "en": "Omar and Ben like **watching** films.",
         "ar": "يحبّ عمر وبن مشاهدة الأفلام."
        },
        {
         "en": "Rania likes **looking** at cats.",
         "ar": "تحبّ رانيا النظر إلى القطط."
        }
       ],
       "questions": [
        {
         "q": "Ben likes ___ emails.",
         "o": [
          "writing",
          "write",
          "writes"
         ],
         "a": 0,
         "why": "بعد like نضيف -ing"
        },
        {
         "type": "type",
         "q": "I like ___ pictures. (draw)",
         "a": [
          "drawing"
         ],
         "why": "like + V-ing"
        },
        {
         "q": "What do you like ___?",
         "o": [
          "do",
          "does",
          "doing"
         ],
         "a": 2,
         "why": "What do you like doing?"
        },
        {
         "q": "My sister ___ looking at cats.",
         "o": [
          "like",
          "likes",
          "liking"
         ],
         "a": 1,
         "why": "مع she نستعمل likes"
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "I",
          "like",
          "watching",
          "films",
          "at",
          "the",
          "cinema."
         ]
        }
       ]
      }
     ],
     "mastery": [
      {
       "q": "\"twin\" means:",
       "o": [
        "توأم",
        "جار",
        "زميل"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "q": "\"pupil\" means:",
       "o": [
        "مدرّس",
        "تلميذ",
        "مدير"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Ben's dad is an engineer.",
       "lv": "easy"
      },
      {
       "q": "\"cinema\" means:",
       "o": [
        "مكتبة",
        "سينما",
        "ملعب"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Ben's dad works in London.",
       "why": "He works in Ramallah.",
       "lv": "easy"
      },
      {
       "type": "match",
       "q": "صِل كلّ كلمة بمعناها",
       "pairs": [
        [
         "parent",
         "والد / والدة"
        ],
        [
         "race",
         "سباق"
        ],
        [
         "email",
         "بريد إلكتروني"
        ],
        [
         "internet",
         "الإنترنت"
        ]
       ],
       "lv": "medium"
      },
      {
       "q": "Rania likes ___ at cats on the internet.",
       "o": [
        "looking",
        "look",
        "looks"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "q": "Which word means «مادّة دراسية»؟",
       "o": [
        "picture",
        "homework",
        "subject"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "q": "My favourite ___ is maths.",
       "o": [
        "subject",
        "pupil",
        "twin"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "She ___ five sisters. (have)",
       "a": [
        "has"
       ],
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Ben",
        "likes",
        "writing",
        "emails."
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "My",
        "favourite",
        "subject",
        "is",
        "English."
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Where do you ___? (live)",
       "a": [
        "live"
       ],
       "lv": "hard"
      },
      {
       "q": "Choose the correct sentence.",
       "o": [
        "She do not have brothers.",
        "She does not have brothers.",
        "She does not has brothers."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "q": "Why does Omar say 'Welcome to Palestine!'?",
       "o": [
        "Ben is a new pupil from Britain.",
        "Ben is his brother.",
        "It is his birthday."
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "q": "Who helps Ben's dad in the walking race?",
       "o": [
        "His mum",
        "Omar",
        "Amy"
       ],
       "a": 0,
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "2": {
   "title": "وطننا",
   "titleEn": "Our country",
   "lessons": [
    {
     "id": "2-1",
     "title": "Our country",
     "titleAr": "وطننا",
     "vocab": [
      {
       "en": "photo",
       "ar": "صورة فوتوغرافية",
       "em": "📷",
       "ex": "Ben is showing Omar a photo of the Olympic Stadium.",
       "exAr": "يُري بن عمر صورة للملعب الأولمبي."
      },
      {
       "en": "stadium",
       "ar": "ملعب (استاد)",
       "em": "🏟️",
       "ex": "We play football in a stadium.",
       "exAr": "نلعب كرة القدم في ملعب."
      },
      {
       "en": "building",
       "ar": "مبنى",
       "em": "🏢",
       "ex": "It's a very big building!",
       "exAr": "إنه مبنى كبير جدّاً!"
      },
      {
       "en": "father",
       "ar": "أب",
       "em": "👨",
       "ex": "This is my father. He's an engineer.",
       "exAr": "هذا أبي. هو مهندس."
      },
      {
       "en": "mother",
       "ar": "أمّ",
       "em": "👩",
       "ex": "My mother and father live in a house.",
       "exAr": "أمّي وأبي يعيشان في بيت."
      },
      {
       "en": "people",
       "ar": "ناس / أشخاص",
       "em": "👥",
       "ex": "These people are my mother and father.",
       "exAr": "هؤلاء الأشخاص هم أمّي وأبي."
      },
      {
       "en": "cable car",
       "ar": "تلفريك (عربة معلّقة)",
       "em": "🚠",
       "ex": "You can go up the mountain in the cable car.",
       "exAr": "يمكنك الصعود إلى الجبل بالتلفريك."
      },
      {
       "en": "famous",
       "ar": "مشهور",
       "em": "🌟",
       "ex": "This is the Dome of the Rock. It's famous.",
       "exAr": "هذه قبّة الصخرة. إنها مشهورة."
      },
      {
       "en": "valley",
       "ar": "وادٍ",
       "em": "🌄",
       "ex": "Wadi al-Qilt is a famous valley.",
       "exAr": "وادي القلط وادٍ مشهور."
      },
      {
       "en": "hiking",
       "ar": "التنزّه سيراً في الطبيعة",
       "em": "🥾",
       "ex": "We go hiking there.",
       "exAr": "نذهب للتنزّه سيراً هناك."
      },
      {
       "en": "boat",
       "ar": "قارب",
       "em": "⛵",
       "ex": "Amy is in the boat.",
       "exAr": "إيمي في القارب."
      },
      {
       "en": "wheel",
       "ar": "عجلة",
       "em": "🛞",
       "ex": "The duck bus has wheels.",
       "exAr": "للحافلة البطّة عجلات."
      },
      {
       "en": "mountain",
       "ar": "جبل",
       "em": "⛰️",
       "ex": "Deir Qruntul is on a mountain.",
       "exAr": "دير قرنطل على جبل."
      },
      {
       "en": "river",
       "ar": "نهر",
       "em": "🌊",
       "ex": "Amy is in the boat. It is in the river.",
       "exAr": "إيمي في القارب، وهو في النهر."
      }
     ],
     "reading": {
      "title": "Our country",
      "paras": [
       {
        "en": "Ben, Omar, Amy and Rania are drinking lemonade in the kitchen. They are looking at photos.",
        "ar": "بن وعمر وإيمي ورانيا يشربون عصير الليمون (الليمونادة) في المطبخ. إنهم ينظرون إلى صور."
       },
       {
        "en": "Ben is showing Omar a photo of the Olympic Stadium in London. Omar: What's that? It's a very big building! And who's this? Ben: This is the Olympic Stadium. It's a new building. It's for the Olympic Games. This is my father. He's an engineer.",
        "ar": "يُري بن عمر صورة للملعب الأولمبي في لندن. عمر: ما هذا؟ إنه مبنى كبير جدّاً! ومن هذا؟ بن: هذا هو الملعب الأولمبي. إنه مبنى جديد. إنه للألعاب الأولمبية. وهذا أبي. هو مهندس."
       },
       {
        "en": "Omar is showing Ben a photo of an old building. Omar: This is the Dome of the Rock. It's famous. It's in Jerusalem.",
        "ar": "يُري عمر بن صورة لمبنى قديم. عمر: هذه قبّة الصخرة. إنها مشهورة. وهي في القدس."
       },
       {
        "en": "Rania is showing a photo of the cable cars in Jericho and a photo of Wadi al-Qilt. Rania: This is Deir Qruntul. You can go up the mountain in the cable car. These people are my mother and father. And this is Wadi al-Qilt. It's a famous valley. We go hiking there.",
        "ar": "تُري رانيا صورة للتلفريك في أريحا وصورة لوادي القلط. رانيا: هذا دير قرنطل. يمكنك الصعود إلى الجبل بالتلفريك. هؤلاء الأشخاص هم أمّي وأبي. وهذا وادي القلط. إنه وادٍ مشهور. نذهب للتنزّه سيراً هناك."
       },
       {
        "en": "Amy is holding a photo of a boat. It is in the river. Amy is in the boat. Someone asks: What's that? Is it a boat? Is it a bus? It has wheels! Amy: It's a duck bus! It can go in the water and on the street.",
        "ar": "تحمل إيمي صورة لقارب. وهو في النهر، وإيمي في القارب. يسأل أحدهم: ما هذا؟ هل هو قارب؟ هل هي حافلة؟ لها عجلات! إيمي: إنها حافلة بَطّة (duck bus)! تستطيع السير في الماء وعلى الشارع."
       }
      ],
      "questions": [
       {
        "q": "What are Ben, Omar, Amy and Rania drinking?",
        "o": [
         "Tea",
         "Lemonade",
         "Milk"
        ],
        "a": 1
       },
       {
        "q": "What is the Olympic Stadium for?",
        "o": [
         "For the Olympic Games",
         "For shopping",
         "For hiking"
        ],
        "a": 0
       },
       {
        "q": "Where is the Dome of the Rock?",
        "o": [
         "In Jericho",
         "In London",
         "In Jerusalem"
        ],
        "a": 2
       },
       {
        "q": "How can people go up the mountain at Deir Qruntul?",
        "o": [
         "By boat",
         "By cable car",
         "By duck bus"
        ],
        "a": 1
       },
       {
        "q": "What can go in the water and on the street?",
        "o": [
         "A cable car",
         "A duck bus",
         "A stadium"
        ],
        "a": 1
       },
       {
        "tf": true,
        "q": "Wadi al-Qilt is a famous valley."
       },
       {
        "tf": false,
        "q": "The Olympic Stadium is in Palestine.",
        "why": "It is in London."
       }
      ]
     },
     "rules": [
      {
       "title": "Present continuous",
       "titleAr": "المضارع المستمر (ما يحدث الآن)",
       "explain": "نستعمل <b>المضارع المستمر</b> للكلام عمّا يحدث <b>الآن</b>: <b>am / is / are + فعل-ing</b>. أمّا ما نفعله <b>كلّ يوم</b> فنستعمل له المضارع البسيط: I <b>read</b> every day. ونسأل: <b>What are you doing now?</b>",
       "form": "am / is / are + V-ing   ·   (الآن)",
       "examples": [
        {
         "en": "Ben and Amy **are drinking** lemonade.",
         "ar": "بن وإيمي يشربان عصير الليمون."
        },
        {
         "en": "Ben **is showing** Omar a photo.",
         "ar": "بن يُري عمر صورة."
        },
        {
         "en": "Rania and Omar **are looking** at a photo of the duck bus.",
         "ar": "رانيا وعمر ينظران إلى صورة حافلة البطّة."
        },
        {
         "en": "I'm **sitting** on a chair.",
         "ar": "أنا جالس على كرسيّ."
        }
       ],
       "questions": [
        {
         "q": "Look! Ben ___ a photo of the stadium.",
         "o": [
          "shows",
          "is showing",
          "show"
         ],
         "a": 1,
         "why": "الآن: is + V-ing"
        },
        {
         "q": "Amy and Omar ___ lemonade now.",
         "o": [
          "are drinking",
          "is drinking",
          "drinks"
         ],
         "a": 0,
         "why": "فاعل جمع: are + V-ing"
        },
        {
         "q": "What are they ___ now?",
         "o": [
          "do",
          "does",
          "doing"
         ],
         "a": 2,
         "why": "What are they doing now?"
        },
        {
         "type": "type",
         "q": "I'm ___ to the teacher now. (listen)",
         "a": [
          "listening"
         ],
         "why": "am + V-ing"
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن سؤالاً",
         "words": [
          "What",
          "are",
          "they",
          "doing",
          "now?"
         ]
        },
        {
         "q": "Every day I ___ a book.",
         "o": [
          "am reading",
          "read",
          "reads"
         ],
         "a": 1,
         "why": "every day: المضارع البسيط"
        }
       ]
      },
      {
       "title": "is / are (singular and plural)",
       "titleAr": "is / are: المفرد والجمع",
       "explain": "نستعمل <b>is</b> مع الشيء الواحد (The stadium <b>is</b> new)، ونستعمل <b>are</b> مع أكثر من واحد (The wheels <b>are</b> big). ونتذكّر: <b>It is</b> للمفرد و<b>They are</b> للجمع.",
       "form": "One thing: is   ·   More than one: are",
       "examples": [
        {
         "en": "The Olympic Stadium **is** in London.",
         "ar": "الملعب الأولمبي في لندن."
        },
        {
         "en": "It **is** a big new building.",
         "ar": "إنه مبنى جديد كبير."
        },
        {
         "en": "The Gates of Jerusalem **are** in the old city.",
         "ar": "بوّابات القدس في المدينة القديمة."
        },
        {
         "en": "They **are** famous and old.",
         "ar": "إنها مشهورة وقديمة."
        }
       ],
       "questions": [
        {
         "q": "The Olympic Stadium ___ in England.",
         "o": [
          "is",
          "are",
          "am"
         ],
         "a": 0,
         "why": "stadium مفرد"
        },
        {
         "q": "The Gates of Jerusalem ___ in the old city.",
         "o": [
          "is",
          "am",
          "are"
         ],
         "a": 2,
         "why": "gates جمع"
        },
        {
         "q": "My mother and father ___ in the photo.",
         "o": [
          "is",
          "are",
          "am"
         ],
         "a": 1,
         "why": "اثنان: are"
        },
        {
         "type": "type",
         "q": "It ___ a big new building. (be)",
         "a": [
          "is"
         ],
         "why": "it: is"
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Wadi",
          "al-Qilt",
          "is",
          "a",
          "famous",
          "valley."
         ]
        }
       ]
      },
      {
       "title": "What's that? Who's this?",
       "titleAr": "السؤال عن الأشياء والأشخاص",
       "explain": "نسأل عن <b>الأشياء</b> بـ <b>What's that?</b> (ما ذلك؟) فنجيب <b>It's a …</b>. ونسأل عن <b>الأشخاص</b> بـ <b>Who's this?</b> (من هذا؟) فنجيب <b>This is my …</b>. وللسؤال بنعم أو لا نقول <b>Is it a boat?</b>",
       "form": "What's that? → It's a …   ·   Who's this? → This is …",
       "examples": [
        {
         "en": "**What's** that? It's a very big building!",
         "ar": "ما هذا؟ إنه مبنى كبير جدّاً!"
        },
        {
         "en": "**Who's** this? This is my father.",
         "ar": "من هذا؟ هذا أبي."
        },
        {
         "en": "**Is it** a boat?",
         "ar": "هل هو قارب؟"
        },
        {
         "en": "This **is** the Dome of the Rock.",
         "ar": "هذه قبّة الصخرة."
        }
       ],
       "questions": [
        {
         "q": "___ that? It's a very big building.",
         "o": [
          "What's",
          "Who's",
          "Where's"
         ],
         "a": 0,
         "why": "السؤال عن شيء: What"
        },
        {
         "q": "___ this? This is my father.",
         "o": [
          "Where's",
          "Who's",
          "How's"
         ],
         "a": 1,
         "why": "السؤال عن شخص: Who"
        },
        {
         "q": "Is it a boat? No, ___. It's a bus.",
         "o": [
          "it doesn't",
          "it aren't",
          "it isn't"
         ],
         "a": 2,
         "why": "النفي القصير: it isn't"
        },
        {
         "type": "type",
         "q": "Is it a duck bus? Yes, it ___.",
         "a": [
          "is"
         ],
         "why": "الجواب القصير: Yes, it is"
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن سؤالاً",
         "words": [
          "Who's",
          "this",
          "in",
          "the",
          "photo?"
         ]
        }
       ]
      }
     ],
     "mastery": [
      {
       "q": "\"stadium\" means:",
       "o": [
        "مبنى",
        "ملعب (استاد)",
        "جبل"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "q": "\"famous\" means:",
       "o": [
        "مشهور",
        "قديم",
        "كبير"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Amy is in the boat in her photo.",
       "lv": "easy"
      },
      {
       "q": "Which word means «عجلة»؟",
       "o": [
        "wheel",
        "boat",
        "people"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Rania is showing a photo of a stadium.",
       "why": "She is showing photos of the cable cars in Jericho and of Wadi al-Qilt.",
       "lv": "easy"
      },
      {
       "type": "match",
       "q": "صِل كلّ كلمة بمعناها",
       "pairs": [
        [
         "mountain",
         "جبل"
        ],
        [
         "river",
         "نهر"
        ],
        [
         "valley",
         "وادٍ"
        ],
        [
         "cable car",
         "تلفريك (عربة معلّقة)"
        ]
       ],
       "lv": "medium"
      },
      {
       "q": "Deir Qruntul is on a ___.",
       "o": [
        "valley",
        "river",
        "mountain"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "q": "Mahmoud Darweesh and Nelson Mandela are famous ___.",
       "o": [
        "people",
        "buildings",
        "valleys"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "q": "Ben, Omar, Amy and Rania ___ looking at photos.",
       "o": [
        "is",
        "am",
        "are"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "The ___ on the bus go round and round. (song)",
       "a": [
        "wheels"
       ],
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "The",
        "duck",
        "bus",
        "can",
        "go",
        "in",
        "the",
        "water."
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Ben",
        "is",
        "showing",
        "Omar",
        "a",
        "photo."
       ],
       "lv": "hard"
      },
      {
       "q": "Which sentence about the Gates of Jerusalem is correct?",
       "o": [
        "The Gates of Jerusalem is famous.",
        "The Gates of Jerusalem are famous.",
        "The Gates of Jerusalem am famous."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "q": "Who is showing photos of the cable cars in Jericho?",
       "o": [
        "Ben",
        "Rania",
        "Amy"
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Rania and Omar ___ at a photo of the duck bus. (look)",
       "a": [
        "are looking"
       ],
       "lv": "hard"
      },
      {
       "q": "What do Rania and her parents do in Wadi al-Qilt?",
       "o": [
        "They play football",
        "They go swimming",
        "They go hiking"
       ],
       "a": 2,
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "3": {
   "title": "الألعاب الأولمبية المصغّرة",
   "titleEn": "Mini-Olympics",
   "lessons": [
    {
     "id": "3-1",
     "title": "Mini-Olympics",
     "titleAr": "الألعاب الأولمبية المصغّرة",
     "vocab": [
      {
       "en": "metre",
       "ar": "متر",
       "em": "📏",
       "ex": "It is a 50 metre race.",
       "exAr": "إنه سباق مسافته ٥٠ متراً."
      },
      {
       "en": "minute",
       "ar": "دقيقة",
       "em": "⏱️",
       "ex": "I can run 100 metres in one minute.",
       "exAr": "أستطيع أن أركض ١٠٠ متر في دقيقة واحدة."
      },
      {
       "en": "slow",
       "ar": "بطيء",
       "em": "🐢",
       "ex": "Fatima is very slow. She is tenth.",
       "exAr": "فاطمة بطيئة جدّاً. إنها العاشرة."
      },
      {
       "en": "first",
       "ar": "الأوّل",
       "em": "🥇",
       "ex": "Reem is very fast! She's first!",
       "exAr": "ريم سريعة جدّاً! إنها الأولى!"
      },
      {
       "en": "second",
       "ar": "الثاني",
       "em": "🥈",
       "ex": "Rania is second.",
       "exAr": "رانيا هي الثانية."
      },
      {
       "en": "third",
       "ar": "الثالث",
       "em": "🥉",
       "ex": "Look! Omar is swimming fast. He's third!",
       "exAr": "انظر! عمر يسبح بسرعة. إنه الثالث!"
      },
      {
       "en": "fourth",
       "ar": "الرابع",
       "em": "4️⃣",
       "ex": "No, he's not. He's fourth.",
       "exAr": "لا، ليس كذلك. إنه الرابع."
      },
      {
       "en": "fifth",
       "ar": "الخامس",
       "em": "5️⃣",
       "ex": "Rania is fifth.",
       "exAr": "رانيا هي الخامسة."
      },
      {
       "en": "sixth",
       "ar": "السادس",
       "em": "6️⃣",
       "ex": "Huda is sixth.",
       "exAr": "هدى هي السادسة."
      },
      {
       "en": "seventh",
       "ar": "السابع",
       "em": "7️⃣",
       "ex": "Reem is seventh.",
       "exAr": "ريم هي السابعة."
      },
      {
       "en": "eighth",
       "ar": "الثامن",
       "em": "8️⃣",
       "ex": "No, she isn't, she's eighth!",
       "exAr": "لا، ليست كذلك، إنها الثامنة!"
      },
      {
       "en": "ninth",
       "ar": "التاسع",
       "em": "9️⃣",
       "ex": "Come on Rania, you are ninth!",
       "exAr": "هيّا يا رانيا، أنتِ التاسعة!"
      },
      {
       "en": "tenth",
       "ar": "العاشر",
       "em": "🔟",
       "ex": "Fatima is very slow. She is tenth.",
       "exAr": "فاطمة بطيئة جدّاً. إنها العاشرة."
      },
      {
       "en": "eleventh",
       "ar": "الحادي عشر",
       "em": "1️⃣1️⃣",
       "ex": "I am eleventh in the long jump.",
       "exAr": "أنا الحادي عشر في القفز الطويل."
      },
      {
       "en": "twelfth",
       "ar": "الثاني عشر",
       "em": "1️⃣2️⃣",
       "ex": "My friend is twelfth.",
       "exAr": "صديقي هو الثاني عشر."
      }
     ],
     "reading": {
      "title": "Mini-Olympics",
      "paras": [
       {
        "en": "Ben, Omar, Anas and Jamal are getting ready to run the 100 metre race. Ben wants to come first. \"Run fast Ben! I want you to come first!\"",
        "ar": "بن وعمر وأنس وجمال يستعدّون لركض سباق ١٠٠ متر. بن يريد أن يأتي الأوّل. «اركض بسرعة يا بن! أريدك أن تأتي الأوّل!»"
       },
       {
        "en": "Rania and her friends are walking fast for the egg and spoon race. It is a 50 metre race. Rania is second. Her friend Reem is first. \"Walk fast Rania! You're coming second. Fatima is third!\" \"Reem is very fast! She's first! Well done Reem!\"",
        "ar": "رانيا وصديقاتها يمشين بسرعة في سباق البيضة والملعقة. إنه سباق مسافته ٥٠ متراً. رانيا هي الثانية وصديقتها ريم هي الأولى. «امشي بسرعة يا رانيا! أنتِ الثانية. فاطمة هي الثالثة!» «ريم سريعة جدّاً! إنها الأولى! أحسنتِ يا ريم!»"
       },
       {
        "en": "Omar is swimming. He is swimming in the 50 metre race. His parents are watching. His father is taking a photo. \"Look! Omar is swimming fast. He's third!\" \"No, he's not. He's fourth. Look at the board.\"",
        "ar": "عمر يسبح. إنه يسبح في سباق ٥٠ متراً. والداه يشاهدانه، وأبوه يلتقط صورة. «انظروا! عمر يسبح بسرعة. إنه الثالث!» «لا، ليس كذلك. إنه الرابع. انظروا إلى اللوحة.»"
       },
       {
        "en": "This is the 200 metre race for girls. Ten girls are running. Fatima is very slow. She is tenth. Reem is seventh, Huda is sixth, Rania is fifth.",
        "ar": "هذا سباق ٢٠٠ متر للبنات. عشر بنات يركضن. فاطمة بطيئة جدّاً، وهي العاشرة. ريم هي السابعة، وهدى هي السادسة، ورانيا هي الخامسة."
       },
       {
        "en": "\"Come on Rania, you are ninth!\" \"No, she isn't, she's eighth!\" \"No, she's fifth!\"",
        "ar": "«هيّا يا رانيا، أنتِ التاسعة!» «لا، ليست كذلك، إنها الثامنة!» «لا، إنها الخامسة!»"
       }
      ],
      "questions": [
       {
        "q": "Who wants to come first in the 100 metre race?",
        "o": [
         "Omar",
         "Ben",
         "Anas"
        ],
        "a": 1
       },
       {
        "q": "How long is the egg and spoon race?",
        "o": [
         "200 metres",
         "100 metres",
         "50 metres"
        ],
        "a": 2
       },
       {
        "q": "Who is taking a photo of Omar?",
        "o": [
         "His father",
         "His mother",
         "Ben"
        ],
        "a": 0
       },
       {
        "tf": true,
        "q": "Rania is second in the egg and spoon race."
       },
       {
        "q": "How many girls are running in the 200 metre race?",
        "o": [
         "Twelve",
         "Ten",
         "Seven"
        ],
        "a": 1
       },
       {
        "q": "Who is very slow in the 200 metre race?",
        "o": [
         "Reem",
         "Huda",
         "Fatima"
        ],
        "a": 2
       },
       {
        "tf": false,
        "q": "Reem is fifth in the 200 metre race.",
        "why": "Rania is fifth. Reem is seventh."
       }
      ]
     },
     "rules": [
      {
       "title": "Ordinal numbers",
       "titleAr": "الأعداد الترتيبية",
       "explain": "نستعمل <b>الأعداد الترتيبية</b> لنقول <b>المركز</b> أو الترتيب: first (الأوّل)، second (الثاني)، third (الثالث). بعد الثالث نضيف غالباً <b>th</b> إلى العدد: four<b>th</b>، six<b>th</b>، seven<b>th</b>، ten<b>th</b>. انتبه لأربعة تغييرات: five ← fi<b>f</b>th، eight ← eight<b>h</b> (نضيف h فقط)، nine ← nin<b>th</b> (يسقط e)، twelve ← twel<b>f</b>th.",
       "form": "Name + is + first / second / third / fourth … (+ in the race)",
       "examples": [
        {
         "en": "Reem is **first** in the egg and spoon race.",
         "ar": "ريم هي الأولى في سباق البيضة والملعقة."
        },
        {
         "en": "Huda is **sixth** in the 200 metre race.",
         "ar": "هدى هي السادسة في سباق ٢٠٠ متر."
        },
        {
         "en": "Fatima is very slow. She is **tenth**.",
         "ar": "فاطمة بطيئة جدّاً. إنها العاشرة."
        },
        {
         "en": "Omar is **fourth** in the swimming race.",
         "ar": "عمر هو الرابع في سباق السباحة."
        }
       ],
       "questions": [
        {
         "q": "Ben runs very fast. He comes ___.",
         "o": [
          "third",
          "first",
          "twelfth"
         ],
         "a": 1
        },
        {
         "q": "Which word is spelled correctly?",
         "o": [
          "fifth",
          "fiveth",
          "fith"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "The place after eighth is ___.",
         "a": [
          "ninth"
         ]
        },
        {
         "type": "type",
         "q": "Write 12th in words: ___.",
         "a": [
          "twelfth"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Huda",
          "is",
          "sixth",
          "in",
          "the",
          "race."
         ]
        }
       ]
      },
      {
       "title": "Present continuous: what is happening now",
       "titleAr": "المضارع المستمر: ما يحدث الآن",
       "explain": "نستعمل <b>المضارع المستمر</b> للكلام عن شيءٍ <b>يحدث الآن</b> أمام أعيننا (Look! Omar is swimming). نكوّنه من <b>am / is / are + الفعل + ing</b>. نستعمل <b>is</b> مع المفرد (Omar, he, she) و<b>are</b> مع الجمع (the girls, they). انتبه للإملاء: run ← run<b>ning</b> (نكرّر الحرف)، swim ← swim<b>ming</b>، take ← tak<b>ing</b> (يسقط e)، walk ← walk<b>ing</b>.",
       "form": "am / is / are + V-ing",
       "examples": [
        {
         "en": "Omar is **swimming** in the 50 metre race.",
         "ar": "عمر يسبح في سباق ٥٠ متراً."
        },
        {
         "en": "His father is **taking** a photo.",
         "ar": "أبوه يلتقط صورة."
        },
        {
         "en": "Ten girls are **running**.",
         "ar": "عشر بنات يركضن."
        },
        {
         "en": "His parents are **watching**.",
         "ar": "والداه يشاهدانه."
        }
       ],
       "questions": [
        {
         "q": "Look! Omar ___ fast.",
         "o": [
          "swims",
          "is swimming",
          "are swimming"
         ],
         "a": 1
        },
        {
         "q": "Ten girls ___ in the race.",
         "o": [
          "runs",
          "is running",
          "are running"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "His father ___ a photo. (take)",
         "a": [
          "is taking",
          "'s taking"
         ]
        },
        {
         "q": "Omar ___ swimming in the 100 metre race.",
         "o": [
          "isn't",
          "aren't",
          "doesn't"
         ],
         "a": 0
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "What",
          "are",
          "they",
          "doing?"
         ]
        }
       ]
      }
     ],
     "mastery": [
      {
       "q": "\"metre\" means:",
       "o": [
        "متر",
        "دقيقة",
        "سباق"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "q": "\"سباق\" in English is:",
       "o": [
        "slow",
        "race",
        "minute"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Ben wants to come first in the 100 metre race.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Omar is swimming in the 200 metre race.",
       "why": "He is swimming in the 50 metre race.",
       "lv": "easy"
      },
      {
       "q": "The word for 1st is:",
       "o": [
        "third",
        "tenth",
        "first"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "match",
       "q": "صِل كلّ كلمة بمعناها",
       "pairs": [
        [
         "first",
         "الأوّل"
        ],
        [
         "fifth",
         "الخامس"
        ],
        [
         "ninth",
         "التاسع"
        ],
        [
         "twelfth",
         "الثاني عشر"
        ]
       ],
       "lv": "medium"
      },
      {
       "q": "Omar's father ___ a photo of him.",
       "o": [
        "is taking",
        "take",
        "are taking"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Ten girls ___ in the 200 metre race. (run)",
       "a": [
        "are running"
       ],
       "lv": "medium"
      },
      {
       "q": "Why is Fatima tenth?",
       "o": [
        "She is very fast.",
        "She is very slow.",
        "She is very tall."
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "q": "I can swim 100 metres in two ___.",
       "o": [
        "metre",
        "minute",
        "minutes"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "q": "In the egg and spoon race Reem is first and Rania is second. Fatima is ___.",
       "o": [
        "third",
        "tenth",
        "fourth"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "She is the ___ girl in the 200 metre race. (10th)",
       "a": [
        "tenth"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Rania",
        "is",
        "second",
        "in",
        "the",
        "egg",
        "and",
        "spoon",
        "race."
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Ben",
        "wants",
        "to",
        "come",
        "first."
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Omar's parents ___ him swim. (watch)",
       "a": [
        "are watching"
       ],
       "lv": "hard"
      },
      {
       "q": "Choose the correct sentence (Unit 3: Mini-Olympics).",
       "o": [
        "Reem is runing very fast.",
        "Reem is running very fast.",
        "Reem running very fast."
       ],
       "a": 1,
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "4": {
   "title": "عطل في فلسطين",
   "titleEn": "Holidays in Palestine",
   "lessons": [
    {
     "id": "4-1",
     "title": "Holidays in Palestine",
     "titleAr": "عطل في فلسطين",
     "vocab": [
      {
       "en": "month",
       "ar": "شهر",
       "em": "🗓️",
       "ex": "October is the tenth month of the year.",
       "exAr": "تشرين الأول هو الشهر العاشر من السنة."
      },
      {
       "en": "year",
       "ar": "سنة / عام",
       "em": "📆",
       "ex": "There are twelve months in a year.",
       "exAr": "في السنة اثنا عشر شهراً."
      },
      {
       "en": "season",
       "ar": "فصل (من فصول السنة)",
       "em": "🌦️",
       "ex": "The season of autumn is windy.",
       "exAr": "فصل الخريف كثير الرياح."
      },
      {
       "en": "winter",
       "ar": "الشتاء",
       "em": "❄️",
       "ex": "December, January and February are in winter. It is very cold.",
       "exAr": "كانون الأول وكانون الثاني وشباط في الشتاء. الجوّ بارد جدّاً."
      },
      {
       "en": "spring",
       "ar": "الربيع",
       "em": "🌸",
       "ex": "Spring is in the months of March, April and May.",
       "exAr": "الربيع في أشهر آذار ونيسان وأيار."
      },
      {
       "en": "summer",
       "ar": "الصيف",
       "em": "☀️",
       "ex": "June, July and August are in summer.",
       "exAr": "حزيران وتموز وآب في الصيف."
      },
      {
       "en": "autumn",
       "ar": "الخريف",
       "em": "🍁",
       "ex": "The months of September, October and November are in autumn.",
       "exAr": "أشهر أيلول وتشرين الأول وتشرين الثاني في الخريف."
      },
      {
       "en": "windy",
       "ar": "كثير الرياح",
       "em": "💨",
       "ex": "Look Ben! We can fly our kites in October. It's windy.",
       "exAr": "انظر يا بن! نستطيع تطيير طائراتنا الورقية في تشرين الأول. الجوّ عاصف."
      },
      {
       "en": "rainy",
       "ar": "ماطر",
       "em": "🌧️",
       "ex": "It is sometimes rainy in spring.",
       "exAr": "الجوّ ماطر أحياناً في الربيع."
      },
      {
       "en": "sunny",
       "ar": "مشمس",
       "em": "🌞",
       "ex": "Rania likes the sunny days in June.",
       "exAr": "رانيا تحبّ الأيام المشمسة في حزيران."
      },
      {
       "en": "indoors",
       "ar": "داخل البيت (في الداخل)",
       "em": "🏠",
       "ex": "Amy likes to stay indoors.",
       "exAr": "إيمي تحبّ البقاء في البيت."
      },
      {
       "en": "outdoors",
       "ar": "في الخارج (في الهواء الطلق)",
       "em": "🌳",
       "ex": "Rania likes to go outdoors.",
       "exAr": "رانيا تحبّ الخروج إلى الهواء الطلق."
      },
      {
       "en": "olives",
       "ar": "زيتون",
       "em": "🫒",
       "ex": "Rania and I are collecting olives.",
       "exAr": "أنا ورانيا نقطف الزيتون."
      },
      {
       "en": "kite",
       "ar": "طائرة ورقية",
       "em": "🪁",
       "ex": "I like to fly my kite.",
       "exAr": "أحبّ تطيير طائرتي الورقية."
      },
      {
       "en": "horse",
       "ar": "حصان",
       "em": "🐴",
       "ex": "We can ride the horses at Aunt Amina's farm.",
       "exAr": "نستطيع ركوب الأحصنة في مزرعة العمّة أمينة."
      },
      {
       "en": "farm",
       "ar": "مزرعة",
       "em": "🚜",
       "ex": "We're going to Aunt Amina's farm.",
       "exAr": "سنذهب إلى مزرعة العمّة أمينة."
      }
     ],
     "reading": {
      "title": "Holidays in Palestine",
      "paras": [
       {
        "en": "Amy and Ben want to go on holiday. The long summer holiday is in the months of June, July and August. \"June, July and August are very hot. I want to go to the beach.\" \"Oh good! It's the summer holiday. I want to go to Haifa.\"",
        "ar": "إيمي وبن يريدان الذهاب في عطلة. العطلة الصيفية الطويلة في أشهر حزيران وتموز وآب. «حزيران وتموز وآب حارّة جدّاً. أريد أن أذهب إلى الشاطئ.» «رائع! إنها العطلة الصيفية. أريد أن أذهب إلى حيفا.»"
       },
       {
        "en": "Omar and Rania look at the winter months of December, January and February. In February we have a holiday too. \"December and January are very cold. What are we going to do in February?\" \"It's a holiday. We're going to Aunt Amina's farm. We can ride the horses.\"",
        "ar": "عمر ورانيا ينظران إلى أشهر الشتاء: كانون الأول وكانون الثاني وشباط. وفي شباط لدينا عطلة أيضاً. «كانون الأول وكانون الثاني باردان جدّاً. ماذا سنفعل في شباط؟» «إنها عطلة. سنذهب إلى مزرعة العمّة أمينة. نستطيع ركوب الأحصنة.»"
       },
       {
        "en": "The season of autumn is windy. The months of September, October and November are in autumn. \"Look Ben! We can fly our kites in October. It's windy.\" \"Great! I like to fly my kite. What are you doing in that photo?\" \"Rania and I are collecting olives.\"",
        "ar": "فصل الخريف كثير الرياح. أشهر أيلول وتشرين الأول وتشرين الثاني في الخريف. «انظر يا بن! نستطيع تطيير طائراتنا الورقية في تشرين الأول. الجوّ عاصف.» «رائع! أحبّ تطيير طائرتي الورقية. ماذا تفعلون في تلك الصورة؟» «أنا ورانيا نقطف الزيتون.»"
       },
       {
        "en": "Amy and Rania look at the internet. They look at the spring flowers. Spring is in the months of March, April and May. \"I like spring. Spring is March, April and May?\" \"Yes, sometimes it's rainy in spring and we play indoors.\"",
        "ar": "إيمي ورانيا تنظران إلى الإنترنت. إنهما تنظران إلى أزهار الربيع. الربيع في أشهر آذار ونيسان وأيار. «أحبّ الربيع. الربيع هو آذار ونيسان وأيار، أليس كذلك؟» «نعم، يكون الجوّ ماطراً أحياناً في الربيع ونلعب داخل البيت.»"
       }
      ],
      "questions": [
       {
        "q": "When is the long summer holiday?",
        "o": [
         "December, January and February",
         "June, July and August",
         "March, April and May"
        ],
        "a": 1
       },
       {
        "q": "Which season is windy?",
        "o": [
         "Winter",
         "Spring",
         "Autumn"
        ],
        "a": 2
       },
       {
        "q": "What can they do in October when it is windy?",
        "o": [
         "Fly kites",
         "Swim",
         "Ride horses"
        ],
        "a": 0
       },
       {
        "q": "Where are Omar and Rania going in February?",
        "o": [
         "To the beach",
         "To Aunt Amina's farm",
         "To Haifa"
        ],
        "a": 1
       },
       {
        "tf": true,
        "q": "Spring is in March, April and May."
       },
       {
        "tf": false,
        "q": "In spring it is sometimes snowy and they play indoors.",
        "why": "It is sometimes rainy in spring."
       },
       {
        "q": "What are they collecting in the photo?",
        "o": [
         "Flowers",
         "Olives",
         "Kites"
        ],
        "a": 1
       }
      ]
     },
     "rules": [
      {
       "title": "Months and seasons with in",
       "titleAr": "الشهور والفصول مع in",
       "explain": "في السنة <b>١٢ شهراً</b> وأربعة <b>فصول</b>. في فلسطين: الشتاء (winter) كانون الأول وكانون الثاني وشباط، والربيع (spring) آذار ونيسان وأيار، والصيف (summer) حزيران وتموز وآب، والخريف (autumn) أيلول وتشرين الأول وتشرين الثاني. نستعمل الحرف <b>in</b> قبل الشهر أو الفصل، ونكتب اسم الشهر بـ<b>حرفٍ كبير</b>: January، February، March، April، May، June، July، August، September، October، November، December.",
       "form": "in + month / season",
       "examples": [
        {
         "en": "The long summer holiday is **in** June, July and August.",
         "ar": "العطلة الصيفية الطويلة في حزيران وتموز وآب."
        },
        {
         "en": "We can fly our kites **in** October.",
         "ar": "نستطيع تطيير طائراتنا الورقية في تشرين الأول."
        },
        {
         "en": "Spring is **in** March, April and May.",
         "ar": "الربيع في آذار ونيسان وأيار."
        },
        {
         "en": "**In** February we have a holiday too.",
         "ar": "في شباط لدينا عطلة أيضاً."
        }
       ],
       "questions": [
        {
         "q": "We collect olives ___ October.",
         "o": [
          "in",
          "on",
          "at"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "June, July and ___ are the summer months.",
         "a": [
          "August"
         ]
        },
        {
         "q": "Which month is the first month of the year?",
         "o": [
          "December",
          "January",
          "February"
         ],
         "a": 1
        },
        {
         "q": "September, October and November are in ___.",
         "o": [
          "spring",
          "summer",
          "autumn"
         ],
         "a": 2
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Spring",
          "is",
          "in",
          "March,",
          "April",
          "and",
          "May."
         ]
        }
       ]
      },
      {
       "title": "Present simple and present continuous",
       "titleAr": "المضارع البسيط والمضارع المستمر",
       "explain": "نستعمل <b>المضارع البسيط</b> لما نفعله <b>كلّ يوم</b> (every day): I wash my hands. ومع he / she / it نضيف <b>s</b> أو <b>es</b>: She ride<b>s</b> her bike، He brush<b>es</b> his teeth، She go<b>es</b> to school، He do<b>es</b> his homework. ونستعمل <b>المضارع المستمر</b> (am / is / are + V-ing) لما يحدث <b>الآن</b>: Omar and his friends <b>are flying</b> their kites now. للنفي نستعمل <b>don't / doesn't</b> + الفعل.",
       "form": "كلّ يوم: V / V(s)   ·   الآن: am / is / are + V-ing",
       "examples": [
        {
         "en": "I **wash** my hands every day.",
         "ar": "أغسل يديّ كلّ يوم."
        },
        {
         "en": "She **rides** her bike every day.",
         "ar": "تركب درّاجتها كلّ يوم."
        },
        {
         "en": "He **goes** to the mosque.",
         "ar": "يذهب إلى المسجد."
        },
        {
         "en": "Rania and I **are collecting** olives.",
         "ar": "أنا ورانيا نقطف الزيتون الآن."
        }
       ],
       "questions": [
        {
         "q": "She ___ her bike every day.",
         "o": [
          "ride",
          "rides",
          "is riding"
         ],
         "a": 1
        },
        {
         "q": "Every day I ___ my hands.",
         "o": [
          "wash",
          "washes",
          "washing"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "He ___ his teeth every day. (brush)",
         "a": [
          "brushes"
         ]
        },
        {
         "q": "Look! Omar and his friends ___ their kites now.",
         "o": [
          "fly",
          "flies",
          "are flying"
         ],
         "a": 2
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "He",
          "goes",
          "to",
          "the",
          "mosque",
          "every",
          "day."
         ]
        }
       ]
      },
      {
       "title": "Joining with and",
       "titleAr": "الربط بـ and",
       "explain": "نستعمل <b>and</b> (و) لنربط كلمتين أو جملتين متقاربتين في المعنى، فلا نكرّر الكلمات نفسها. عند ذكر ثلاثة أشياء نضع فاصلة بين الأوّلين ونضع and قبل الأخير: June, July <b>and</b> August. ولا ننسَ <b>الحرف الكبير</b> في أوّل الجملة و<b>النقطة</b> في آخرها.",
       "form": "A + and + B   /   A, B and C",
       "examples": [
        {
         "en": "We collect oranges **and** lemons in December.",
         "ar": "نقطف البرتقال والليمون في كانون الأول."
        },
        {
         "en": "In July we collect grapes **and** figs.",
         "ar": "في تموز نقطف العنب والتين."
        },
        {
         "en": "In August you can collect apples **and** go swimming.",
         "ar": "في آب تستطيع قطف التفّاح والسباحة."
        },
        {
         "en": "June, July **and** August are very hot.",
         "ar": "حزيران وتموز وآب حارّة جدّاً."
        }
       ],
       "questions": [
        {
         "q": "We collect grapes ___ figs in July.",
         "o": [
          "and",
          "in",
          "on"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "In August you can go swimming ___ collect apples.",
         "a": [
          "and"
         ]
        },
        {
         "q": "Which sentence is correct (Unit 4: Holidays in Palestine)?",
         "o": [
          "We collect and oranges lemons in December.",
          "We collect oranges lemons and in December.",
          "We collect oranges and lemons in December."
         ],
         "a": 2
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Amy",
          "and",
          "Rania",
          "look",
          "at",
          "the",
          "internet."
         ]
        },
        {
         "tf": true,
         "q": "We start a sentence with a capital letter and end it with a full stop."
        }
       ]
      }
     ],
     "mastery": [
      {
       "q": "\"month\" means:",
       "o": [
        "شهر",
        "سنة",
        "فصل"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "q": "\"سنة\" in English is:",
       "o": [
        "month",
        "year",
        "season"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "There are twelve months in a year.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "July is a cold month.",
       "why": "July is a hot month in summer.",
       "lv": "easy"
      },
      {
       "q": "\"olives\" means:",
       "o": [
        "أحصنة",
        "مزرعة",
        "زيتون"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "match",
       "q": "صِل كلّ كلمة بمعناها",
       "pairs": [
        [
         "winter",
         "الشتاء"
        ],
        [
         "spring",
         "الربيع"
        ],
        [
         "summer",
         "الصيف"
        ],
        [
         "autumn",
         "الخريف"
        ]
       ],
       "lv": "medium"
      },
      {
       "q": "In autumn it is ___ and we fly kites.",
       "o": [
        "hot",
        "windy",
        "snowy"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "q": "Rania doesn't like to get wet. On rainy days she stays ___.",
       "o": [
        "outdoors",
        "indoors",
        "windy"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "q": "Omar and Rania are going to Aunt Amina's ___ in February.",
       "o": [
        "farm",
        "kite",
        "olives"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "q": "Amy and Ben want to go to the beach in ___.",
       "o": [
        "December",
        "August",
        "February"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "q": "Which season is in September, October and November?",
       "o": [
        "Spring",
        "Winter",
        "Autumn"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "February has 28 days and sometimes ___ days.",
       "a": [
        "29",
        "twenty-nine",
        "twenty nine"
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Amy ___ snowy days. She stays indoors. (not / like)",
       "a": [
        "doesn't like",
        "does not like"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "It",
        "is",
        "sometimes",
        "rainy",
        "in",
        "spring."
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "We",
        "can",
        "fly",
        "our",
        "kites",
        "in",
        "October."
       ],
       "lv": "hard"
      },
      {
       "q": "Which sentence about every day is correct?",
       "o": [
        "She wash her hands every day.",
        "She washes her hands every day.",
        "She is wash her hands every day."
       ],
       "a": 1,
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "5": {
   "title": "كرة السلة",
   "titleEn": "Basketball",
   "lessons": [
    {
     "id": "5-1",
     "title": "Basketball",
     "titleAr": "كرة السلة",
     "vocab": [
      {
       "en": "fat",
       "ar": "سمين",
       "em": "🐷",
       "ex": "Ben is shorter and fatter in the photo.",
       "exAr": "بن أقصر وأسمن في الصورة."
      },
      {
       "en": "thin",
       "ar": "نحيف",
       "em": "🥢",
       "ex": "Thin people are lighter than fat people.",
       "exAr": "الناس النحاف أخفّ وزناً من الناس السمان."
      },
      {
       "en": "heavy",
       "ar": "ثقيل",
       "em": "🏋️",
       "ex": "Dwight Howard is heavier than Ben.",
       "exAr": "دوايت هوارد أثقل من بن."
      },
      {
       "en": "light",
       "ar": "خفيف",
       "em": "🪶",
       "ex": "In this photo I'm younger and lighter.",
       "exAr": "في هذه الصورة أنا أصغر سنّاً وأخفّ."
      },
      {
       "en": "high",
       "ar": "عالٍ / عالياً",
       "em": "⬆️",
       "ex": "You need to throw the ball high.",
       "exAr": "عليك أن ترمي الكرة عالياً."
      },
      {
       "en": "low",
       "ar": "منخفض / منخفضاً",
       "em": "⬇️",
       "ex": "Throw the ball low, not high.",
       "exAr": "ارمِ الكرة منخفضة لا عالية."
      },
      {
       "en": "young",
       "ar": "صغير السنّ / شابّ",
       "em": "🧒",
       "ex": "Everyone can play: young and old.",
       "exAr": "يستطيع الجميع اللعب: الصغار والكبار."
      },
      {
       "en": "wide",
       "ar": "عريض / واسع",
       "em": "↔️",
       "ex": "The Dead Sea is wider than a river.",
       "exAr": "البحر الميّت أوسع من النهر."
      },
      {
       "en": "strong",
       "ar": "قويّ",
       "em": "💪",
       "ex": "You need to be strong and fast.",
       "exAr": "عليك أن تكون قويّاً وسريعاً."
      },
      {
       "en": "throw",
       "ar": "يرمي",
       "em": "🏀",
       "ex": "He can throw the ball low and high.",
       "exAr": "يستطيع أن يرمي الكرة منخفضة وعالية."
      },
      {
       "en": "long",
       "ar": "طويل (الطول بين طرفين)",
       "em": "📏",
       "ex": "The river is long.",
       "exAr": "النهر طويل."
      },
      {
       "en": "clever",
       "ar": "ذكي / بارع",
       "em": "🧠",
       "ex": "He is clever at playing basketball.",
       "exAr": "هو بارع في لعب كرة السلة."
      },
      {
       "en": "shoulders",
       "ar": "كتفان",
       "em": "🤷",
       "ex": "He has wide shoulders.",
       "exAr": "له كتفان عريضتان."
      },
      {
       "en": "arms",
       "ar": "ذراعان",
       "em": "🦾",
       "ex": "He has very strong arms.",
       "exAr": "له ذراعان قويّتان جدّاً."
      }
     ],
     "reading": {
      "title": "Basketball",
      "paras": [
       {
        "en": "Basketball is a fast sport. Boys and girls can play basketball. It is great fun.",
        "ar": "كرة السلة رياضة سريعة. يستطيع الأولاد والبنات لعب كرة السلة. إنها ممتعة جدّاً."
       },
       {
        "en": "You need five people to play basketball. Everyone can play this sport: young, old, tall, short, thin, heavy and light too. You need to be clever and throw the ball high. You need to be strong and fast.",
        "ar": "تحتاج إلى خمسة أشخاص لتلعب كرة السلة. يستطيع الجميع ممارسة هذه الرياضة: الصغار والكبار، الطوال والقصار، النحاف والثقال والخفاف أيضاً. عليك أن تكون ذكيّاً وأن ترمي الكرة عالياً. وعليك أن تكون قويّاً وسريعاً."
       },
       {
        "en": "This is Dwight Howard. He is American. He is over 2 metres tall and is 120 kilos. He has wide shoulders and very strong arms. He is clever at playing basketball. He can throw the ball low and high.",
        "ar": "هذا دوايت هوارد. إنه أمريكي. طوله أكثر من مترين ووزنه ١٢٠ كيلوغراماً. له كتفان عريضتان وذراعان قويّتان جدّاً. وهو بارع في لعب كرة السلة. يستطيع أن يرمي الكرة منخفضة وعالية."
       },
       {
        "en": "Ben: I like playing basketball. In this photo I'm younger, shorter and fatter.",
        "ar": "بن: أحبّ لعب كرة السلة. في هذه الصورة أنا أصغر سنّاً وأقصر وأسمن."
       },
       {
        "en": "Omar: Hey, in this photo we're first in the basketball games. I'm younger and lighter. Dwight Howard? He's heavier than me. He's stronger than me. He's amazing!",
        "ar": "عمر: انظر! في هذه الصورة نحن الأوائل في مباريات كرة السلة. أنا أصغر سنّاً وأخفّ. أمّا دوايت هوارد؟ فهو أثقل منّي وأقوى منّي. إنه مذهل!"
       }
      ],
      "questions": [
       {
        "q": "How many people do you need to play basketball?",
        "o": [
         "Two",
         "Five",
         "Fifteen"
        ],
        "a": 1
       },
       {
        "q": "What does Dwight Howard have?",
        "o": [
         "Wide shoulders and very strong arms",
         "Short arms and thin legs",
         "A very small ball"
        ],
        "a": 0
       },
       {
        "q": "What can Dwight Howard do?",
        "o": [
         "He can only throw the ball low.",
         "He can only jump very high.",
         "He can throw the ball low and high."
        ],
        "a": 2
       },
       {
        "q": "What does Omar say about Dwight Howard?",
        "o": [
         "He is slower than me.",
         "He is amazing!",
         "He is lighter than me."
        ],
        "a": 1
       },
       {
        "q": "In his photo, Ben is ...",
        "o": [
         "older, taller and thinner",
         "younger, shorter and fatter",
         "lighter and first in the games"
        ],
        "a": 1
       },
       {
        "tf": true,
        "q": "Boys and girls can play basketball."
       },
       {
        "tf": false,
        "q": "Dwight Howard is a short, thin man.",
        "why": "هو طويل (أكثر من مترين) وله كتفان عريضتان وذراعان قويّتان."
       }
      ]
     },
     "rules": [
      {
       "title": "Comparative adjectives",
       "titleAr": "صفة المقارنة (er + than)",
       "explain": "نستعمل <b>صفة المقارنة</b> لنقارن بين شخصين أو شيئين. نضيف <b>-er</b> إلى الصفة القصيرة ثم نكتب <b>than</b> (من): <b>heavier than</b> = أثقل من. انتبه للإملاء: <b>fat → fatter</b> و<b>thin → thinner</b> (نكرّر الحرف الأخير)، و<b>heavy → heavier</b> (نحوّل y إلى ier).",
       "form": "Subject + is + adjective-er + than + ...",
       "examples": [
        {
         "en": "Dwight Howard is **heavier** than Ben.",
         "ar": "دوايت هوارد أثقل من بن."
        },
        {
         "en": "He's **stronger** than me.",
         "ar": "هو أقوى منّي."
        },
        {
         "en": "In this photo I'm **younger** and **lighter**.",
         "ar": "في هذه الصورة أنا أصغر سنّاً وأخفّ."
        },
        {
         "en": "The Dead Sea is **wider** than a river.",
         "ar": "البحر الميّت أوسع من النهر."
        }
       ],
       "questions": [
        {
         "q": "Omar is ___ than Ben. He is first in the race.",
         "o": [
          "slower",
          "faster",
          "fast"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "The elephant is ___ than the cat. (heavy)",
         "a": [
          "heavier"
         ]
        },
        {
         "type": "type",
         "q": "A rope is ___ than a pencil. (long)",
         "a": [
          "longer"
         ]
        },
        {
         "q": "A boy of ten is ___ than a boy of five.",
         "o": [
          "younger",
          "older",
          "oldest"
         ],
         "a": 1
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Ben",
          "is",
          "fatter",
          "than",
          "Omar."
         ]
        },
        {
         "q": "Choose the correct spelling for «أنحف من».",
         "o": [
          "thiner",
          "thinner",
          "thinnner"
         ],
         "a": 1
        }
       ]
      },
      {
       "title": "Like + verb-ing",
       "titleAr": "أحبّ + فعل بصيغة ing",
       "explain": "بعد الفعل <b>like</b> (يحبّ) نضيف إلى الفعل <b>-ing</b> للكلام عن الأشياء التي نحبّ فعلها: <b>I like playing basketball</b> = أحبّ لعب كرة السلة. مع الغائب (he / she) نقول <b>likes</b>.",
       "form": "Subject + like(s) + verb-ing",
       "examples": [
        {
         "en": "I like **playing** basketball.",
         "ar": "أحبّ لعب كرة السلة."
        },
        {
         "en": "Ben likes **playing** basketball.",
         "ar": "بن يحبّ لعب كرة السلة."
        },
        {
         "en": "Boys and girls like **playing** games.",
         "ar": "يحبّ الأولاد والبنات ممارسة الألعاب."
        },
        {
         "en": "She likes **watching** TV.",
         "ar": "هي تحبّ مشاهدة التلفاز."
        }
       ],
       "questions": [
        {
         "q": "We all like ___ with our friends.",
         "o": [
          "play",
          "playing",
          "played"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Omar likes ___ the ball. (throw)",
         "a": [
          "throwing"
         ]
        },
        {
         "q": "She likes ___ football on TV.",
         "o": [
          "watching",
          "watch",
          "watches"
         ],
         "a": 0
        },
        {
         "q": "Which one is right? Choose.",
         "o": [
          "I like run fast.",
          "I like running fast.",
          "I like runs fast."
         ],
         "a": 1
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Boys",
          "and",
          "girls",
          "like",
          "playing",
          "basketball."
         ]
        }
       ]
      },
      {
       "title": "Need to / can",
       "titleAr": "يحتاج إلى / يستطيع",
       "explain": "نقول <b>need to</b> + فعل للشيء الذي نحتاج أن نفعله أو أن نكونه: <b>You need to be strong</b> = عليك أن تكون قويّاً. ونقول <b>can</b> + فعل بدون to للقدرة والإمكان: <b>He can throw the ball</b> = يستطيع أن يرمي الكرة.",
       "form": "need to + verb   |   can + verb",
       "examples": [
        {
         "en": "You **need to** be strong and fast.",
         "ar": "عليك أن تكون قويّاً وسريعاً."
        },
        {
         "en": "You **need to** throw the ball high.",
         "ar": "عليك أن ترمي الكرة عالياً."
        },
        {
         "en": "Everyone **can** play this sport.",
         "ar": "يستطيع الجميع ممارسة هذه الرياضة."
        },
        {
         "en": "He **can** throw the ball low and high.",
         "ar": "يستطيع أن يرمي الكرة منخفضة وعالية."
        }
       ],
       "questions": [
        {
         "q": "You need ___ clever to play.",
         "o": [
          "be",
          "to be",
          "being"
         ],
         "a": 1
        },
        {
         "q": "He can ___ the ball high.",
         "o": [
          "throws",
          "throw",
          "to throw"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Boys and girls can ___ basketball. (play)",
         "a": [
          "play"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "You",
          "need",
          "to",
          "be",
          "strong."
         ]
        },
        {
         "q": "How many people do you need ___ a basketball team?",
         "o": [
          "to have",
          "having",
          "have"
         ],
         "a": 0
        }
       ]
      }
     ],
     "mastery": [
      {
       "type": "match",
       "q": "صِل كلّ كلمة بمعناها",
       "pairs": [
        [
         "fat",
         "سمين"
        ],
        [
         "thin",
         "نحيف"
        ],
        [
         "strong",
         "قويّ"
        ],
        [
         "wide",
         "عريض"
        ],
        [
         "clever",
         "ذكي"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة light في الجملة: Omar is younger and lighter؟",
       "o": [
        "خفيف",
        "ثقيل",
        "طويل"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "q": "اختر الكلمة الإنجليزية التي تعني «منخفض»:",
       "o": [
        "high",
        "low",
        "long"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Basketball is a fast sport.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "You need ten people to play basketball.",
       "why": "تحتاج إلى خمسة أشخاص (five people) فقط.",
       "lv": "easy"
      },
      {
       "q": "Who has wide shoulders and very strong arms?",
       "o": [
        "Omar",
        "Amy",
        "Dwight Howard"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Dwight Howard is ___ than Ben. (heavy)",
       "a": [
        "heavier"
       ],
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Basketball",
        "is",
        "a",
        "fast",
        "sport."
       ],
       "lv": "medium"
      },
      {
       "q": "ما معنى: throw the ball high؟",
       "o": [
        "يمسك الكرة بقوّة",
        "يرمي الكرة عالياً",
        "يركل الكرة بعيداً"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "tf": false,
       "q": "Dwight Howard can only throw the ball high.",
       "why": "يستطيع أن يرمي الكرة منخفضة وعالية (low and high).",
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "We like ___ basketball at school. (play)",
       "a": [
        "playing"
       ],
       "lv": "medium"
      },
      {
       "q": "Which sentence compares correctly?",
       "o": [
        "Omar is more young than Ben.",
        "Omar is younger than Ben.",
        "Omar is youngest than Ben."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "The Dead Sea is ___ than a river. (wide)",
       "a": [
        "wider"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "You",
        "need",
        "to",
        "be",
        "clever",
        "and",
        "strong."
       ],
       "lv": "hard"
      },
      {
       "q": "Thin people are ___ than fat people.",
       "o": [
        "heavier",
        "wider",
        "lighter"
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "Short and thin people cannot play basketball.",
       "why": "يستطيع الجميع لعبها: Everyone can play this sport.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "6": {
   "title": "أشياء من حولنا",
   "titleEn": "Things around us",
   "lessons": [
    {
     "id": "6-1",
     "title": "Things around us",
     "titleAr": "أشياء من حولنا",
     "vocab": [
      {
       "en": "TV programme",
       "ar": "برنامج تلفزيوني",
       "em": "📺",
       "ex": "These sports TV programmes are for Saturday.",
       "exAr": "برامج التلفاز الرياضية هذه ليوم السبت."
      },
      {
       "en": "news",
       "ar": "أخبار",
       "em": "📰",
       "ex": "I want to watch the football and the sports news.",
       "exAr": "أريد أن أشاهد مباراة كرة القدم والأخبار الرياضية."
      },
      {
       "en": "expensive",
       "ar": "غالٍ",
       "em": "💎",
       "ex": "It's very expensive.",
       "exAr": "إنه غالٍ جدّاً."
      },
      {
       "en": "cheap",
       "ar": "رخيص",
       "em": "🏷️",
       "ex": "Oh look! I like that house. It's not cheap!",
       "exAr": "انظر! يعجبني ذلك البيت. إنه ليس رخيصاً!"
      },
      {
       "en": "beautiful",
       "ar": "جميل",
       "em": "🌸",
       "ex": "What a beautiful bird!",
       "exAr": "يا له من طائر جميل!"
      },
      {
       "en": "warm",
       "ar": "دافئ",
       "em": "☀️",
       "ex": "It likes warm weather.",
       "exAr": "إنه يحبّ الطقس الدافئ."
      },
      {
       "en": "cool",
       "ar": "بارد قليلاً / معتدل البرودة",
       "em": "❄️",
       "ex": "It's very cool in England.",
       "exAr": "الجوّ بارد جدّاً في إنجلترا."
      },
      {
       "en": "dirty",
       "ar": "وسخ",
       "em": "🧺",
       "ex": "It's difficult to clean big dirty cars.",
       "exAr": "من الصعب تنظيف السيّارات الكبيرة الوسخة."
      },
      {
       "en": "clean",
       "ar": "نظيف",
       "em": "🧼",
       "ex": "My hands are clean now.",
       "exAr": "يداي نظيفتان الآن."
      },
      {
       "en": "newspaper",
       "ar": "صحيفة / جريدة",
       "em": "🗞️",
       "ex": "You can look at cars to buy in this newspaper.",
       "exAr": "يمكنك أن تنظر إلى السيّارات المعروضة للبيع في هذه الصحيفة."
      },
      {
       "en": "earlier",
       "ar": "أبكر / أسبق",
       "em": "⏰",
       "ex": "The volleyball is earlier than the football.",
       "exAr": "الكرة الطائرة أبكر من كرة القدم."
      },
      {
       "en": "which",
       "ar": "أيّ (للسؤال عن الاختيار)",
       "em": "❓",
       "ex": "We need a new car. Which car do you like?",
       "exAr": "نحتاج إلى سيّارة جديدة. أيّ سيّارة تعجبك؟"
      }
     ],
     "reading": {
      "title": "Things around us",
      "paras": [
       {
        "en": "These sports TV programmes are for Saturday. Omar: I want to watch the football and the sports news. Rania: OK, I want to watch the volleyball, it's earlier than the football.",
        "ar": "برامج التلفاز الرياضية هذه ليوم السبت. عمر: أريد أن أشاهد مباراة كرة القدم والأخبار الرياضية. رانيا: حسناً، أنا أريد أن أشاهد الكرة الطائرة، فهي أبكر من كرة القدم."
       },
       {
        "en": "This book is about birds of Palestine. The green bee-eater is very beautiful. – What a beautiful bird! It's more beautiful than the birds in London. – Do we have this bird in England? – No, this bird doesn't live in England. It likes warm weather. It's very cool in England.",
        "ar": "هذا الكتاب عن طيور فلسطين. الوروار الأخضر (آكل النحل الأخضر) جميل جدّاً. – يا له من طائر جميل! إنه أجمل من طيور لندن. – هل عندنا هذا الطائر في إنجلترا؟ – لا، هذا الطائر لا يعيش في إنجلترا. إنه يحبّ الطقس الدافئ. والجوّ بارد جدّاً في إنجلترا."
       },
       {
        "en": "You can find how much a house is on the internet. – Oh look! I like that house. It's not cheap! – It's very expensive. That's the most expensive house in that street.",
        "ar": "يمكنك أن تعرف سعر البيت على الإنترنت. – انظر! يعجبني ذلك البيت. إنه ليس رخيصاً! – إنه غالٍ جدّاً. هذا أغلى بيت في ذلك الشارع."
       },
       {
        "en": "You can look at cars to buy in this newspaper. There are cheap and expensive cars. – We need a new car. Which car do you like? – I like this one. It's not too expensive. It's not too big. It's difficult to clean big dirty cars.",
        "ar": "يمكنك أن تنظر إلى السيّارات المعروضة للبيع في هذه الصحيفة. فيها سيّارات رخيصة وسيّارات غالية. – نحتاج إلى سيّارة جديدة. أيّ سيّارة تعجبك؟ – تعجبني هذه. ليست غالية جدّاً وليست كبيرة جدّاً. فمن الصعب تنظيف السيّارات الكبيرة الوسخة."
       }
      ],
      "questions": [
       {
        "q": "Which TV programme does Rania want to watch?",
        "o": [
         "The football",
         "The volleyball",
         "The news"
        ],
        "a": 1
       },
       {
        "q": "Why does Rania choose the volleyball?",
        "o": [
         "It is earlier than the football.",
         "It is more expensive.",
         "It is a cartoon."
        ],
        "a": 0
       },
       {
        "q": "What weather does the green bee-eater like?",
        "o": [
         "Cool weather",
         "Cold weather",
         "Warm weather"
        ],
        "a": 2
       },
       {
        "tf": false,
        "q": "The green bee-eater lives in England.",
        "why": "الطائر لا يعيش في إنجلترا لأن الجوّ بارد هناك."
       },
       {
        "q": "Where can you find how much a house is?",
        "o": [
         "In a book about birds",
         "On the internet",
         "On the sports programmes"
        ],
        "a": 1
       },
       {
        "tf": true,
        "q": "The house in the picture is the most expensive house in that street."
       },
       {
        "q": "Why is it difficult to clean some cars?",
        "o": [
         "Because they are big and dirty.",
         "Because they are cheap.",
         "Because they are warm."
        ],
        "a": 0
       }
      ]
     },
     "rules": [
      {
       "title": "more ... than",
       "titleAr": "المقارنة بـ more + than",
       "explain": "مع الصفات الطويلة (مقطعان صوتيان فأكثر مثل <b>beautiful</b> و<b>expensive</b>) لا نضيف er، بل نضع <b>more</b> قبل الصفة ثم <b>than</b>: <b>more beautiful than</b> = أجمل من. أمّا الصفات القصيرة فنضيف إليها er كما تعلّمنا: <b>cheaper</b> و<b>cooler</b> و<b>warmer</b>.",
       "form": "Subject + is + more + long adjective + than + ...",
       "examples": [
        {
         "en": "It's **more beautiful** than the birds in London.",
         "ar": "إنه أجمل من طيور لندن."
        },
        {
         "en": "A car is **more expensive** than a bike.",
         "ar": "السيّارة أغلى من الدرّاجة."
        },
        {
         "en": "Volleyball is **more exciting** than basketball.",
         "ar": "الكرة الطائرة أكثر إثارة من كرة السلة."
        },
        {
         "en": "England is **cooler** than Palestine.",
         "ar": "إنجلترا أبرد من فلسطين."
        }
       ],
       "questions": [
        {
         "q": "A TV is ___ expensive than a telephone.",
         "o": [
          "more",
          "most",
          "much"
         ],
         "a": 0
        },
        {
         "q": "A pencil is ___ than a car.",
         "o": [
          "cheap",
          "more cheap",
          "cheaper"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "A butterfly is more ___ than a bee. (beautiful)",
         "a": [
          "beautiful"
         ]
        },
        {
         "q": "Football is ___ exciting than swimming.",
         "o": [
          "most",
          "more",
          "the"
         ],
         "a": 1
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Birds",
          "are",
          "more",
          "beautiful",
          "than",
          "bees."
         ]
        },
        {
         "q": "Palestine is ___ than England.",
         "o": [
          "more warm",
          "warm",
          "warmer"
         ],
         "a": 2
        }
       ]
      },
      {
       "title": "Superlatives",
       "titleAr": "صيغة التفضيل (the -est / the most)",
       "explain": "لنقول إنّ شيئاً هو <b>الأكثر</b> بين ثلاثة أشياء أو أكثر نستعمل <b>the</b> مع الصفة القصيرة + <b>-est</b>: <b>the cheapest</b> = الأرخص، ومع الصفة الطويلة نقول <b>the most</b> + الصفة: <b>the most expensive</b> = الأغلى. انتبه: <b>big → biggest</b> و<b>hot → hottest</b> و<b>dirty → dirtiest</b>.",
       "form": "Subject + is + the adjective-est   |   the most + long adjective",
       "examples": [
        {
         "en": "That's the **most expensive** house in that street.",
         "ar": "هذا أغلى بيت في ذلك الشارع."
        },
        {
         "en": "December is the **coolest** month.",
         "ar": "كانون الأول أبرد الشهور."
        },
        {
         "en": "August is the **hottest** month.",
         "ar": "آب أشدّ الشهور حرّاً."
        },
        {
         "en": "Cats are the **most beautiful**.",
         "ar": "القطط هي الأجمل."
        }
       ],
       "questions": [
        {
         "q": "Winter is the ___ season of the year.",
         "o": [
          "cooler",
          "coolest",
          "most cool"
         ],
         "a": 1
        },
        {
         "q": "This is the ___ expensive car in the street.",
         "o": [
          "more",
          "most",
          "much"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "The giraffe is the ___ beautiful animal.",
         "a": [
          "most"
         ]
        },
        {
         "type": "type",
         "q": "The can is smaller than the carton. The can is the ___. (small)",
         "a": [
          "smallest"
         ]
        },
        {
         "q": "The chair is big. The table is bigger than the chair. The sofa is the ___.",
         "o": [
          "bigger",
          "most big",
          "biggest"
         ],
         "a": 2
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "The",
          "yellow",
          "car",
          "is",
          "the",
          "cheapest."
         ]
        }
       ]
      },
      {
       "title": "Which question",
       "titleAr": "السؤال بـ Which",
       "explain": "نستعمل <b>Which</b> (أيّ) لنسأل عن الاختيار بين أشياء معيّنة: <b>Which car do you like?</b> = أيّ سيّارة تعجبك؟ ونجيب بذكر الشيء: <b>I like this one.</b> بعد Which نضع الاسم ثم do أو does، وقد يأتي بعد الاسم الفعل مباشرةً: <b>Which cars are the most expensive?</b>",
       "form": "Which + noun + do/does + subject + verb?",
       "examples": [
        {
         "en": "**Which** car do you like?",
         "ar": "أيّ سيّارة تعجبك؟"
        },
        {
         "en": "**Which** house does Ben's mum like?",
         "ar": "أيّ بيت تحبّه أمّ بن؟"
        },
        {
         "en": "**Which** animal do you think is the most beautiful?",
         "ar": "أيّ حيوان تظنّه الأجمل؟"
        },
        {
         "en": "**Which** cars are the most expensive?",
         "ar": "أيّ السيّارات هي الأغلى؟"
        }
       ],
       "questions": [
        {
         "q": "___ car do you like?",
         "o": [
          "Who",
          "Which",
          "When"
         ],
         "a": 1
        },
        {
         "q": "Which house ___ Ben's mum like?",
         "o": [
          "do",
          "is",
          "does"
         ],
         "a": 2
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Which",
          "animal",
          "do",
          "you",
          "like?"
         ]
        },
        {
         "type": "type",
         "q": "Tell me ___ car you like. (أيّ)",
         "a": [
          "which"
         ]
        },
        {
         "q": "Choose the correct question.",
         "o": [
          "Which colour you like?",
          "Which colour do you like?",
          "Which colour does you like?"
         ],
         "a": 1
        }
       ]
      }
     ],
     "mastery": [
      {
       "type": "match",
       "q": "صِل كلّ كلمة بمعناها",
       "pairs": [
        [
         "TV programme",
         "برنامج تلفزيوني"
        ],
        [
         "news",
         "أخبار"
        ],
        [
         "newspaper",
         "صحيفة"
        ],
        [
         "earlier",
         "أبكر"
        ],
        [
         "cheap",
         "رخيص"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة expensive؟",
       "o": [
        "غالٍ",
        "رخيص",
        "نظيف"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "q": "اختر الكلمة التي تعني «نظيف»:",
       "o": [
        "dirty",
        "warm",
        "clean"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "A newspaper has news in it.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Beautiful means ugly.",
       "why": "beautiful تعني جميل، وعكسها ugly (قبيح).",
       "lv": "easy"
      },
      {
       "q": "كيف نقول «أجمل من» بالإنجليزية؟",
       "o": [
        "beautifuler than",
        "more beautiful than",
        "most beautiful than"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "The red car is the ___ car. (big)",
       "a": [
        "biggest"
       ],
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "That's",
        "the",
        "most",
        "expensive",
        "house",
        "in",
        "that",
        "street."
       ],
       "lv": "medium"
      },
      {
       "q": "January is ___ than July in Palestine.",
       "o": [
        "cooler",
        "coolest",
        "more cool"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "tf": false,
       "q": "Volleyball is later than football on TV.",
       "why": "الكرة الطائرة الساعة ١٣:٣٠ وكرة القدم الساعة ١٤:٣٠، فالكرة الطائرة أبكر (earlier).",
       "lv": "medium"
      },
      {
       "q": "What does Omar want to watch?",
       "o": [
        "Cartoons and a film",
        "Swimming",
        "The football and the sports news"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "q": "اختر الجملة الصحيحة:",
       "o": [
        "Cats are the more beautiful.",
        "Cats are the most beautiful.",
        "Cats are most the beautiful."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Small cars are ___ than big cars. (cheap)",
       "a": [
        "cheaper"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Butterflies",
        "are",
        "more",
        "beautiful",
        "than",
        "bees."
       ],
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "It is easy to clean big dirty cars.",
       "why": "النصّ يقول: It's difficult to clean big dirty cars.",
       "lv": "hard"
      },
      {
       "q": "The yellow car costs 5,000 JD, the red car 8,000 JD and the blue car 10,000 JD. Which car is the most expensive?",
       "o": [
        "The red car",
        "The yellow car",
        "The blue car"
       ],
       "a": 2,
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "7": {
   "title": "ما أحبّ فعله ولماذا",
   "titleEn": "What I like doing and why",
   "lessons": [
    {
     "id": "7-1",
     "title": "What I like doing and why",
     "titleAr": "ما أحبّ فعله ولماذا",
     "vocab": [
      {
       "en": "interesting",
       "ar": "مشوّق / ممتع",
       "em": "🧐",
       "ex": "Palestine has many interesting places to visit for children.",
       "exAr": "في فلسطين أماكن مشوّقة كثيرة يزورها الأطفال."
      },
      {
       "en": "exciting",
       "ar": "مثير",
       "em": "🤩",
       "ex": "It's the most exciting animal.",
       "exAr": "إنه أكثر الحيوانات إثارة."
      },
      {
       "en": "ask",
       "ar": "يسأل",
       "em": "🙋",
       "ex": "We can ask questions and have answers.",
       "exAr": "يمكننا أن نطرح الأسئلة ونحصل على أجوبة."
      },
      {
       "en": "answer",
       "ar": "يُجيب / جواب",
       "em": "💬",
       "ex": "Ben, answer me please!",
       "exAr": "يا بن، أجبني من فضلك!"
      },
      {
       "en": "or",
       "ar": "أو",
       "em": "🔀",
       "ex": "Which do you want, the water or this?",
       "exAr": "أيّهما تريد، الماء أم هذا؟"
      },
      {
       "en": "healthy",
       "ar": "صحّي / مفيد للصحة",
       "em": "🥗",
       "ex": "We can do lots of walking and swimming. It's good and healthy.",
       "exAr": "يمكننا المشي والسباحة كثيراً. هذا جيّد ومفيد للصحة."
      },
      {
       "en": "idea",
       "ar": "فكرة",
       "em": "💡",
       "ex": "I have a great idea! Let's go to Gaza.",
       "exAr": "عندي فكرة رائعة! لنذهب إلى غزة."
      },
      {
       "en": "better",
       "ar": "أفضل",
       "em": "👍",
       "ex": "I've a better idea, let's watch the football on the TV!",
       "exAr": "عندي فكرة أفضل، لنشاهد مباراة كرة القدم على التلفاز!"
      },
      {
       "en": "best",
       "ar": "الأفضل",
       "em": "🏆",
       "ex": "That's the best idea, Mum!",
       "exAr": "هذه أفضل فكرة يا أمّي!"
      },
      {
       "en": "worse",
       "ar": "أسوأ",
       "em": "👎",
       "ex": "The weather is going to get worse this afternoon.",
       "exAr": "سيصبح الطقس أسوأ بعد الظهر."
      },
      {
       "en": "worst",
       "ar": "الأسوأ",
       "em": "🌧️",
       "ex": "It's the worst weather to play football.",
       "exAr": "إنه أسوأ طقس للعب كرة القدم."
      },
      {
       "en": "give",
       "ar": "يُعطي",
       "em": "🤲",
       "ex": "Ben, can you give me the water, please?",
       "exAr": "يا بن، هل تعطيني الماء من فضلك؟"
      }
     ],
     "reading": {
      "title": "What I like doing and why",
      "paras": [
       {
        "en": "You can see lots of animals at the zoo in Qalqilya. These animals come from Africa and India. Rania: My favourite animal is the tiger. It's more interesting than a lion. It's the most exciting animal.",
        "ar": "يمكنك أن ترى حيوانات كثيرة في حديقة الحيوان في قلقيلية. تأتي هذه الحيوانات من أفريقيا والهند. رانيا: حيواني المفضّل هو النمر. إنه أكثر إثارة للاهتمام من الأسد. وهو أكثر الحيوانات إثارة."
       },
       {
        "en": "Palestine has many interesting places to visit for children. You can go by car or bus. Amy's mum: I have a great idea! Let's go to Gaza. We can go by car. We can do lots of walking and swimming. It's good and healthy. That's the best idea, Mum!",
        "ar": "في فلسطين أماكن مشوّقة كثيرة يزورها الأطفال. يمكنك الذهاب بالسيّارة أو بالحافلة. والدة إيمي: عندي فكرة رائعة! لنذهب إلى غزة. يمكننا الذهاب بالسيّارة. ويمكننا المشي والسباحة كثيراً. هذا جيّد ومفيد للصحة. هذه أفضل فكرة يا أمّي!"
       },
       {
        "en": "Fatima: Let's go to the zoo and have a picnic! We can ask questions and have answers.",
        "ar": "فاطمة: لنذهب إلى حديقة الحيوان ونقيم نزهة (بيكنيك)! يمكننا أن نطرح الأسئلة ونحصل على أجوبة."
       },
       {
        "en": "Omar and Bilal: Oh no! Look, the weather is going to get worse this afternoon. It's the worst weather to play football. Omar: I've a better idea, let's watch the football on the TV! You can see the weather in the newspaper or on the internet.",
        "ar": "عمر وبلال: يا للأسف! انظروا، سيصبح الطقس أسوأ بعد الظهر. إنه أسوأ طقس للعب كرة القدم. عمر: عندي فكرة أفضل، لنشاهد مباراة كرة القدم على التلفاز! يمكنك أن ترى حالة الطقس في الجريدة أو على الإنترنت."
       },
       {
        "en": "Ben likes to help his dad clean the dirty car. Dad: Ben, can you give me the water, please? Ben, answer me please! Ben: Oh, sorry, Dad. Which do you want, the water or this? Oh, here's the water.",
        "ar": "يحبّ بن أن يساعد أباه في تنظيف السيّارة المتّسخة. الأب: يا بن، هل تعطيني الماء من فضلك؟ يا بن، أجبني من فضلك! بن: آسف يا أبي. أيّهما تريد، الماء أم هذا؟ آه، تفضّل الماء."
       }
      ],
      "questions": [
       {
        "q": "Which animal is Rania's favourite?",
        "o": [
         "The tiger",
         "The lion",
         "The monkey"
        ],
        "a": 0
       },
       {
        "q": "Where do the animals at the zoo in Qalqilya come from?",
        "o": [
         "Africa and India",
         "England and Scotland",
         "Gaza and Jericho"
        ],
        "a": 0
       },
       {
        "q": "How can they go to Gaza, according to Amy's mum?",
        "o": [
         "By car",
         "By boat",
         "By plane"
        ],
        "a": 0
       },
       {
        "q": "What is the weather going to be like this afternoon?",
        "o": [
         "Better",
         "Worse",
         "Sunny"
        ],
        "a": 1
       },
       {
        "q": "What is Omar's better idea?",
        "o": [
         "To play volleyball",
         "To go to the zoo",
         "To watch the football on TV"
        ],
        "a": 2
       },
       {
        "tf": true,
        "q": "Fatima wants to go to the zoo and have a picnic."
       },
       {
        "tf": false,
        "q": "Ben answers his dad at once.",
        "why": "Ben can't answer his dad because he is listening to music."
       }
      ]
     },
     "rules": [
      {
       "title": "Comparing: -er / -est and more / most",
       "titleAr": "المقارنة: -er / -est و more / most",
       "explain": "نقارن بين شيئين بـ<b>صيغة المقارنة</b> (than)، وبين أكثر من شيئين بـ<b>صيغة التفضيل</b> (the). الصفة <b>القصيرة</b> (fast, wide, thin, heavy) نضيف لها <b>-er</b> ثمّ <b>than</b>، وللتفضيل <b>the + -est</b>. أمّا الصفة <b>الطويلة</b> (exciting, interesting, expensive) فنضع قبلها <b>more</b> ثمّ <b>than</b>، وللتفضيل <b>the most</b>. انتبه للإملاء: wide ← wider، وthin ← thinner، وheavy ← heavier.",
       "form": "short: adj + er / the adj + est  ·  long: more adj / the most adj",
       "examples": [
        {
         "en": "Basketball is **faster** than tennis.",
         "ar": "كرة السلة أسرع من التنس."
        },
        {
         "en": "It's **more interesting** than a lion.",
         "ar": "إنه أكثر إثارة للاهتمام من الأسد."
        },
        {
         "en": "It's the **most exciting** animal.",
         "ar": "إنه أكثر الحيوانات إثارة."
        },
        {
         "en": "Playing sports is **more exciting** than watching sports on TV.",
         "ar": "ممارسة الرياضة أكثر إثارة من مشاهدتها على التلفاز."
        }
       ],
       "questions": [
        {
         "q": "This road is ___ than that road.",
         "o": [
          "wider",
          "widest",
          "more wide"
         ],
         "a": 0
        },
        {
         "q": "Rania is the ___ girl in our class.",
         "o": [
          "taller",
          "most tall",
          "tallest"
         ],
         "a": 2
        },
        {
         "q": "Cartoons are ___ than news programmes.",
         "o": [
          "more interesting",
          "interestinger",
          "most interesting"
         ],
         "a": 0
        },
        {
         "q": "Sports are the ___ programmes on TV.",
         "o": [
          "more exciting",
          "most exciting",
          "excitinger"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "A pencil is ___ than a book. (thin)",
         "a": [
          "thinner"
         ]
        },
        {
         "type": "type",
         "q": "Gold is ___ than silver. (expensive)",
         "a": [
          "more expensive"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "A",
          "bus",
          "is",
          "faster",
          "than",
          "a",
          "bike."
         ]
        }
       ]
      },
      {
       "title": "Irregular: good / bad",
       "titleAr": "صفتان شاذّتان: good و bad",
       "explain": "الصفتان <b>good</b> و<b>bad</b> لا تتبعان القاعدة، فلا نقول gooder ولا more good ولا badder. نقول: <b>good ← better ← best</b>، و<b>bad ← worse ← worst</b>. نستعمل better / worse مع <b>than</b> أو مع get، ونستعمل the best / the worst للتفضيل.",
       "form": "good → better → best  ·  bad → worse → worst",
       "examples": [
        {
         "en": "I am getting **better** at English.",
         "ar": "أنا أتحسّن في اللغة الإنجليزية."
        },
        {
         "en": "Coming first is **the best**.",
         "ar": "المركز الأول هو الأفضل."
        },
        {
         "en": "The weather is going to get **worse**.",
         "ar": "سيصبح الطقس أسوأ."
        },
        {
         "en": "It's **the worst** weather to play football.",
         "ar": "إنه أسوأ طقس للعب كرة القدم."
        }
       ],
       "questions": [
        {
         "q": "My English is ___ than last year.",
         "o": [
          "better",
          "gooder",
          "best"
         ],
         "a": 0
        },
        {
         "q": "A: Is the soup good? B: Yes, but the cake is ___.",
         "o": [
          "goodest",
          "more good",
          "better"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "Grade A is the ___. (good)",
         "a": [
          "best"
         ]
        },
        {
         "type": "type",
         "q": "I am ill today. I feel ___ than yesterday. (bad)",
         "a": [
          "worse"
         ]
        },
        {
         "tf": false,
         "q": "The comparative of bad is «badder».",
         "why": "الصحيح: worse."
        }
       ]
      },
      {
       "title": "Questions with Which … or …?",
       "titleAr": "الأسئلة بـ Which … or …؟",
       "explain": "نستعمل <b>Which</b> لنطلب من المخاطَب أن <b>يختار بين شيئين</b>، ونضع بينهما <b>or</b> (أو). نبدأ الجملة بحرف كبير وننهيها بعلامة الاستفهام، ثمّ نجيب باختيار أحدهما.",
       "form": "Which + is + comparative + , + A + or + B ?",
       "examples": [
        {
         "en": "**Which** is more interesting, watching cartoons **or** sports?",
         "ar": "أيّهما أكثر إثارة للاهتمام: مشاهدة الرسوم المتحرّكة أم الرياضة؟"
        },
        {
         "en": "**Which** is faster, swimming **or** running?",
         "ar": "أيّهما أسرع: السباحة أم الجري؟"
        },
        {
         "en": "**Which** shoes would you like? The brown **or** the black?",
         "ar": "أيّ حذاء تريد؟ البنّي أم الأسود؟"
        }
       ],
       "questions": [
        {
         "q": "___ is faster, a car or a bike?",
         "o": [
          "Which",
          "What",
          "Who"
         ],
         "a": 0
        },
        {
         "q": "Which is worse, snowy ___ windy weather?",
         "o": [
          "but",
          "or",
          "and"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Which is more exciting, watching TV ___ films?",
         "a": [
          "or"
         ]
        },
        {
         "q": "Which would you like, the red ___ the blue?",
         "o": [
          "or",
          "also",
          "and"
         ],
         "a": 0
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن سؤالاً صحيحاً",
         "words": [
          "Which",
          "is",
          "more",
          "expensive,",
          "fish",
          "or",
          "apples?"
         ]
        }
       ]
      }
     ],
     "mastery": [
      {
       "q": "\"healthy\" means:",
       "o": [
        "صحّي / مفيد للصحة",
        "خطير",
        "قديم"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "q": "\"give\" means:",
       "o": [
        "يسأل",
        "يُعطي",
        "يُجيب"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "q": "\"idea\" means:",
       "o": [
        "جريدة",
        "طقس",
        "فكرة"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "q": "كيف تقول «الأسوأ» بالإنجليزية؟",
       "o": [
        "best",
        "worst",
        "worse"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Rania thinks the tiger is the most exciting animal.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Ben's dad asks him to give him a book.",
       "why": "He asks Ben to give him the water.",
       "lv": "easy"
      },
      {
       "type": "match",
       "q": "صِل كلّ كلمة بمعناها",
       "pairs": [
        [
         "ask",
         "يسأل"
        ],
        [
         "answer",
         "يُجيب"
        ],
        [
         "worse",
         "أسوأ"
        ],
        [
         "best",
         "الأفضل"
        ]
       ],
       "lv": "medium"
      },
      {
       "q": "Table tennis is fast, but a car is ___ than table tennis.",
       "o": [
        "faster",
        "fast",
        "fastest"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "q": "Which is better, tea ___ juice?",
       "o": [
        "or",
        "but",
        "so"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "q": "Where does Amy's mum want to go?",
       "o": [
        "To Gaza",
        "To Qalqilya",
        "To London"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Good, better, ___.",
       "a": [
        "best"
       ],
       "lv": "medium"
      },
      {
       "q": "Choose the correct sentence (Unit 7: What I like doing and why).",
       "o": [
        "Watching films is the most interesting.",
        "Watching films is the interestingest.",
        "Watching films is more interesting the."
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Eating lots of ice-cream is ___ than eating lots of cake. (bad)",
       "a": [
        "worse"
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "I study every day, so my marks are ___ than before. (good)",
       "a": [
        "better"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Swimming",
        "is",
        "more",
        "exciting",
        "than",
        "walking."
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "I",
        "am",
        "getting",
        "better",
        "at",
        "English."
       ],
       "lv": "hard"
      },
      {
       "q": "Why does Omar say \"I've a better idea\"?",
       "o": [
        "The weather is going to get worse, so they can't play football.",
        "He wants to ask questions.",
        "He is tired of the zoo."
       ],
       "a": 0,
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "8": {
   "title": "عطلة بن وإيمي",
   "titleEn": "Ben and Amy's holiday",
   "lessons": [
    {
     "id": "8-1",
     "title": "Ben and Amy's holiday",
     "titleAr": "عطلة بن وإيمي",
     "vocab": [
      {
       "en": "wedding",
       "ar": "حفل زفاف",
       "em": "💒",
       "ex": "Amy went to her aunt's wedding in the summer.",
       "exAr": "ذهبت إيمي إلى حفل زفاف عمّتها في الصيف."
      },
      {
       "en": "marry",
       "ar": "يتزوّج",
       "em": "💍",
       "ex": "Her aunt got married.",
       "exAr": "تزوّجت عمّتها."
      },
      {
       "en": "look like",
       "ar": "يُشبه / يبدو مثل",
       "em": "👀",
       "ex": "My aunt Sarah looked like a princess!",
       "exAr": "كانت عمّتي سارة تبدو مثل أميرة!"
      },
      {
       "en": "princess",
       "ar": "أميرة",
       "em": "👸",
       "ex": "What a beautiful princess!",
       "exAr": "ما أجمل هذه الأميرة!"
      },
      {
       "en": "palace",
       "ar": "قصر",
       "em": "🏰",
       "ex": "The princess lived in a palace.",
       "exAr": "عاشت الأميرة في قصر."
      },
      {
       "en": "also",
       "ar": "أيضاً",
       "em": "➕",
       "ex": "Ben also went to the wedding.",
       "exAr": "ذهب بن أيضاً إلى حفل الزفاف."
      },
      {
       "en": "about",
       "ar": "عن / حول",
       "em": "📖",
       "ex": "It's about a princess who doesn't feel well.",
       "exAr": "إنها عن أميرة لا تشعر أنها بخير."
      },
      {
       "en": "hour",
       "ar": "ساعة",
       "em": "⏰",
       "ex": "It took six hours.",
       "exAr": "استغرقت الرحلة ست ساعات."
      },
      {
       "en": "all",
       "ar": "كلّ / جميع",
       "em": "👨‍👩‍👧‍👦",
       "ex": "And here is all the family in Scotland.",
       "exAr": "وهنا العائلة كلّها في اسكتلندا."
      },
      {
       "en": "again",
       "ar": "مرّة أخرى",
       "em": "🔁",
       "ex": "I don't want to drive six hours again!",
       "exAr": "لا أريد أن أقود ست ساعات مرّة أخرى!"
      },
      {
       "en": "for",
       "ar": "لـ / من أجل",
       "em": "🎯",
       "ex": "The family went to Scotland for the wedding.",
       "exAr": "ذهبت العائلة إلى اسكتلندا من أجل حفل الزفاف."
      },
      {
       "en": "by",
       "ar": "بـ (وسيلة)",
       "em": "🚗",
       "ex": "They went by car.",
       "exAr": "ذهبوا بالسيّارة."
      },
      {
       "en": "dress",
       "ar": "فستان",
       "em": "👗",
       "ex": "She wore a yellow dress.",
       "exAr": "ارتدت فستاناً أصفر."
      }
     ],
     "reading": {
      "title": "Ben and Amy's holiday",
      "paras": [
       {
        "en": "Amy went to her aunt's wedding in the summer. She wore a yellow dress. Her aunt wore a long, white dress. She got married.",
        "ar": "ذهبت إيمي إلى حفل زفاف عمّتها في الصيف. ارتدت فستاناً أصفر، وارتدت عمّتها فستاناً أبيض طويلاً. لقد تزوّجت."
       },
       {
        "en": "Ben also went to the wedding. Ben had an exciting time on holiday. Ben went in his uncle's boat. He took lots of photos of mountains.",
        "ar": "ذهب بن أيضاً إلى حفل الزفاف. قضى بن وقتاً مثيراً في العطلة. ركب بن قارب عمّه والتقط صوراً كثيرة للجبال."
       },
       {
        "en": "The family went to Scotland for the wedding. They went by car. It took six hours.",
        "ar": "ذهبت العائلة إلى اسكتلندا من أجل حفل الزفاف. ذهبوا بالسيّارة، واستغرقت الرحلة ست ساعات."
       },
       {
        "en": "Rania: Oh, Amy, your aunt was very beautiful! And I like your yellow dress. Amy: Thanks, Rania. My aunt Sarah looked like a princess!",
        "ar": "رانيا: يا إيمي، كانت عمّتك جميلة جدّاً! ويعجبني فستانك الأصفر. إيمي: شكراً يا رانيا. كانت عمّتي سارة تبدو مثل أميرة!"
       },
       {
        "en": "Rania: You don't look very well in this photo, Ben. The boat is going fast. Ben: It was a race. My uncle came first! Look, this is Scotland! It has lots of mountains.",
        "ar": "رانيا: لا تبدو بخير في هذه الصورة يا بن. القارب يسير بسرعة. بن: كان سباقاً. وقد جاء عمّي الأول! انظري، هذه اسكتلندا! فيها جبال كثيرة."
       },
       {
        "en": "Amy showed Rania her storybook. Its name was 'The Princess and the Three Friends'. The princess lived in a palace. Rania: What a beautiful princess! What's the story about, Amy? Amy: It's about a princess who doesn't feel well. And she gets … oh no, I don't want to tell you, we can read the story this evening.",
        "ar": "أرَت إيمي رانيا كتاب قصّتها. اسمه «الأميرة والأصدقاء الثلاثة». عاشت الأميرة في قصر. رانيا: ما أجمل هذه الأميرة! عمّ تتحدّث القصّة يا إيمي؟ إيمي: إنها عن أميرة لا تشعر أنها بخير. وهي ... آه لا، لا أريد أن أخبرك، يمكننا أن نقرأ القصّة هذا المساء."
       }
      ],
      "questions": [
       {
        "q": "Where did the family go for the wedding?",
        "o": [
         "England",
         "Scotland",
         "Gaza"
        ],
        "a": 1
       },
       {
        "q": "What colour was Amy's dress?",
        "o": [
         "Yellow",
         "White",
         "Pink"
        ],
        "a": 0
       },
       {
        "q": "How did the family go to Scotland?",
        "o": [
         "By car",
         "By plane",
         "By bus"
        ],
        "a": 0
       },
       {
        "q": "How long did it take to get to Scotland?",
        "o": [
         "Two hours",
         "Four hours",
         "Six hours"
        ],
        "a": 2
       },
       {
        "q": "What did Ben take photos of?",
        "o": [
         "Mountains",
         "Palaces",
         "Princesses"
        ],
        "a": 0
       },
       {
        "tf": true,
        "q": "Amy's aunt wore a long, white dress."
       },
       {
        "tf": false,
        "q": "Ben's dad wanted to drive six hours again.",
        "why": "He did not want to drive for six hours again."
       }
      ]
     },
     "rules": [
      {
       "title": "Past simple: regular verbs (-ed)",
       "titleAr": "الماضي البسيط: الأفعال المنتظمة (-ed)",
       "explain": "نستعمل <b>الماضي البسيط</b> للحديث عمّا حدث وانتهى (yesterday, last summer). مع الأفعال <b>المنتظمة</b> نضيف <b>-ed</b> إلى الفعل: play ← played، watch ← watched، show ← showed. وإذا انتهى الفعل بحرف e نضيف <b>d</b> فقط: like ← liked. وفي النفي نستعمل <b>did not</b> (didn't) مع الفعل الأصلي بلا -ed.",
       "form": "Subject + V-ed   ·   Subject + did not + V",
       "examples": [
        {
         "en": "Amy **showed** Rania her storybook.",
         "ar": "أرَت إيمي رانيا كتاب قصّتها."
        },
        {
         "en": "Her aunt **looked** like a princess.",
         "ar": "كانت عمّتها تبدو مثل أميرة."
        },
        {
         "en": "I **liked** going for lots of walks.",
         "ar": "أحببتُ الذهاب في مشاوير مشي كثيرة."
        },
        {
         "en": "Ben's dad **did not want** to drive for six hours again.",
         "ar": "لم يرغب أبو بن في القيادة ست ساعات مرّة أخرى."
        }
       ],
       "questions": [
        {
         "q": "Yesterday, Omar ___ football.",
         "o": [
          "played",
          "plays",
          "playing"
         ],
         "a": 0
        },
        {
         "q": "They ___ cartoons on TV last night.",
         "o": [
          "watch",
          "watches",
          "watched"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "Last night, I ___ to music. (listen)",
         "a": [
          "listened"
         ]
        },
        {
         "type": "type",
         "q": "We ___ the teacher's question yesterday. (answer)",
         "a": [
          "answered"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "She",
          "painted",
          "a",
          "picture",
          "yesterday."
         ]
        }
       ]
      },
      {
       "title": "Past simple: irregular verbs",
       "titleAr": "الماضي البسيط: الأفعال الشاذّة",
       "explain": "بعض الأفعال لا تأخذ -ed، بل <b>تتغيّر</b> في الماضي ويجب حفظها: go ← <b>went</b>، wear ← <b>wore</b>، take ← <b>took</b>، get ← <b>got</b>، come ← <b>came</b>، do ← <b>did</b>، sleep ← <b>slept</b>.",
       "form": "Subject + irregular past (went, wore, took, got …)",
       "examples": [
        {
         "en": "Ben **went** in his uncle's boat.",
         "ar": "ركب بن قارب عمّه."
        },
        {
         "en": "Amy **wore** a yellow dress.",
         "ar": "ارتدت إيمي فستاناً أصفر."
        },
        {
         "en": "Ben **took** lots of photos of mountains.",
         "ar": "التقط بن صوراً كثيرة للجبال."
        },
        {
         "en": "Her aunt **got** married.",
         "ar": "تزوّجت عمّتها."
        }
       ],
       "questions": [
        {
         "q": "Last summer, we ___ to Scotland.",
         "o": [
          "went",
          "goed",
          "gone"
         ],
         "a": 0
        },
        {
         "q": "Yesterday I ___ my homework.",
         "o": [
          "did",
          "do",
          "done"
         ],
         "a": 0
        },
        {
         "q": "My uncle ___ first in the boat race.",
         "o": [
          "come",
          "came",
          "comed"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "My dad ___ photos at the wedding. (take)",
         "a": [
          "took"
         ]
        },
        {
         "type": "type",
         "q": "My little brother ___ early yesterday. (sleep)",
         "a": [
          "slept"
         ]
        }
       ]
      },
      {
       "title": "Questions about yesterday and now",
       "titleAr": "أسئلة عن الأمس وعن الآن",
       "explain": "نسأل عن الماضي بـ<b>What did … do yesterday?</b> ونجيب بـ<b>الماضي البسيط</b> (He brushed his teeth). ونسأل عن الآن بـ<b>What is / are … doing now?</b> ونجيب بـ<b>المضارع المستمر</b> (He is brushing his teeth). يجب أن <b>نجيب بالزمن نفسه</b> الذي في السؤال.",
       "form": "What did + S + do yesterday? → V-ed   ·   What is/are + S + doing now? → is/are + V-ing",
       "examples": [
        {
         "en": "What did they do yesterday? They **watched** TV.",
         "ar": "ماذا فعلوا أمس؟ شاهدوا التلفاز."
        },
        {
         "en": "What did he do yesterday? He **brushed** his teeth.",
         "ar": "ماذا فعل أمس؟ نظّف أسنانه."
        },
        {
         "en": "What is he doing now? He **is brushing** his teeth.",
         "ar": "ماذا يفعل الآن؟ إنه ينظّف أسنانه."
        }
       ],
       "questions": [
        {
         "q": "What did you do yesterday? — I ___ my room.",
         "o": [
          "cleaned",
          "clean",
          "am cleaning"
         ],
         "a": 0
        },
        {
         "q": "What are you doing now? — I ___ my room.",
         "o": [
          "am cleaning",
          "cleaned",
          "clean"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "What did he do yesterday? — He ___ his teeth. (brush)",
         "a": [
          "brushed"
         ]
        },
        {
         "type": "type",
         "q": "Look! She ___ questions now. (answer)",
         "a": [
          "is answering",
          "'s answering"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن سؤالاً صحيحاً",
         "words": [
          "What",
          "did",
          "they",
          "do",
          "yesterday?"
         ]
        }
       ]
      }
     ],
     "mastery": [
      {
       "q": "\"wedding\" means:",
       "o": [
        "رحلة",
        "حفل زفاف",
        "عيد ميلاد"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "q": "\"palace\" means:",
       "o": [
        "قصر",
        "قارب",
        "جبل"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "q": "كيف تقول «أميرة» بالإنجليزية؟",
       "o": [
        "palace",
        "wedding",
        "princess"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "q": "\"hour\" means:",
       "o": [
        "يوم",
        "ساعة",
        "أسبوع"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Amy wore a yellow dress to the wedding.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "The wedding was in England.",
       "why": "The family went to Scotland for the wedding.",
       "lv": "easy"
      },
      {
       "type": "match",
       "q": "صِل كلّ كلمة بمعناها",
       "pairs": [
        [
         "again",
         "مرّة أخرى"
        ],
        [
         "also",
         "أيضاً"
        ],
        [
         "marry",
         "يتزوّج"
        ],
        [
         "look like",
         "يُشبه"
        ]
       ],
       "lv": "medium"
      },
      {
       "q": "Ben ___ lots of photos of mountains.",
       "o": [
        "took",
        "take",
        "taked"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "q": "We went to Hebron ___ car.",
       "o": [
        "by",
        "for",
        "about"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "q": "It's a story ___ a princess.",
       "o": [
        "about",
        "also",
        "all"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "q": "Choose the correct answer: What did they do yesterday?",
       "o": [
        "They played football.",
        "They play football.",
        "They playing football."
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Last year, my uncle ___ married in Nablus. (get)",
       "a": [
        "got"
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Amy ___ Rania her storybook. (show)",
       "a": [
        "showed"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "We",
        "went",
        "to",
        "Scotland",
        "by",
        "car."
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "It",
        "took",
        "six",
        "hours",
        "to",
        "drive",
        "there."
       ],
       "lv": "hard"
      },
      {
       "q": "Why does Ben's dad not want to drive again?",
       "o": [
        "It took six hours.",
        "The car was old.",
        "He did not like Scotland."
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Rania ___ a pink T-shirt at the party. (wear)",
       "a": [
        "wore"
       ],
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "9": {
   "title": "حذاء الذئب",
   "titleEn": "The wolf's shoes",
   "lessons": [
    {
     "id": "9-1",
     "title": "The wolf's shoes",
     "titleAr": "حذاء الذئب",
     "vocab": [
      {
       "en": "wolf",
       "ar": "ذئب",
       "em": "🐺",
       "ex": "A wolf heard the goat.",
       "exAr": "سمع ذئبٌ الماعز."
      },
      {
       "en": "hear",
       "ar": "يسمع",
       "em": "👂",
       "ex": "I didn't hear you. Please say that again.",
       "exAr": "لم أسمعك. من فضلك أعد ما قلتَ."
      },
      {
       "en": "road",
       "ar": "طريق",
       "em": "🛣️",
       "ex": "The wolf put his left shoe on the road.",
       "exAr": "وضع الذئب فردة حذائه اليسرى على الطريق."
      },
      {
       "en": "hide",
       "ar": "يختبئ",
       "em": "🙈",
       "ex": "He hid behind a tree.",
       "exAr": "اختبأ خلف شجرة."
      },
      {
       "en": "both",
       "ar": "كلاهما / كلتاهما",
       "em": "👟",
       "ex": "Lucky for me! I want both shoes.",
       "exAr": "يا لحظّي! أريد الفردتين معاً."
      },
      {
       "en": "look for",
       "ar": "يبحث عن",
       "em": "🔍",
       "ex": "He went to look for the left shoe.",
       "exAr": "ذهب يبحث عن فردة الحذاء اليسرى."
      },
      {
       "en": "with",
       "ar": "مع",
       "em": "🤝",
       "ex": "Come with me!",
       "exAr": "تعالَ معي!"
      },
      {
       "en": "laugh",
       "ar": "يضحك",
       "em": "😂",
       "ex": "The wolf laughed.",
       "exAr": "ضحك الذئب."
      },
      {
       "en": "end",
       "ar": "نهاية",
       "em": "🏁",
       "ex": "In the end the greedy farmer got nothing!",
       "exAr": "وفي النهاية لم يحصل المزارع الطمّاع على شيء!"
      },
      {
       "en": "greedy",
       "ar": "طمّاع",
       "em": "🤑",
       "ex": "The greedy farmer got nothing.",
       "exAr": "المزارع الطمّاع لم يحصل على شيء."
      },
      {
       "en": "nothing",
       "ar": "لا شيء",
       "em": "🚫",
       "ex": "In the end I got nothing.",
       "exAr": "وفي النهاية لم أحصل على شيء."
      },
      {
       "en": "angry",
       "ar": "غاضب",
       "em": "😠",
       "ex": "The farmer was very angry.",
       "exAr": "كان المزارع غاضباً جدّاً."
      },
      {
       "en": "goat",
       "ar": "ماعز",
       "em": "🐐",
       "ex": "A farmer bought a big goat at the market.",
       "exAr": "اشترى مزارعٌ ماعزاً كبيراً من السوق."
      },
      {
       "en": "farmer",
       "ar": "مزارع",
       "em": "👨‍🌾",
       "ex": "The farmer saw the shoe.",
       "exAr": "رأى المزارع الحذاء."
      }
     ],
     "reading": {
      "title": "The wolf's shoes",
      "paras": [
       {
        "en": "Once upon a time, a farmer bought a big goat at the market. The farmer and the goat walked home. A wolf heard the goat. The clever wolf wanted the goat.",
        "ar": "في قديم الزمان اشترى مزارعٌ ماعزاً كبيراً من السوق. ومشى المزارع والماعز إلى البيت. سمع ذئبٌ الماعز. وأراد الذئب الذكي أن يأخذ الماعز."
       },
       {
        "en": "The wolf put his left shoe on the road. He hid behind a tree. The farmer saw the shoe. “That's a good shoe but I don't want one shoe,” he said. He wanted two shoes. The wolf took his left shoe. The wolf was faster than the farmer.",
        "ar": "وضع الذئب فردة حذائه اليسرى على الطريق واختبأ خلف شجرة. رأى المزارع الحذاء. قال: «هذا حذاء جيّد لكنّني لا أريد فردةً واحدة». كان يريد حذاءين. فأخذ الذئب فردته اليسرى. وكان الذئب أسرع من المزارع."
       },
       {
        "en": "Now the wolf put his right shoe on the road. He hid. The farmer saw the shoe. “That's the second shoe. Lucky for me! I want both shoes,” he said.",
        "ar": "ثمّ وضع الذئب فردة حذائه اليمنى على الطريق واختبأ. رأى المزارع الحذاء. قال: «هذه هي الفردة الثانية. يا لحظّي! أريد الفردتين معاً»."
       },
       {
        "en": "The farmer put the right shoe next to his goat. He went to look for the left shoe.",
        "ar": "وضع المزارع فردة الحذاء اليمنى بجانب ماعزه. وذهب يبحث عن فردة الحذاء اليسرى."
       },
       {
        "en": "The wolf laughed. He took his right shoe and he took the goat.",
        "ar": "ضحك الذئب. أخذ فردته اليمنى وأخذ الماعز."
       },
       {
        "en": "In the end the greedy farmer got nothing! The farmer was very angry.",
        "ar": "وفي النهاية لم يحصل المزارع الطمّاع على شيء! وكان المزارع غاضباً جدّاً."
       }
      ],
      "questions": [
       {
        "q": "What did the farmer buy at the market?",
        "o": [
         "A big goat",
         "A wolf",
         "Two shoes"
        ],
        "a": 0
       },
       {
        "q": "Where did the wolf hide?",
        "o": [
         "Behind a house",
         "Behind a tree",
         "Behind the goat"
        ],
        "a": 1
       },
       {
        "q": "Why did the farmer not take the first shoe?",
        "o": [
         "He was angry",
         "He did not see it",
         "He did not want just one shoe"
        ],
        "a": 2
       },
       {
        "q": "Where did the farmer put the right shoe?",
        "o": [
         "Next to his goat",
         "On the road",
         "Behind a tree"
        ],
        "a": 0
       },
       {
        "q": "How did the farmer feel at the end?",
        "o": [
         "Happy",
         "Very angry",
         "Clever"
        ],
        "a": 1
       },
       {
        "tf": true,
        "q": "The wolf was faster than the farmer."
       },
       {
        "tf": false,
        "q": "In the end the farmer got two shoes and the goat."
       }
      ]
     },
     "rules": [
      {
       "title": "Past simple: negative (didn't)",
       "titleAr": "الماضي البسيط: النفي (didn't)",
       "explain": "للنفي في الماضي نستعمل <b>did not</b> وتُختصر <b>didn't</b> قبل الفعل، ويرجع الفعل إلى <b>صورته الأصلية</b> (بلا -ed وبلا صيغة الماضي). نقول: I didn't <b>take</b> it، ولا نقول: I didn't took it.",
       "form": "Subject + didn't (did not) + V (base form)",
       "examples": [
        {
         "en": "I **didn't** take it.",
         "ar": "لم آخذه."
        },
        {
         "en": "I **didn't** hear you.",
         "ar": "لم أسمعك."
        },
        {
         "en": "The wolf **didn't** buy a goat.",
         "ar": "لم يشترِ الذئب ماعزاً."
        }
       ],
       "questions": [
        {
         "q": "The wolf ___ hide in the house.",
         "o": [
          "didn't",
          "doesn't",
          "not"
         ],
         "a": 0
        },
        {
         "q": "She didn't ___ the shoe.",
         "o": [
          "took",
          "take",
          "taking"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "I ___ see the wolf. (negative past)",
         "a": [
          "didn't",
          "did not"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "The",
          "farmer",
          "didn't",
          "laugh."
         ]
        },
        {
         "q": "Choose the correct sentence (Unit 9: The wolf's shoes).",
         "o": [
          "He didn't went home.",
          "He not go home.",
          "He didn't go home."
         ],
         "a": 2
        }
       ]
      },
      {
       "title": "Past simple: questions (Did …?)",
       "titleAr": "الماضي البسيط: الأسئلة (Did …?)",
       "explain": "نسأل عن الماضي بـ<b>Did</b> في أوّل الجملة، ثمّ الفاعل، ثمّ الفعل <b>بصورته الأصلية</b>. ونجيب باختصار: <b>Yes, I did.</b> أو <b>No, I didn't.</b> ومع أسئلة المعلومات نضع كلمة السؤال أوّلاً (Where / What) ثمّ did.",
       "form": "Did + subject + V (base form)?",
       "examples": [
        {
         "en": "**Did** the wolf take the goat?",
         "ar": "هل أخذ الذئب الماعز؟"
        },
        {
         "en": "**Did** you see your friend yesterday?",
         "ar": "هل رأيتَ صديقك أمس؟"
        },
        {
         "en": "Where **did** you go yesterday?",
         "ar": "إلى أين ذهبتَ أمس؟"
        },
        {
         "en": "What **did** the farmer buy?",
         "ar": "ماذا اشترى المزارع؟"
        }
       ],
       "questions": [
        {
         "q": "___ the wolf laugh yesterday?",
         "o": [
          "Does",
          "Was",
          "Did"
         ],
         "a": 2
        },
        {
         "q": "Did you hide? Yes, I ___.",
         "o": [
          "do",
          "did",
          "hid"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "What ___ you buy last week?",
         "a": [
          "did"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "What",
          "did",
          "the",
          "farmer",
          "buy?"
         ]
        },
        {
         "q": "Did he ___ the goat?",
         "o": [
          "took",
          "takes",
          "take"
         ],
         "a": 2
        }
       ]
      },
      {
       "title": "Was and were",
       "titleAr": "كان وكانوا (was / were)",
       "explain": "فعل الكينونة <b>am / is</b> يصير في الماضي <b>was</b>، و<b>are</b> يصير <b>were</b>. نستعمل <b>was</b> مع I وhe وshe وit والمفرد، و<b>were</b> مع you وwe وthey والجمع.",
       "form": "I / he / she / it + was ... ، you / we / they + were ...",
       "examples": [
        {
         "en": "The wolf **was** clever.",
         "ar": "كان الذئب ذكيّاً."
        },
        {
         "en": "The farmer **was** greedy.",
         "ar": "كان المزارع طمّاعاً."
        },
        {
         "en": "Both shoes **were** on the road.",
         "ar": "كانت الفردتان كلتاهما على الطريق."
        }
       ],
       "questions": [
        {
         "q": "The farmer ___ very angry.",
         "o": [
          "were",
          "was",
          "am"
         ],
         "a": 1
        },
        {
         "q": "They ___ at the market yesterday.",
         "o": [
          "was",
          "is",
          "were"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "We ___ happy yesterday.",
         "a": [
          "were"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "I",
          "was",
          "at",
          "home",
          "yesterday."
         ]
        },
        {
         "q": "Both shoes ___ on the road.",
         "o": [
          "was",
          "were",
          "is"
         ],
         "a": 1
        }
       ]
      }
     ],
     "mastery": [
      {
       "q": "ما معنى كلمة angry؟",
       "o": [
        "حزين",
        "غاضب",
        "جائع"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "q": "كيف نقول «يضحك» بالإنجليزية؟",
       "o": [
        "hear",
        "hide",
        "laugh"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "match",
       "q": "صِل كلّ كلمة بمعناها",
       "pairs": [
        [
         "road",
         "طريق"
        ],
        [
         "hide",
         "يختبئ"
        ],
        [
         "nothing",
         "لا شيء"
        ],
        [
         "both",
         "كلاهما"
        ]
       ],
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "The farmer bought a goat at the market.",
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "Come ___ me!",
       "a": [
        "with"
       ],
       "lv": "easy"
      },
      {
       "q": "The farmer ___ the goat at the market.",
       "o": [
        "buy",
        "buys",
        "bought"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "The",
        "wolf",
        "hid",
        "behind",
        "a",
        "tree."
       ],
       "lv": "medium"
      },
      {
       "q": "Why did the wolf put the shoes on the road?",
       "o": [
        "To take the goat",
        "To sell them",
        "To play"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "tf": false,
       "q": "The farmer laughed at the wolf in the end.",
       "why": "الذئب هو الذي ضحك، أمّا المزارع فغضب.",
       "lv": "medium"
      },
      {
       "q": "ما معنى «look for»؟",
       "o": [
        "ينظر إلى",
        "يبتعد عن",
        "يبحث عن"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "q": "The farmer was ___ because he lost his goat.",
       "o": [
        "angry",
        "happy",
        "clever"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Did the farmer take the left shoe? No, he ___.",
       "a": [
        "didn't",
        "did not"
       ],
       "lv": "hard"
      },
      {
       "q": "Which sentence is correct (Unit 9: The wolf's shoes)?",
       "o": [
        "The wolf didn't took the goat.",
        "The wolf didn't take the goat.",
        "The wolf not take the goat."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Did",
        "the",
        "farmer",
        "get",
        "the",
        "goat?"
       ],
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "We say: He didn't hid behind the tree.",
       "why": "بعد didn't نستعمل الفعل الأصلي: He didn't hide.",
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "In the ___, the greedy farmer got nothing.",
       "a": [
        "end"
       ],
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "10": {
   "title": "زيارة عمر ورانيا إلى قلقيلية",
   "titleEn": "Omar and Rania's visit to Qalqilya",
   "lessons": [
    {
     "id": "10-1",
     "title": "Omar and Rania's visit to Qalqilya",
     "titleAr": "زيارة عمر ورانيا إلى قلقيلية",
     "vocab": [
      {
       "en": "any",
       "ar": "أيّ / أيّة (في النفي والسؤال)",
       "em": "🤷",
       "ex": "Do we have any sweaters?",
       "exAr": "هل لدينا أيّ سترات؟"
      },
      {
       "en": "then",
       "ar": "ثمّ / بعد ذلك",
       "em": "➡️",
       "ex": "Then the family visited Wadi al Badan.",
       "exAr": "ثمّ زارت العائلة وادي البدان."
      },
      {
       "en": "some",
       "ar": "بعض",
       "em": "🍇",
       "ex": "Can I have some apples, please?",
       "exAr": "هل يمكنني الحصول على بعض التفّاح من فضلك؟"
      },
      {
       "en": "us",
       "ar": "نا / لنا / بنا (ضمير المفعول)",
       "em": "👨‍👩‍👧",
       "ex": "Look at the cars behind us!",
       "exAr": "انظر إلى السيارات خلفنا!"
      },
      {
       "en": "last",
       "ar": "الماضي / الأخير",
       "em": "📆",
       "ex": "Omar's family drove to Qalqilya last weekend.",
       "exAr": "سافرت عائلة عمر بالسيارة إلى قلقيلية في عطلة الأسبوع الماضية."
      },
      {
       "en": "those",
       "ar": "تلك / أولئك",
       "em": "👉",
       "ex": "Those rabbits aren't more beautiful, Rania!",
       "exAr": "تلك الأرانب ليست أجمل يا رانيا!"
      },
      {
       "en": "out",
       "ar": "خارج / إلى الخارج",
       "em": "🚪",
       "ex": "Get out of the water!",
       "exAr": "اخرجوا من الماء!"
      },
      {
       "en": "them",
       "ar": "هم / هنّ (ضمير المفعول)",
       "em": "👥",
       "ex": "Did you see them?",
       "exAr": "هل رأيتَها؟"
      },
      {
       "en": "move",
       "ar": "يتحرّك",
       "em": "🚗",
       "ex": "Their car couldn't move.",
       "exAr": "لم تستطع سيارتهم أن تتحرّك."
      },
      {
       "en": "fruit",
       "ar": "فاكهة",
       "em": "🍎",
       "ex": "Olives are fruit!",
       "exAr": "الزيتون فاكهة!"
      },
      {
       "en": "vegetable",
       "ar": "خضار / خضروات",
       "em": "🥕",
       "ex": "Rania and Omar liked the fruit and vegetables.",
       "exAr": "أحبّ عمر ورانيا الفاكهة والخضار."
      },
      {
       "en": "plant",
       "ar": "نبتة / نبات",
       "em": "🌱",
       "ex": "There were lots of plants on the farm.",
       "exAr": "كان هناك الكثير من النباتات في المزرعة."
      },
      {
       "en": "giraffe",
       "ar": "زرافة",
       "em": "🦒",
       "ex": "Omar's favourite animal was the giraffe.",
       "exAr": "كان حيوان عمر المفضّل هو الزرافة."
      },
      {
       "en": "rabbit",
       "ar": "أرنب",
       "em": "🐰",
       "ex": "Rania liked the rabbits.",
       "exAr": "أحبّت رانيا الأرانب."
      },
      {
       "en": "sweater",
       "ar": "سترة صوفية",
       "em": "🧥",
       "ex": "Do we have any sweaters?",
       "exAr": "هل معنا سترات صوفية؟"
      },
      {
       "en": "restaurant",
       "ar": "مطعم",
       "em": "🍽️",
       "ex": "The family went to a restaurant for dinner.",
       "exAr": "ذهبت العائلة إلى مطعم لتناول العشاء."
      }
     ],
     "reading": {
      "title": "Omar and Rania's visit to Qalqilya",
      "paras": [
       {
        "en": "Omar's family drove to Qalqilya last weekend. There were lots of cars on the road. Their car couldn't move. “Look at the cars behind us!” said Dad. “Don't be angry. Keep calm! We're going to have an exciting day at the zoo. Let's sing!” said Mum. Mum, Omar and Rania sang.",
        "ar": "سافرت عائلة عمر بالسيارة إلى قلقيلية في عطلة الأسبوع الماضية. كان هناك الكثير من السيارات على الطريق. ولم تستطع سيارتهم أن تتحرّك. قال الأب: «انظروا إلى السيارات خلفنا!» وقالت الأم: «لا تغضب. حافظ على هدوئك! سنقضي يوماً ممتعاً في حديقة الحيوان. هيّا نغنِّ!» فغنّت الأم وعمر ورانيا."
       },
       {
        "en": "The family visited the zoo. It was very beautiful. It had lots of animals. Omar's favourite animal was the giraffe. It could eat fruit from your hand. Rania liked the rabbits.",
        "ar": "زارت العائلة حديقة الحيوان. كانت جميلة جدّاً وفيها حيوانات كثيرة. وكان حيوان عمر المفضّل هو الزرافة. كانت تستطيع أن تأكل الفاكهة من يدك. أمّا رانيا فأحبّت الأرانب."
       },
       {
        "en": "Rania: These rabbits are more beautiful than the giraffe. Omar: Those rabbits aren't more beautiful, Rania! Look at this clever giraffe. It can put its head up high and down to my hand.",
        "ar": "رانيا: هذه الأرانب أجمل من الزرافة. عمر: تلك الأرانب ليست أجمل يا رانيا! انظري إلى هذه الزرافة الذكية. تستطيع أن ترفع رأسها عالياً وتنزله إلى يدي."
       },
       {
        "en": "Then the family visited Wadi al Badan. There were lots of small pools. Omar and Rania liked to play in the water. The water was very cold. “Brrrr, I'm getting cold. Do we have any sweaters?” “Oh, look at the children, they are blue with cold. Get out of the water! Please give them their sweaters,” said Mum.",
        "ar": "ثمّ زارت العائلة وادي البدان. كان فيه الكثير من البرك الصغيرة. أحبّ عمر ورانيا اللعب في الماء، وكان الماء بارداً جدّاً. «برررر، أشعر بالبرد. هل معنا سترات؟» فقالت الأم: «انظروا إلى الأولاد، لقد ازرقّوا من البرد. اخرجوا من الماء! من فضلك أعطِهم سترات الصوف.»"
       },
       {
        "en": "The family went to a restaurant for dinner. Rania and Omar liked the fruit and vegetables. The parents sat in the restaurant.",
        "ar": "ذهبت العائلة إلى مطعم لتناول العشاء. أحبّ عمر ورانيا الفاكهة والخضار. وجلس الأبوان في المطعم."
       },
       {
        "en": "“There were lots of plants on the farm. Did you see them?” “Of course! Look at these olives, are they fruit or vegetables?” “Olives are fruit!”",
        "ar": "«كان هناك الكثير من النباتات في المزرعة. هل رأيتَها؟» «بالطبع! انظر إلى حبّات الزيتون هذه، هل هي فاكهة أم خضار؟» «الزيتون فاكهة!»"
       }
      ],
      "questions": [
       {
        "q": "When did the family go to Qalqilya?",
        "o": [
         "Last weekend",
         "Yesterday",
         "Last summer"
        ],
        "a": 0
       },
       {
        "q": "What happened to the car on the road?",
        "o": [
         "It was very fast",
         "It couldn't move",
         "It was new"
        ],
        "a": 1
       },
       {
        "q": "What did Dad give the children at Wadi al Badan?",
        "o": [
         "Water",
         "Shoes",
         "Sweaters"
        ],
        "a": 2
       },
       {
        "q": "What did Rania like at the zoo?",
        "o": [
         "The rabbits",
         "The giraffe",
         "The cars"
        ],
        "a": 0
       },
       {
        "q": "What was the water like at Wadi al Badan?",
        "o": [
         "Hot",
         "Very cold",
         "Dirty"
        ],
        "a": 1
       },
       {
        "tf": true,
        "q": "Olives are fruit."
       },
       {
        "tf": false,
        "q": "The family went to a restaurant for lunch."
       }
      ]
     },
     "rules": [
      {
       "title": "Past simple: regular verbs (-ed)",
       "titleAr": "الماضي البسيط: الأفعال المنتظمة (-ed)",
       "explain": "نتحدّث عمّا حدث وانتهى بالماضي البسيط. في الأفعال <b>المنتظمة</b> نضيف <b>-ed</b> إلى الفعل، وإن انتهى بحرف e نضيف <b>d</b> فقط: visit ← visit<b>ed</b>، like ← like<b>d</b>. ولا ننسَ الحرف الكبير في أوّل الجملة والنقطة في آخرها.",
       "form": "Subject + V-ed",
       "examples": [
        {
         "en": "The family **visited** the zoo.",
         "ar": "زارت العائلة حديقة الحيوان."
        },
        {
         "en": "Rania **liked** the rabbits.",
         "ar": "أحبّت رانيا الأرانب."
        },
        {
         "en": "Omar and Rania **played** in the water.",
         "ar": "لعب عمر ورانيا في الماء."
        }
       ],
       "questions": [
        {
         "q": "The family ___ the zoo last weekend.",
         "o": [
          "visit",
          "visited",
          "visiting"
         ],
         "a": 1
        },
        {
         "q": "Rania ___ in the water last weekend.",
         "o": [
          "played",
          "plays",
          "play"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "Mum and Dad ___ (look) at the plants.",
         "a": [
          "looked"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "The",
          "children",
          "played",
          "in",
          "the",
          "water."
         ]
        },
        {
         "q": "The past of «like» is ___.",
         "o": [
          "likeed",
          "liked",
          "likes"
         ],
         "a": 1
        }
       ]
      },
      {
       "title": "Past simple: irregular verbs",
       "titleAr": "الماضي البسيط: الأفعال الشاذّة",
       "explain": "بعض الأفعال <b>لا</b> تأخذ -ed بل تتغيّر كلّها في الماضي، ويجب أن نحفظها: go ← <b>went</b>، see ← <b>saw</b>، sing ← <b>sang</b>، get ← <b>got</b>، give ← <b>gave</b>، drive ← <b>drove</b>، sit ← <b>sat</b>.",
       "form": "Subject + V2 (irregular past)",
       "examples": [
        {
         "en": "Omar's family **drove** to Qalqilya.",
         "ar": "سافرت عائلة عمر بالسيارة إلى قلقيلية."
        },
        {
         "en": "Mum, Omar and Rania **sang**.",
         "ar": "غنّت الأم وعمر ورانيا."
        },
        {
         "en": "The parents **sat** in the restaurant.",
         "ar": "جلس الأبوان في المطعم."
        },
        {
         "en": "The family **went** to a restaurant.",
         "ar": "ذهبت العائلة إلى مطعم."
        }
       ],
       "questions": [
        {
         "q": "We ___ lots of cars on the road yesterday.",
         "o": [
          "seen",
          "see",
          "saw"
         ],
         "a": 2
        },
        {
         "q": "Dad ___ the children their sweaters.",
         "o": [
          "gave",
          "gived",
          "give"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "The family ___ (go) to Qalqilya last weekend.",
         "a": [
          "went"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Mum",
          "and",
          "Omar",
          "sang",
          "some",
          "songs."
         ]
        },
        {
         "q": "Omar ___ out of the cold water.",
         "o": [
          "get",
          "got",
          "getted"
         ],
         "a": 1
        }
       ]
      },
      {
       "title": "some / any and these / those",
       "titleAr": "some وany، وthese وthose",
       "explain": "نستعمل <b>some</b> في الجملة المثبتة وفي الطلب اللطيف، ونستعمل <b>any</b> في النفي وفي الأسئلة. وللإشارة إلى أشياء جمع: <b>these</b> للقريب، و<b>those</b> للبعيد.",
       "form": "some (+) ، any (− / ?) ، these = قريب ، those = بعيد",
       "examples": [
        {
         "en": "Can I have **some** apples, please?",
         "ar": "هل يمكنني الحصول على بعض التفّاح من فضلك؟"
        },
        {
         "en": "Do we have **any** sweaters?",
         "ar": "هل لدينا أيّ سترات؟"
        },
        {
         "en": "I don't want **these** apples, I want **those**.",
         "ar": "لا أريد هذه التفّاحات، أريد تلك."
        },
        {
         "en": "**Those** rabbits aren't more beautiful.",
         "ar": "تلك الأرانب ليست أجمل."
        }
       ],
       "questions": [
        {
         "q": "I don't have ___ green apples.",
         "o": [
          "some",
          "any",
          "a"
         ],
         "a": 1
        },
        {
         "q": "Can I have ___ grapes, please?",
         "o": [
          "a",
          "one",
          "some"
         ],
         "a": 2
        },
        {
         "q": "I don't want these books. I want ___.",
         "o": [
          "those",
          "any",
          "a"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "Do we have ___ sweaters?",
         "a": [
          "any"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "I",
          "want",
          "those",
          "red",
          "apples."
         ]
        }
       ]
      }
     ],
     "mastery": [
      {
       "q": "ما معنى كلمة move؟",
       "o": [
        "يتحرّك",
        "ينام",
        "يسبح"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "q": "كيف نقول «فاكهة» بالإنجليزية؟",
       "o": [
        "vegetable",
        "fruit",
        "plant"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "type": "match",
       "q": "صِل كلّ كلمة بمعناها",
       "pairs": [
        [
         "giraffe",
         "زرافة"
        ],
        [
         "rabbit",
         "أرنب"
        ],
        [
         "sweater",
         "سترة صوفية"
        ],
        [
         "restaurant",
         "مطعم"
        ]
       ],
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "There were lots of small pools at Wadi al Badan.",
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "Get ___ of the water!",
       "a": [
        "out"
       ],
       "lv": "easy"
      },
      {
       "q": "We went to the cinema and ___ to a restaurant.",
       "o": [
        "any",
        "those",
        "then"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "The",
        "family",
        "visited",
        "Wadi",
        "al",
        "Badan."
       ],
       "lv": "medium"
      },
      {
       "q": "Why were the children blue with cold?",
       "o": [
        "The water was very cold",
        "They were angry",
        "They ate vegetables"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "tf": false,
       "q": "Rania said the giraffe was more beautiful than the rabbits.",
       "why": "رانيا قالت إنّ الأرانب أجمل من الزرافة.",
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "The family ___ (drive) to Qalqilya.",
       "a": [
        "drove"
       ],
       "lv": "medium"
      },
      {
       "q": "Which one is a vegetable?",
       "o": [
        "apple",
        "grape",
        "carrot"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "q": "Are there ___ vegetables?",
       "o": [
        "a",
        "any",
        "an"
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Did you see them? Yes, I ___.",
       "a": [
        "did"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Did",
        "you",
        "see",
        "those",
        "plants?"
       ],
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "The past of «sing» is «singed».",
       "why": "الفعل sing شاذّ وماضيه sang.",
       "lv": "hard"
      },
      {
       "q": "Which sentence is in the past?",
       "o": [
        "We visit the zoo every year.",
        "We are visiting the zoo now.",
        "We visited the zoo last year."
       ],
       "a": 2,
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "11": {
   "title": "مدوّنة بن",
   "titleEn": "Ben's blog",
   "lessons": [
    {
     "id": "11-1",
     "title": "Ben's blog",
     "titleAr": "مدوّنة بن",
     "vocab": [
      {
       "en": "tell",
       "ar": "يُخبر / يقول لـ (الماضي told)",
       "em": "🗣️",
       "ex": "Ben told Omar about his hobby.",
       "exAr": "أخبر بن عمر عن هوايته."
      },
      {
       "en": "blog",
       "ar": "مدوّنة على الإنترنت",
       "em": "💻",
       "ex": "The blog is on the internet.",
       "exAr": "المدوّنة موجودة على الإنترنت."
      },
      {
       "en": "him",
       "ar": "له / ه (للمذكّر)",
       "em": "👦",
       "ex": "My dad took him to the hospital.",
       "exAr": "أخذه أبي إلى المستشفى."
      },
      {
       "en": "break",
       "ar": "يكسر (الماضي broke)",
       "em": "🦴",
       "ex": "Last summer Ben broke his leg at the football game.",
       "exAr": "في الصيف الماضي كسر بن ساقه في مباراة كرة القدم."
      },
      {
       "en": "hospital",
       "ar": "مستشفى",
       "em": "🏥",
       "ex": "Ben's dad took him to the hospital.",
       "exAr": "أخذ والد بن ابنه إلى المستشفى."
      },
      {
       "en": "busy",
       "ar": "مزدحم / مشغول",
       "em": "🚦",
       "ex": "The hospital was very busy.",
       "exAr": "كان المستشفى مزدحماً جدّاً."
      },
      {
       "en": "nice",
       "ar": "لطيف / جميل",
       "em": "😊",
       "ex": "It was a nice place.",
       "exAr": "كان مكاناً لطيفاً."
      },
      {
       "en": "moon",
       "ar": "قمر",
       "em": "🌙",
       "ex": "Look at the moon on the water.",
       "exAr": "انظر إلى القمر على الماء."
      },
      {
       "en": "mirror",
       "ar": "مرآة",
       "em": "🪞",
       "ex": "The sea looked like a mirror that day!",
       "exAr": "بدا البحر مثل مرآة في ذلك اليوم!"
      },
      {
       "en": "too",
       "ar": "أيضاً",
       "em": "➕",
       "ex": "Amy and Rania looked at the blog, too.",
       "exAr": "نظرت إيمي ورانيا إلى المدوّنة أيضاً."
      },
      {
       "en": "place",
       "ar": "مكان",
       "em": "📍",
       "ex": "The restaurant was a nice place.",
       "exAr": "كان المطعم مكاناً لطيفاً."
      },
      {
       "en": "after",
       "ar": "بعد",
       "em": "⏭️",
       "ex": "We went to the park after the restaurant.",
       "exAr": "ذهبنا إلى الحديقة بعد المطعم."
      },
      {
       "en": "leg",
       "ar": "ساق / رِجل",
       "em": "🦵",
       "ex": "How's your leg?",
       "exAr": "كيف حال ساقك؟"
      }
     ],
     "reading": {
      "title": "Ben's blog",
      "paras": [
       {
        "en": "Ben tells Omar about his blog. The blog is on the internet. Ben writes his ideas every day and he puts photos in the blog. Omar reads about Ben in his blog. Last summer Ben broke his leg at the football game.",
        "ar": "يُخبر بن عمر عن مدوّنته. المدوّنة على الإنترنت. يكتب بن أفكاره كلّ يوم ويضع صوراً في المدوّنة. ويقرأ عمر عن بن في مدوّنته. في الصيف الماضي كسر بن ساقه في مباراة كرة القدم."
       },
       {
        "en": "Ben: This is me at the Manchester United football game last summer. It was a very exciting game. Manchester United won. I broke my leg at the football game. I couldn't move. My dad took me to the hospital. It was very busy.",
        "ar": "بن: هذا أنا في مباراة مانشستر يونايتد لكرة القدم في الصيف الماضي. كانت مباراة مثيرة جدّاً. وفاز مانشستر يونايتد. كسرتُ ساقي في المباراة. لم أستطع الحركة. أخذني أبي إلى المستشفى. وكان مزدحماً جدّاً."
       },
       {
        "en": "Omar asks: How's your leg? Ben: Better, thanks. Ben told Omar about his hobby. He enjoys taking photos. He took this photo of the sea and the moon.",
        "ar": "يسأل عمر: كيف حال ساقك؟ بن: أفضل، شكراً. وأخبر بن عمر عن هوايته. إنه يستمتع بالتقاط الصور. التقط هذه الصورة للبحر والقمر."
       },
       {
        "en": "Look at the moon on the water. The sea looked like a mirror that day! Amy and Rania looked at the blog, too. Wow! It's beautiful!",
        "ar": "انظروا إلى القمر على الماء. بدا البحر مثل مرآة في ذلك اليوم! ونظرت إيمي ورانيا إلى المدوّنة أيضاً. يا سلام! إنها جميلة!"
       },
       {
        "en": "Look at this photo. Our families were in a restaurant. It was a nice place. We ate rice and chicken. We went to the park after the restaurant. We had a great time.",
        "ar": "انظروا إلى هذه الصورة. كانت عائلتانا في مطعم. كان مكاناً لطيفاً. أكلنا الأرزّ والدجاج. وذهبنا إلى الحديقة بعد المطعم. قضينا وقتاً رائعاً."
       }
      ],
      "questions": [
       {
        "q": "What does Ben enjoy doing?",
        "o": [
         "Playing the piano",
         "Taking photos",
         "Cooking rice"
        ],
        "a": 1
       },
       {
        "q": "Where did Ben break his leg?",
        "o": [
         "At the football game",
         "At school",
         "In the park"
        ],
        "a": 0
       },
       {
        "q": "Who took Ben to the hospital?",
        "o": [
         "His mum",
         "His teacher",
         "His dad"
        ],
        "a": 2
       },
       {
        "q": "What did the sea look like in Ben's photo?",
        "o": [
         "A mirror",
         "A hospital",
         "A restaurant"
        ],
        "a": 0
       },
       {
        "q": "What did the families eat at the restaurant?",
        "o": [
         "Fish and bread",
         "Rice and chicken",
         "Pizza and chips"
        ],
        "a": 1
       },
       {
        "tf": true,
        "q": "The hospital was very busy."
       },
       {
        "tf": false,
        "q": "Ben puts his photos in a notebook.",
        "why": "He puts them in his blog on the internet."
       }
      ]
     },
     "rules": [
      {
       "title": "Past simple: regular and irregular verbs",
       "titleAr": "الماضي البسيط: أفعال منتظمة وشاذّة",
       "explain": "نستعمل <b>الماضي البسيط</b> للحديث عن أمرٍ <b>حدث وانتهى</b> (last summer, yesterday). الأفعال المنتظمة نضيف إليها <b>-ed</b> (look → looked). وبعض الأفعال <b>شاذّة</b> تتغيّر كلّياً ويجب حفظها: tell → <b>told</b>، break → <b>broke</b>، take → <b>took</b>، write → <b>wrote</b>، go → <b>went</b>، eat → <b>ate</b>، win → <b>won</b>، put → <b>put</b> (لا يتغيّر).",
       "form": "V + ed (regular)  ·  V2 (irregular)  ·  didn't + V1 (negative)",
       "examples": [
        {
         "en": "Omar **looked** at the photos on Ben's blog.",
         "ar": "فعل منتظم + ed"
        },
        {
         "en": "Ben **told** Omar about his leg.",
         "ar": "tell → told (شاذّ)"
        },
        {
         "en": "Last summer Ben **broke** his leg.",
         "ar": "break → broke (شاذّ)"
        },
        {
         "en": "We **went** to the park after the restaurant.",
         "ar": "go → went (شاذّ)"
        }
       ],
       "questions": [
        {
         "q": "Ben ___ his leg last summer.",
         "o": [
          "break",
          "broke",
          "breaks"
         ],
         "a": 1,
         "why": "last summer: ماضٍ، وbreak شاذّ"
        },
        {
         "q": "My dad ___ me to the hospital.",
         "o": [
          "take",
          "takes",
          "took"
         ],
         "a": 2,
         "why": "take → took"
        },
        {
         "q": "We ___ rice and chicken at the restaurant.",
         "o": [
          "ate",
          "eat",
          "eated"
         ],
         "a": 0,
         "why": "eat → ate"
        },
        {
         "type": "type",
         "q": "Manchester United ___ the game. (win)",
         "a": [
          "won"
         ],
         "why": "win → won"
        },
        {
         "type": "type",
         "q": "Omar ___ at the photos on Ben's blog. (look)",
         "a": [
          "looked"
         ],
         "why": "فعل منتظم: look + ed"
        },
        {
         "type": "order",
         "q": "رتّب الكلمات: «كتب عن ساقه في مدوّنته»",
         "words": [
          "He",
          "wrote",
          "about",
          "his",
          "leg",
          "on",
          "his",
          "blog."
         ]
        }
       ]
      },
      {
       "title": "Object pronouns: me, him, her, them",
       "titleAr": "ضمائر المفعول: me، him، her، them",
       "explain": "نستعمل <b>ضمير المفعول</b> بعد الفعل أو بعد حرف الجرّ بدل ذكر الاسم من جديد: I → <b>me</b>، he → <b>him</b>، she → <b>her</b>، we → <b>us</b>، they → <b>them</b>. فنقول: Ben's dad took <b>him</b> to the hospital (أي Ben). وللمؤنّث <b>her</b>، ولأكثر من واحد <b>them</b>.",
       "form": "verb / preposition + me · you · him · her · it · us · them",
       "examples": [
        {
         "en": "My dad took **me** to the hospital.",
         "ar": "me = أنا (المتكلّم)"
        },
        {
         "en": "Ben's dad took **him** to the hospital.",
         "ar": "him = Ben"
        },
        {
         "en": "Amy is a girl. Let's ask **her** to come too.",
         "ar": "her = Amy"
        },
        {
         "en": "Look at the photos. Look at **them**!",
         "ar": "them = الصور (جمع)"
        }
       ],
       "questions": [
        {
         "q": "Ben is my friend. I like ___.",
         "o": [
          "him",
          "he",
          "his"
         ],
         "a": 0,
         "why": "بعد الفعل نستعمل ضمير المفعول"
        },
        {
         "q": "Rania is happy. Let's help ___.",
         "o": [
          "she",
          "hers",
          "her"
         ],
         "a": 2,
         "why": "her = Rania"
        },
        {
         "q": "Omar and Rania are in the zoo. Look at ___.",
         "o": [
          "they",
          "them",
          "their"
         ],
         "a": 1,
         "why": "them = Omar and Rania"
        },
        {
         "type": "type",
         "q": "Ben broke his leg. His dad helped ___. (he)",
         "a": [
          "him"
         ],
         "why": "him = Ben"
        },
        {
         "type": "order",
         "q": "رتّب الكلمات: «لنلتقط صورة لهم»",
         "words": [
          "Let's",
          "take",
          "a",
          "photo",
          "of",
          "them."
         ]
        }
       ]
      }
     ],
     "mastery": [
      {
       "q": "\"hospital\" means:",
       "o": [
        "مستشفى",
        "مرآة",
        "مدوّنة"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "q": "\"moon\" means:",
       "o": [
        "مكان",
        "قمر",
        "بعد"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Ben writes his ideas on his blog every day.",
       "lv": "easy"
      },
      {
       "q": "\"mirror\" means:",
       "o": [
        "أيضاً",
        "مزدحم",
        "مرآة"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Ben broke his arm at the football game.",
       "why": "He broke his leg.",
       "lv": "easy"
      },
      {
       "q": "Ben took a photo of the sea and the ___.",
       "o": [
        "moon",
        "hospital",
        "restaurant"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "type": "match",
       "q": "صِل كلّ كلمة بمعناها",
       "pairs": [
        [
         "tell",
         "يُخبر"
        ],
        [
         "blog",
         "مدوّنة"
        ],
        [
         "busy",
         "مزدحم"
        ],
        [
         "place",
         "مكان"
        ]
       ],
       "lv": "medium"
      },
      {
       "q": "We went to the park ___ the restaurant.",
       "o": [
        "too",
        "after",
        "him"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "q": "The past form of \"break\" is:",
       "o": [
        "breaked",
        "broken",
        "broke"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "q": "Ben ___ Omar about his blog yesterday.",
       "o": [
        "told",
        "tell",
        "telled"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Amy and Rania looked at the blog, ___. (أيضاً)",
       "a": [
        "too"
       ],
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Ben ___ up photos on his blog last night. (put)",
       "a": [
        "put"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Ben's",
        "dad",
        "took",
        "him",
        "to",
        "the",
        "hospital."
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Our",
        "families",
        "were",
        "in",
        "a",
        "nice",
        "restaurant."
       ],
       "lv": "hard"
      },
      {
       "q": "Which sentence tells about yesterday?",
       "o": [
        "Omar looks at the photos.",
        "Omar looked at the photos.",
        "Omar will look at the photos."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "q": "Why did Ben's dad take him to the hospital?",
       "o": [
        "Because Ben was hungry.",
        "Because Ben took a photo.",
        "Because Ben broke his leg."
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "q": "Amy wants to come, too. Let's ask ___.",
       "o": [
        "him",
        "her",
        "them"
       ],
       "a": 1,
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "12": {
   "title": "جولة أفضل ما في فلسطين",
   "titleEn": "The 'Best of Palestine' tour",
   "lessons": [
    {
     "id": "12-1",
     "title": "The 'Best of Palestine' tour",
     "titleAr": "جولة أفضل ما في فلسطين",
     "vocab": [
      {
       "en": "next",
       "ar": "القادم / التالي",
       "em": "📆",
       "ex": "We're going next October.",
       "exAr": "سنذهب في تشرين الأول القادم."
      },
      {
       "en": "tour",
       "ar": "جولة",
       "em": "🗺️",
       "ex": "They are going on a tour of Palestine.",
       "exAr": "سيذهبون في جولة في فلسطين."
      },
      {
       "en": "arrive",
       "ar": "يصل",
       "em": "🛬",
       "ex": "Arrive in Jerusalem.",
       "exAr": "الوصول إلى القدس."
      },
      {
       "en": "meet",
       "ar": "يلتقي / يقابل",
       "em": "🤝",
       "ex": "Meet the Smith family.",
       "exAr": "لقاء عائلة سميث."
      },
      {
       "en": "travel",
       "ar": "يسافر / ينتقل",
       "em": "🚌",
       "ex": "Travel to Bethlehem.",
       "exAr": "الانتقال إلى بيت لحم."
      },
      {
       "en": "ruin",
       "ar": "أطلال / آثار قديمة",
       "em": "🏚️",
       "ex": "Go to Sabastiya to see the old ruins.",
       "exAr": "الذهاب إلى سبسطية لرؤية الآثار القديمة."
      },
      {
       "en": "before",
       "ar": "قبل",
       "em": "⏮️",
       "ex": "We're going to visit Jerusalem before Ramallah.",
       "exAr": "سنزور القدس قبل رام الله."
      },
      {
       "en": "float",
       "ar": "يطفو",
       "em": "🛟",
       "ex": "Float in the water at the Dead Sea.",
       "exAr": "الطفو على الماء في البحر الميّت."
      },
      {
       "en": "leave",
       "ar": "يغادر / يرحل",
       "em": "🚪",
       "ex": "Leave in the evening.",
       "exAr": "المغادرة في المساء."
      },
      {
       "en": "near",
       "ar": "قريب من",
       "em": "📌",
       "ex": "Sabastiya is near Nablus.",
       "exAr": "سبسطية قريبة من نابلس."
      },
      {
       "en": "tomorrow",
       "ar": "غداً",
       "em": "🌅",
       "ex": "I'm going to tell Omar tomorrow.",
       "exAr": "سأخبر عمر غداً."
      },
      {
       "en": "our",
       "ar": "لنا / ـنا (ملكيّة)",
       "em": "👨‍👩‍👧‍👦",
       "ex": "I'm going to tell Omar about our holiday.",
       "exAr": "سأخبر عمر عن عطلتنا."
      },
      {
       "en": "picnic",
       "ar": "نزهة / غداء في الهواء الطلق",
       "em": "🧺",
       "ex": "Eat a picnic lunch.",
       "exAr": "تناول غداء في نزهة."
      },
      {
       "en": "olive",
       "ar": "زيتون",
       "em": "🫒",
       "ex": "See the olive farms in Jenin.",
       "exAr": "رؤية مزارع الزيتون في جنين."
      }
     ],
     "reading": {
      "title": "The 'Best of Palestine' tour",
      "paras": [
       {
        "en": "Ben's family are going to have a holiday. They are going on a tour of Palestine. They look at a map of Palestine. 'When are we going to have a holiday?' 'We're going next October. The weather is cooler. I can't wait!'",
        "ar": "ستقضي عائلة بن عطلة. سيذهبون في جولة في فلسطين. ينظرون إلى خريطة فلسطين. «متى سنقضي العطلة؟» «سنذهب في تشرين الأول القادم. يكون الطقس أبرد. لا أطيق الانتظار!»"
       },
       {
        "en": "Tuesday: Arrive in Jerusalem. Omar is going to meet us for a tour. Visit the old market. Wednesday morning: Travel to Ramallah. Drive in the mountains and valleys to Ein Kenya. Afternoon: Arrive at Ein Kenya. Eat a picnic lunch. Walk and see the animals and birds.",
        "ar": "الثلاثاء: الوصول إلى القدس. سيلتقي بنا عمر لنقوم بجولة. زيارة السوق القديم. صباح الأربعاء: السفر إلى رام الله. القيادة في الجبال والوديان إلى عين كينيا. بعد الظهر: الوصول إلى عين كينيا. تناول غداء نزهة. المشي ومشاهدة الحيوانات والطيور."
       },
       {
        "en": "Thursday morning: Drive to Nablus. Visit the market. Go to Sabastiya to see the old ruins. Afternoon: Drive to Jenin. See the olive farms. Pick olives. Friday morning: Travel to Jericho. Before lunch visit the old ruins and Hisham Palace. Afternoon: Go to the Dead Sea. Float in the water at the Dead Sea.",
        "ar": "صباح الخميس: القيادة إلى نابلس. زيارة السوق. الذهاب إلى سبسطية لرؤية الآثار القديمة. بعد الظهر: القيادة إلى جنين. رؤية مزارع الزيتون. قطف الزيتون. صباح الجمعة: السفر إلى أريحا. زيارة الآثار القديمة وقصر هشام قبل الغداء. بعد الظهر: الذهاب إلى البحر الميّت. الطفو على ماء البحر الميّت."
       },
       {
        "en": "Saturday morning: Travel to Bethlehem. Afternoon: Visit Bethlehem. See the famous Church of the Nativity. Sunday morning: Travel to Hebron. Meet the Smith family. Visit the Ibrahimi mosque. Afternoon: Travel to Gaza. Swim in the sea. Leave in the evening.",
        "ar": "صباح السبت: السفر إلى بيت لحم. بعد الظهر: زيارة بيت لحم ورؤية كنيسة المهد المشهورة. صباح الأحد: السفر إلى الخليل. لقاء عائلة سميث. زيارة المسجد الإبراهيمي. بعد الظهر: السفر إلى غزة. السباحة في البحر. المغادرة في المساء."
       },
       {
        "en": "Oh wow, we're going to visit Ein Kenya. I'm going to tell Omar tomorrow. I'm so excited! This is what we are going to do on holiday. We're going to visit Jerusalem before Ramallah.",
        "ar": "يا سلام، سنزور عين كينيا. سأخبر عمر غداً. أنا متحمّس جدّاً! هذا ما سنفعله في العطلة. سنزور القدس قبل رام الله."
       }
      ],
      "questions": [
       {
        "q": "What are Ben's family going to do next October?",
        "o": [
         "Stay at home",
         "Go on a tour of Palestine",
         "Go to Jordan"
        ],
        "a": 1
       },
       {
        "q": "Where do they arrive on Tuesday?",
        "o": [
         "Jerusalem",
         "Gaza",
         "Jericho"
        ],
        "a": 0
       },
       {
        "q": "What are they going to pick in Jenin?",
        "o": [
         "Apples",
         "Oranges",
         "Olives"
        ],
        "a": 2
       },
       {
        "q": "Where are they going to float in the water?",
        "o": [
         "In the Dead Sea",
         "In a pool",
         "In the river"
        ],
        "a": 0
       },
       {
        "q": "Who are they going to meet in Hebron?",
        "o": [
         "Omar",
         "The Smith family",
         "Amy"
        ],
        "a": 1
       },
       {
        "tf": true,
        "q": "They are going to visit Jerusalem before Ramallah."
       },
       {
        "tf": false,
        "q": "They are going to leave Gaza in the morning.",
        "why": "They leave Gaza in the evening."
       }
      ]
     },
     "rules": [
      {
       "title": "be + going to: future plans",
       "titleAr": "be + going to: الخطط المستقبلية",
       "explain": "نستعمل <b>am / is / are + going to + الفعل</b> للحديث عمّا <b>سنفعله في المستقبل</b> (خطّة نويناها): tomorrow, next October. بعد to يأتي الفعل بصيغته الأولى بلا تغيير: We're going to <b>visit</b> Ein Kenya. وللسؤال نقدّم am / is / are: <b>Are</b> you going to visit Ein Kenya?",
       "form": "am / is / are + going to + V1",
       "examples": [
        {
         "en": "We're **going to visit** Ein Kenya.",
         "ar": "سنزور عين كينيا."
        },
        {
         "en": "I'm **going to tell** Omar tomorrow.",
         "ar": "سأخبر عمر غداً."
        },
        {
         "en": "Ben's family are **going to take** a holiday next October.",
         "ar": "ستقضي عائلة بن عطلة في تشرين الأول القادم."
        },
        {
         "en": "Omar is **going to take** us on a tour in Jerusalem.",
         "ar": "سيأخذنا عمر في جولة في القدس."
        }
       ],
       "questions": [
        {
         "q": "Ben and Amy ___ going to take a holiday.",
         "o": [
          "is",
          "am",
          "are"
         ],
         "a": 2,
         "why": "Ben and Amy = they → are"
        },
        {
         "q": "Omar ___ going to meet us in Jerusalem.",
         "o": [
          "are",
          "is",
          "am"
         ],
         "a": 1,
         "why": "Omar = he → is"
        },
        {
         "q": "Rania ___ meet Amy tomorrow.",
         "o": [
          "is going to",
          "meets",
          "met"
         ],
         "a": 0,
         "why": "خطّة غداً: is going to + V1"
        },
        {
         "type": "type",
         "q": "Ben's father is ___ to drive around Palestine.",
         "a": [
          "going"
         ],
         "why": "is going to + V1"
        },
        {
         "type": "type",
         "q": "What ___ you going to do tomorrow?",
         "a": [
          "are"
         ],
         "why": "you → are"
        },
        {
         "type": "order",
         "q": "رتّب الكلمات: «سنزور القدس قبل رام الله»",
         "words": [
          "We're",
          "going",
          "to",
          "visit",
          "Jerusalem",
          "before",
          "Ramallah."
         ]
        }
       ]
      },
      {
       "title": "Time words: next, tomorrow, before, after",
       "titleAr": "كلمات الزمن: next وtomorrow وbefore وafter",
       "explain": "للمستقبل نستعمل <b>tomorrow</b> (غداً) و<b>next</b> + الوقت (next October، next month). وعكس <b>next</b> هو <b>last</b> للماضي (last summer). ولترتيب الأحداث نستعمل <b>before</b> (قبل) و<b>after</b> (بعد): We're going to visit Bethlehem <b>before</b> Hebron، و<b>After</b> Hebron they are going to arrive in Gaza.",
       "form": "tomorrow · next + time · before / after + place or time",
       "examples": [
        {
         "en": "We're going **next** October.",
         "ar": "next = القادم (مستقبل)"
        },
        {
         "en": "I'm going to tell Omar **tomorrow**.",
         "ar": "tomorrow = غداً"
        },
        {
         "en": "**Before** lunch visit the old ruins.",
         "ar": "before = قبل الغداء"
        },
        {
         "en": "**After** Hebron they are going to arrive in Gaza.",
         "ar": "after = بعد الخليل"
        }
       ],
       "questions": [
        {
         "q": "Ben's family are going to take a holiday ___ October.",
         "o": [
          "last",
          "next",
          "yesterday"
         ],
         "a": 1,
         "why": "خطّة مستقبلية: next"
        },
        {
         "q": "They are going to visit Bethlehem ___ Hebron.",
         "o": [
          "before",
          "our",
          "tomorrow"
         ],
         "a": 0,
         "why": "Bethlehem ثمّ Hebron"
        },
        {
         "q": "Omar and Bilal are going to play basketball ___.",
         "o": [
          "last Sunday",
          "tomorrow",
          "yesterday"
         ],
         "a": 1,
         "why": "going to: مستقبل"
        },
        {
         "type": "type",
         "q": "Today is Sunday. I'm going to play football ___. (غداً)",
         "a": [
          "tomorrow"
         ],
         "why": "tomorrow = غداً"
        },
        {
         "type": "order",
         "q": "رتّب الكلمات: «بعد الخليل سيصلون إلى غزة»",
         "words": [
          "After",
          "Hebron",
          "they",
          "are",
          "going",
          "to",
          "arrive",
          "in",
          "Gaza."
         ]
        }
       ]
      }
     ],
     "mastery": [
      {
       "q": "\"tour\" means:",
       "o": [
        "جولة",
        "غداً",
        "أطلال"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "q": "\"tomorrow\" means:",
       "o": [
        "أمس",
        "غداً",
        "الآن"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Ben's family are going to take a holiday next October.",
       "lv": "easy"
      },
      {
       "q": "\"arrive\" means:",
       "o": [
        "يغادر",
        "يطفو",
        "يصل"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Ben's family are going to take a holiday in Jordan.",
       "why": "They are going on a tour of Palestine.",
       "lv": "easy"
      },
      {
       "q": "\"float\" means:",
       "o": [
        "يطفو",
        "يسافر",
        "يقابل"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "type": "match",
       "q": "صِل كلّ كلمة بمعناها",
       "pairs": [
        [
         "meet",
         "يلتقي"
        ],
        [
         "leave",
         "يغادر"
        ],
        [
         "travel",
         "يسافر"
        ],
        [
         "near",
         "قريب من"
        ],
        [
         "before",
         "قبل"
        ]
       ],
       "lv": "medium"
      },
      {
       "q": "We're ___ to visit Ein Kenya.",
       "o": [
        "go",
        "going",
        "went"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "q": "They are going to visit Jerusalem ___ Ramallah.",
       "o": [
        "before",
        "tomorrow",
        "our"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "q": "Omar is going to ___ us on a tour.",
       "o": [
        "took",
        "takes",
        "take"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Rania ___ going to float in the Dead Sea.",
       "a": [
        "is"
       ],
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "I ___ going to tell Omar tomorrow.",
       "a": [
        "am"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "They",
        "are",
        "going",
        "to",
        "pick",
        "olives",
        "in",
        "Jenin."
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Omar",
        "is",
        "going",
        "to",
        "meet",
        "us",
        "tomorrow."
       ],
       "lv": "hard"
      },
      {
       "q": "Choose the sentence about the future.",
       "o": [
        "Ben told Omar about his holiday.",
        "Ben is going to tell Omar about his holiday.",
        "Ben tells Omar about his blog."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "q": "Which place is near Nablus and has lots of ruins?",
       "o": [
        "Gaza",
        "Hebron",
        "Sabastiya"
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "q": "\"I can't wait!\" means:",
       "o": [
        "لا أريد الذهاب",
        "أنا متشوّق جدّاً",
        "أنا متعب"
       ],
       "a": 1,
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "13": {
   "title": "هل أستطيع استعماله؟",
   "titleEn": "Can I use it?",
   "lessons": [
    {
     "id": "13-1",
     "title": "Can I use it?",
     "titleAr": "هل أستطيع استعماله؟",
     "vocab": [
      {
       "en": "laptop",
       "ar": "حاسوب محمول",
       "em": "💻",
       "ex": "That's a nice laptop. Can I use it?",
       "exAr": "هذا حاسوب محمول جميل. هل أستطيع استعماله؟"
      },
      {
       "en": "keyboard",
       "ar": "لوحة المفاتيح",
       "em": "⌨️",
       "ex": "You use a keyboard to write.",
       "exAr": "تستعمل لوحة المفاتيح للكتابة."
      },
      {
       "en": "mouse",
       "ar": "فأرة الحاسوب",
       "em": "🖲️",
       "ex": "You choose things on the screen with the mouse.",
       "exAr": "تختار الأشياء على الشاشة بالفأرة."
      },
      {
       "en": "screen",
       "ar": "شاشة",
       "em": "🖥️",
       "ex": "Look at the screen to read the email.",
       "exAr": "انظر إلى الشاشة لتقرأ الرسالة."
      },
      {
       "en": "turn on",
       "ar": "يُشغّل",
       "em": "🔛",
       "ex": "Omar turns on the computer.",
       "exAr": "يُشغّل عمر الحاسوب."
      },
      {
       "en": "click",
       "ar": "ينقر",
       "em": "👉",
       "ex": "He clicks the picture on the screen.",
       "exAr": "ينقر الصورة على الشاشة."
      },
      {
       "en": "choose",
       "ar": "يختار",
       "em": "☑️",
       "ex": "You can choose a game and play it.",
       "exAr": "تستطيع أن تختار لعبة وتلعبها."
      },
      {
       "en": "borrow",
       "ar": "يستعير",
       "em": "🤝",
       "ex": "Amy borrows Rania's new mobile phone.",
       "exAr": "تستعير إيمي هاتف رانيا المحمول الجديد."
      },
      {
       "en": "press",
       "ar": "يضغط",
       "em": "👇",
       "ex": "You press the blue button.",
       "exAr": "تضغط الزرّ الأزرق."
      },
      {
       "en": "button",
       "ar": "زرّ",
       "em": "🔘",
       "ex": "Next you press the green button.",
       "exAr": "بعد ذلك تضغط الزرّ الأخضر."
      },
      {
       "en": "try",
       "ar": "يجرّب",
       "em": "🙋",
       "ex": "Can I try your mobile phone please?",
       "exAr": "هل أستطيع أن أجرّب هاتفك المحمول من فضلك؟"
      },
      {
       "en": "remote control",
       "ar": "جهاز التحكّم عن بُعد",
       "em": "📺",
       "ex": "Omar has the remote control.",
       "exAr": "جهاز التحكّم عن بُعد مع عمر."
      },
      {
       "en": "mobile phone",
       "ar": "هاتف محمول",
       "em": "📱",
       "ex": "Rania has a new mobile phone.",
       "exAr": "لدى رانيا هاتف محمول جديد."
      }
     ],
     "reading": {
      "title": "Can I use it?",
      "paras": [
       {
        "en": "Laptop – it's easy to take this computer with you. It's very light. Mouse – you choose things on the screen with it. Keyboard – you use it to write. Screen – you can read blogs on it. When you turn it on, it looks like a TV.",
        "ar": "الحاسوب المحمول: من السهل أن تأخذ هذا الحاسوب معك، فهو خفيف جدّاً. الفأرة: تختار بها الأشياء على الشاشة. لوحة المفاتيح: تستعملها للكتابة. الشاشة: تستطيع أن تقرأ عليها المدوّنات. وعندما تُشغّلها تبدو كالتلفاز."
       },
       {
        "en": "Ben and Omar are using the computer. Omar turns on the computer. He uses the mouse and clicks the picture on the screen. Omar: That's a nice laptop. Can I use it? Ben: Sure! Click on the mouse. Look at these games. You can choose a game and play it. Omar: OK! Can I play this game? Ben: Sure!",
        "ar": "بن وعمر يستعملان الحاسوب. يُشغّل عمر الحاسوب، ويستعمل الفأرة وينقر الصورة على الشاشة. عمر: هذا حاسوب محمول جميل. هل أستطيع استعماله؟ بن: طبعاً! انقر بالفأرة. انظر إلى هذه الألعاب. تستطيع أن تختار لعبة وتلعبها. عمر: حسناً! هل أستطيع أن ألعب هذه اللعبة؟ بن: طبعاً!"
       },
       {
        "en": "Amy borrows Rania's new mobile phone. Amy: Can I try your mobile phone please? Rania: Sure! Rania tells her, 'You press the blue button to turn on the mobile phone. You press the telephone numbers. Next you press the green button.'",
        "ar": "تستعير إيمي هاتف رانيا المحمول الجديد. إيمي: هل أستطيع أن أجرّب هاتفك المحمول من فضلك؟ رانيا: طبعاً! وتقول لها رانيا: «تضغطين الزرّ الأزرق لتُشغّلي الهاتف المحمول. ثم تضغطين أرقام الهاتف. وبعد ذلك تضغطين الزرّ الأخضر.»"
       },
       {
        "en": "Omar's family are in the living room. Omar has the remote control. Dad: Omar, give me the remote control please. It's time for the news. Omar: Sure! Here you are. Omar: Dad, can we watch the cartoons? Dad: OK, after the news programme.",
        "ar": "عائلة عمر في غرفة الجلوس، وجهاز التحكّم عن بُعد مع عمر. الأب: يا عمر، أعطني جهاز التحكّم من فضلك. حان وقت الأخبار. عمر: طبعاً! تفضّل. عمر: يا أبي، هل نستطيع أن نشاهد الرسوم المتحرّكة؟ الأب: حسناً، بعد نشرة الأخبار."
       }
      ],
      "questions": [
       {
        "q": "What are Ben and Omar using?",
        "o": [
         "A computer",
         "A remote control",
         "A mobile phone"
        ],
        "a": 0
       },
       {
        "q": "What does Omar click on the screen?",
        "o": [
         "A telephone number",
         "A picture",
         "A TV programme"
        ],
        "a": 1
       },
       {
        "q": "Which button does Rania say to press to turn on the mobile phone?",
        "o": [
         "The green button",
         "The red button",
         "The blue button"
        ],
        "a": 2
       },
       {
        "q": "What does Amy want to try?",
        "o": [
         "Rania's mobile phone",
         "Omar's laptop",
         "The remote control"
        ],
        "a": 0
       },
       {
        "q": "Why is a laptop easy to take with you?",
        "o": [
         "It is very old.",
         "It is very light.",
         "It is very big."
        ],
        "a": 1
       },
       {
        "tf": true,
        "q": "Omar's dad wants the remote control because it is time for the news."
       },
       {
        "tf": false,
        "q": "Dad says Omar can never watch the cartoons."
       }
      ]
     },
     "rules": [
      {
       "title": "Can for permission",
       "titleAr": "can لطلب الإذن",
       "explain": "نستعمل <b>Can I …?</b> أو <b>Can we …?</b> عندما نريد أن <b>نطلب الإذن</b> لنفعل شيئاً أو لنستعير شيئاً. بعد can يأتي <b>الفعل الأصلي</b> بلا تغيير (Can I use it؟). ونضيف <b>please</b> لنكون مهذّبين. والجواب المهذّب: <b>Sure! / OK. / Here you are.</b>",
       "form": "Can + I / we + verb + (please)?",
       "examples": [
        {
         "en": "**Can** I use it?",
         "ar": "هل أستطيع استعماله؟"
        },
        {
         "en": "**Can** I try your mobile phone please?",
         "ar": "هل أستطيع أن أجرّب هاتفك المحمول من فضلك؟"
        },
        {
         "en": "**Can** I play this game?",
         "ar": "هل أستطيع أن ألعب هذه اللعبة؟"
        },
        {
         "en": "Dad, **can** we watch the cartoons?",
         "ar": "يا أبي، هل نستطيع أن نشاهد الرسوم المتحرّكة؟"
        }
       ],
       "questions": [
        {
         "q": "___ I try your mobile phone, please?",
         "o": [
          "Do",
          "Can",
          "Is"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Dad, ___ we watch the cartoons?",
         "a": [
          "can",
          "Can"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Can",
          "I",
          "play",
          "this",
          "game?"
         ]
        },
        {
         "q": "Which is the correct question?",
         "o": [
          "Can I borrowing your pen?",
          "Can I borrow your pen?",
          "Can I borrows your pen?"
         ],
         "a": 1
        },
        {
         "tf": true,
         "q": "We say 'Can I use it?' when we ask for permission."
        }
       ]
      },
      {
       "title": "Telling someone what to do",
       "titleAr": "إعطاء التعليمات",
       "explain": "عندما نشرح كيف نستعمل جهازاً نقول <b>You + فعل</b> (You press the blue button) أو نبدأ بالفعل مباشرةً: <b>Click on the mouse.</b> ونستعمل <b>You need to + فعل</b> لنقول ما يجب فعله. وكلمات الترتيب مثل <b>first / next</b> تُظهر الخطوات.",
       "form": "(You) + verb  ·  You need to + verb",
       "examples": [
        {
         "en": "You **press** the blue button to turn on the mobile phone.",
         "ar": "تضغط الزرّ الأزرق لتُشغّل الهاتف المحمول."
        },
        {
         "en": "Next you **press** the green button.",
         "ar": "بعد ذلك تضغط الزرّ الأخضر."
        },
        {
         "en": "**Click** on the mouse.",
         "ar": "انقر بالفأرة."
        },
        {
         "en": "You **need to** press this button.",
         "ar": "عليك أن تضغط هذا الزرّ."
        }
       ],
       "questions": [
        {
         "q": "You need to ___ the mouse to choose the game.",
         "o": [
          "clicks",
          "click",
          "clicking"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "First, ___ on the computer. Then use the mouse.",
         "a": [
          "turn"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "You",
          "need",
          "to",
          "press",
          "this",
          "button."
         ]
        },
        {
         "q": "Which sentence gives an instruction?",
         "o": [
          "The button is green.",
          "Omar pressed buttons yesterday.",
          "Press the green button."
         ],
         "a": 2
        },
        {
         "tf": true,
         "q": "In 'Next you press the green button', the word 'next' tells us the order of the steps."
        }
       ]
      }
     ],
     "mastery": [
      {
       "q": "\"borrow\" means:",
       "o": [
        "يستعير",
        "يُشغّل",
        "يضغط"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "q": "\"remote control\" means:",
       "o": [
        "لوحة المفاتيح",
        "جهاز التحكّم عن بُعد",
        "شاشة"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "A laptop is light and easy to take with you.",
       "lv": "easy"
      },
      {
       "q": "You use a keyboard to ___.",
       "o": [
        "watch the news",
        "call mum",
        "write"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Amy borrows Omar's mobile phone.",
       "why": "She borrows Rania's mobile phone.",
       "lv": "easy"
      },
      {
       "type": "match",
       "q": "صِل كلّ كلمة بمعناها",
       "pairs": [
        [
         "screen",
         "شاشة"
        ],
        [
         "button",
         "زرّ"
        ],
        [
         "mouse",
         "فأرة الحاسوب"
        ],
        [
         "mobile phone",
         "هاتف محمول"
        ]
       ],
       "lv": "medium"
      },
      {
       "q": "___ I use your laptop, please?",
       "o": [
        "Can",
        "Is",
        "Do"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "q": "Rania says: 'You ___ the blue button to turn on the mobile phone.'",
       "o": [
        "Choose",
        "Borrow",
        "Press"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "You ___ on the mouse to choose a game.",
       "a": [
        "click"
       ],
       "lv": "medium"
      },
      {
       "q": "How do you say \"يُشغّل\" in English?",
       "o": [
        "click",
        "turn on",
        "try"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Rania, ___ I borrow your mobile phone again, please?",
       "a": [
        "can",
        "Can"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Can",
        "I",
        "borrow",
        "your",
        "bike,",
        "please?"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Look",
        "at",
        "these",
        "games",
        "on",
        "the",
        "screen."
       ],
       "lv": "hard"
      },
      {
       "q": "Why does Omar's dad want the remote control?",
       "o": [
        "It is time for the news.",
        "He wants to play a game.",
        "He wants to call Rania."
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "q": "Which sentence asks for permission correctly?",
       "o": [
        "Can I using your phone?",
        "Can I use your phone, please?",
        "I can use your phone, please?"
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "q": "What does Omar click to choose a game?",
       "o": [
        "The keyboard",
        "The mouse",
        "The remote control"
       ],
       "a": 1,
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "14": {
   "title": "ماذا سيحدث؟",
   "titleEn": "What will happen?",
   "lessons": [
    {
     "id": "14-1",
     "title": "What will happen?",
     "titleAr": "ماذا سيحدث؟",
     "vocab": [
      {
       "en": "robot",
       "ar": "روبوت (إنسان آلي)",
       "em": "🤖",
       "ex": "There will be robots.",
       "exAr": "ستوجد روبوتات."
      },
      {
       "en": "rescue",
       "ar": "ينقذ",
       "em": "🛟",
       "ex": "They will help to rescue us.",
       "exAr": "سيساعدون في إنقاذنا."
      },
      {
       "en": "future",
       "ar": "المستقبل",
       "em": "🔮",
       "ex": "What will happen in the future?",
       "exAr": "ماذا سيحدث في المستقبل؟"
      },
      {
       "en": "everyone",
       "ar": "الجميع",
       "em": "👥",
       "ex": "Everyone will wear spacesuits.",
       "exAr": "سيرتدي الجميع بدلات الفضاء."
      },
      {
       "en": "spacesuit",
       "ar": "بدلة فضاء",
       "em": "🧑‍🚀",
       "ex": "You wear a spacesuit in outer space.",
       "exAr": "ترتدي بدلة الفضاء في الفضاء الخارجي."
      },
      {
       "en": "planet",
       "ar": "كوكب",
       "em": "🪐",
       "ex": "People will travel to other planets.",
       "exAr": "سيسافر الناس إلى كواكب أخرى."
      },
      {
       "en": "spaceship",
       "ar": "سفينة فضاء",
       "em": "🚀",
       "ex": "People will travel in spaceships.",
       "exAr": "سيسافر الناس في سفن الفضاء."
      },
      {
       "en": "scientist",
       "ar": "عالِم",
       "em": "🧑‍🔬",
       "ex": "Scientists will work in space labs.",
       "exAr": "سيعمل العلماء في مختبرات الفضاء."
      },
      {
       "en": "science lab",
       "ar": "مختبر علوم",
       "em": "🧪",
       "ex": "Scientists will grow new plants in science labs.",
       "exAr": "سيزرع العلماء نباتات جديدة في مختبرات العلوم."
      },
      {
       "en": "outer space",
       "ar": "الفضاء الخارجي",
       "em": "🌌",
       "ex": "Spaceships will travel to outer space.",
       "exAr": "ستسافر سفن الفضاء إلى الفضاء الخارجي."
      },
      {
       "en": "grow",
       "ar": "يزرع / ينمّي",
       "em": "🌱",
       "ex": "Scientists will grow new plants.",
       "exAr": "سيزرع العلماء نباتات جديدة."
      }
     ],
     "reading": {
      "title": "What will happen?",
      "paras": [
       {
        "en": "What will happen in the future? There will be robots. They will look like police officers. They will help to rescue us.",
        "ar": "ماذا سيحدث في المستقبل؟ ستوجد روبوتات. ستبدو مثل رجال الشرطة. وسوف تساعد في إنقاذنا."
       },
       {
        "en": "People will live on the moon. Everyone will wear spacesuits. It will be very cold on the moon.",
        "ar": "سيعيش الناس على القمر. وسيرتدي الجميع بدلات الفضاء. وسيكون الجوّ بارداً جدّاً على القمر."
       },
       {
        "en": "Everyone will use computers. They will be smaller and cheaper than the computers today. They will be lighter.",
        "ar": "سيستعمل الجميع الحواسيب. وستكون أصغر وأرخص من حواسيب اليوم. وستكون أخفّ."
       },
       {
        "en": "People will travel in spaceships to other planets in outer space. Scientists will grow new plants in science labs.",
        "ar": "سيسافر الناس في سفن الفضاء إلى كواكب أخرى في الفضاء الخارجي. وسيزرع العلماء نباتات جديدة في مختبرات العلوم."
       },
       {
        "en": "Children won't go to school. They will learn at home with computers. Robots will do all the work. Children will play all day! – That sounds so cool! – That's amazing!",
        "ar": "لن يذهب الأطفال إلى المدرسة. سيتعلّمون في البيت بالحواسيب. وستقوم الروبوتات بكلّ العمل. وسيلعب الأطفال طوال اليوم! – هذا يبدو رائعاً جدّاً! – هذا مدهش!"
       },
       {
        "en": "The children are thinking about one hundred years from now. Rania thinks children won't work. Omar thinks scientists will live and work in space labs. Amy thinks people will live on the moon and wear spacesuits. Ben thinks children won't go to school.",
        "ar": "يفكّر الأطفال فيما سيكون بعد مئة سنة من الآن. ترى رانيا أنّ الأطفال لن يعملوا. ويرى عمر أنّ العلماء سيعيشون ويعملون في مختبرات الفضاء. وترى إيمي أنّ الناس سيعيشون على القمر ويرتدون بدلات الفضاء. ويرى بن أنّ الأطفال لن يذهبوا إلى المدرسة."
       }
      ],
      "questions": [
       {
        "q": "What will robots look like?",
        "o": [
         "Police officers",
         "Teachers",
         "Cars"
        ],
        "a": 0
       },
       {
        "q": "What will everyone wear on the moon?",
        "o": [
         "T-shirts",
         "Spacesuits",
         "Pyjamas"
        ],
        "a": 1
       },
       {
        "q": "How will new computers be different from computers today?",
        "o": [
         "Bigger and heavier",
         "Older and slower",
         "Smaller, cheaper and lighter"
        ],
        "a": 2
       },
       {
        "q": "Where will children learn?",
        "o": [
         "At home",
         "On the moon",
         "In science labs"
        ],
        "a": 0
       },
       {
        "q": "Who will grow new plants in science labs?",
        "o": [
         "Police officers",
         "Scientists",
         "Children"
        ],
        "a": 1
       },
       {
        "tf": true,
        "q": "Robots will do all the work."
       },
       {
        "tf": false,
        "q": "People will live on the sun."
       }
      ]
     },
     "rules": [
      {
       "title": "Future simple: will / won't",
       "titleAr": "المستقبل البسيط: will / won't",
       "explain": "نستعمل <b>will</b> للكلام عن <b>المستقبل</b> وما سيحدث بعد وقت. بعد will يأتي <b>الفعل الأصلي</b> (People will live on the moon). وللنفي نقول <b>won't</b> (= will not): Children won't go to school. وهي بالصيغة نفسها مع كلّ الفاعلين: I / you / he / she / it / we / they. وللوجود نقول <b>There will be</b> (There will be robots).",
       "form": "Subject + will / won't + verb",
       "examples": [
        {
         "en": "There **will** be robots.",
         "ar": "ستوجد روبوتات."
        },
        {
         "en": "People **will** live on the moon.",
         "ar": "سيعيش الناس على القمر."
        },
        {
         "en": "Everyone **will** wear spacesuits.",
         "ar": "سيرتدي الجميع بدلات الفضاء."
        },
        {
         "en": "Children **won't** go to school.",
         "ar": "لن يذهب الأطفال إلى المدرسة."
        }
       ],
       "questions": [
        {
         "q": "Everyone ___ use computers.",
         "o": [
          "does",
          "will",
          "are"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Children ___ go to school. They will learn at home.",
         "a": [
          "won't",
          "will not"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "People",
          "will",
          "live",
          "on",
          "the",
          "moon."
         ]
        },
        {
         "q": "Choose the correct negative sentence.",
         "o": [
          "Children will not goes to school.",
          "Children won't go to school.",
          "Children don't will go to school."
         ],
         "a": 1
        },
        {
         "tf": true,
         "q": "We use the same form 'will + verb' with I, you, he, she and they."
        }
       ]
      },
      {
       "title": "Questions with will",
       "titleAr": "الأسئلة بـ will",
       "explain": "للسؤال عن المستقبل نضع <b>will</b> قبل الفاعل: <b>Will + الفاعل + الفعل؟</b> (Will robots help us؟). ولأسئلة المعلومات نبدأ بكلمة السؤال: <b>What / Where / Who / How</b> ثم will: Where <b>will</b> people live؟ وجواب سؤال Will مختصر: <b>Yes, they will. / No, they won't.</b>",
       "form": "Wh-word + will + subject + verb?",
       "examples": [
        {
         "en": "What **will** happen in the future?",
         "ar": "ماذا سيحدث في المستقبل؟"
        },
        {
         "en": "Where **will** people live?",
         "ar": "أين سيعيش الناس؟"
        },
        {
         "en": "How **will** people travel to outer space?",
         "ar": "كيف سيسافر الناس إلى الفضاء الخارجي؟"
        },
        {
         "en": "**Will** everyone have a light and cheap computer?",
         "ar": "هل سيملك الجميع حاسوباً خفيفاً ورخيصاً؟"
        }
       ],
       "questions": [
        {
         "q": "___ will children learn? – At home.",
         "o": [
          "Where",
          "Who",
          "What"
         ],
         "a": 0
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "How",
          "will",
          "people",
          "travel",
          "to",
          "outer",
          "space?"
         ]
        },
        {
         "type": "type",
         "q": "What ___ people wear on the moon? (will)",
         "a": [
          "will"
         ]
        },
        {
         "q": "Will robots help us? – ___",
         "o": [
          "Yes, they do.",
          "Yes, they will.",
          "Yes, they are."
         ],
         "a": 1
        },
        {
         "q": "___ will do the work? – Robots.",
         "o": [
          "Who",
          "Where",
          "How"
         ],
         "a": 0
        }
       ]
      },
      {
       "title": "Comparatives: smaller, cheaper, lighter",
       "titleAr": "صيغة المقارنة بـ -er than",
       "explain": "لنقارن بين شيئين نضيف <b>-er</b> إلى الصفة القصيرة ثم نقول <b>than</b> (من): small ← <b>smaller than</b>، cheap ← <b>cheaper than</b>، light ← <b>lighter than</b>. وإذا انتهت الصفة بحرف e نضيف r فقط.",
       "form": "adjective + er + than",
       "examples": [
        {
         "en": "They will be **smaller** and **cheaper** than the computers today.",
         "ar": "ستكون أصغر وأرخص من حواسيب اليوم."
        },
        {
         "en": "They will be **lighter**.",
         "ar": "ستكون أخفّ."
        },
        {
         "en": "A laptop is **lighter** than a computer.",
         "ar": "الحاسوب المحمول أخفّ من الحاسوب المكتبي."
        }
       ],
       "questions": [
        {
         "q": "The new computers will be ___ than the computers today.",
         "o": [
          "cheap",
          "cheaper",
          "cheapest"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "A laptop is ___ than a big computer. (light)",
         "a": [
          "lighter"
         ]
        },
        {
         "q": "Which word do we put after 'smaller'?",
         "o": [
          "then",
          "than",
          "that"
         ],
         "a": 1
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "A",
          "spaceship",
          "will",
          "be",
          "faster",
          "than",
          "a",
          "plane."
         ]
        },
        {
         "tf": true,
         "q": "We add -er to short adjectives like small, cheap and light."
        }
       ]
      }
     ],
     "mastery": [
      {
       "q": "\"rescue\" means:",
       "o": [
        "ينقذ",
        "يزرع",
        "يسافر"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "q": "\"planet\" means:",
       "o": [
        "عالِم",
        "كوكب",
        "روبوت"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "People will travel in spaceships to other planets.",
       "lv": "easy"
      },
      {
       "q": "\"spacesuit\" means:",
       "o": [
        "مختبر علوم",
        "المستقبل",
        "بدلة فضاء"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Robots will look like teachers.",
       "why": "They will look like police officers.",
       "lv": "easy"
      },
      {
       "type": "match",
       "q": "صِل كلّ كلمة بمعناها",
       "pairs": [
        [
         "robot",
         "روبوت"
        ],
        [
         "scientist",
         "عالِم"
        ],
        [
         "grow",
         "يزرع"
        ],
        [
         "outer space",
         "الفضاء الخارجي"
        ],
        [
         "science lab",
         "مختبر علوم"
        ]
       ],
       "lv": "medium"
      },
      {
       "q": "There ___ robots in the future.",
       "o": [
        "will is",
        "will be",
        "is will"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "q": "Ben thinks children ___ go to school. They will learn at home.",
       "o": [
        "will",
        "are",
        "won't"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Scientists ___ grow new plants in science labs. (will)",
       "a": [
        "will"
       ],
       "lv": "medium"
      },
      {
       "q": "How do you say \"مستقبل\" in English?",
       "o": [
        "planet",
        "future",
        "grow"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Robots ___ do all the work. Children will play all day. (will)",
       "a": [
        "will"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "They",
        "will",
        "be",
        "smaller",
        "and",
        "cheaper",
        "than",
        "the",
        "computers",
        "today."
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Scientists",
        "will",
        "grow",
        "new",
        "plants",
        "in",
        "science",
        "labs."
       ],
       "lv": "hard"
      },
      {
       "q": "What does Ben think?",
       "o": [
        "Children won't go to school.",
        "People will live on the moon.",
        "Children won't work."
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "q": "Choose the correct question (Unit 14: What will happen?).",
       "o": [
        "Where people will live?",
        "Where will people live?",
        "Where will live people?"
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "q": "Choose the correct sentence (Unit 14: What will happen?).",
       "o": [
        "The computers will lighter.",
        "The computers will be lightly.",
        "The computers will be lighter."
       ],
       "a": 2,
       "lv": "hard"
      }
     ]
    }
   ]
  }
 }
};
