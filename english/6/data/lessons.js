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
   "title": "عطلتي الصيفية",
   "titleEn": "My summer holiday",
   "lessons": [
    {
     "id": "1-1",
     "title": "My summer holiday",
     "titleAr": "عطلتي الصيفية",
     "vocab": [
      {
       "en": "accident",
       "ar": "حادث",
       "em": "🚑",
       "ex": "Amy had an accident at summer camp.",
       "exAr": "حصل لإيمي حادث في المخيّم الصيفي."
      },
      {
       "en": "awful",
       "ar": "فظيع",
       "em": "😖",
       "ex": "How awful!",
       "exAr": "يا للفظاعة!"
      },
      {
       "en": "back",
       "ar": "عاد / مرّة أخرى",
       "em": "🔙",
       "ex": "Amy and Ben came back to Palestine.",
       "exAr": "عادت إيمي وبن إلى فلسطين."
      },
      {
       "en": "bang",
       "ar": "يضرب / يخبط",
       "em": "💥",
       "ex": "She banged her head and arm.",
       "exAr": "ضربت رأسها وذراعها."
      },
      {
       "en": "call",
       "ar": "ينادي / يتّصل",
       "em": "📞",
       "ex": "Her friend called a teacher.",
       "exAr": "نادت صديقتها معلّمة."
      },
      {
       "en": "crash",
       "ar": "يتحطّم / يصطدم",
       "em": "💢",
       "ex": "She crashed down into the flowers.",
       "exAr": "سقطت بقوّة في الأزهار."
      },
      {
       "en": "fall",
       "ar": "يسقط",
       "em": "🍂",
       "ex": "She fell down the stairs.",
       "exAr": "سقطت على الدرج."
      },
      {
       "en": "miss",
       "ar": "يشتاق إلى",
       "em": "🥺",
       "ex": "I missed you.",
       "exAr": "اشتقت إليك."
      },
      {
       "en": "stairs",
       "ar": "درج",
       "em": "🪜",
       "ex": "Amy climbed up the stairs of the tree house.",
       "exAr": "صعدت إيمي درج البيت الشجري."
      },
      {
       "en": "still",
       "ar": "ما زال",
       "em": "⏳",
       "ex": "We still had fun!",
       "exAr": "ما زلنا نستمتع!"
      },
      {
       "en": "summer camp",
       "ar": "مخيّم صيفي",
       "em": "⛺",
       "ex": "Did you have a nice time at summer camp?",
       "exAr": "هل قضيت وقتاً جميلاً في المخيّم الصيفي؟"
      },
      {
       "en": "tired",
       "ar": "متعب",
       "em": "😴",
       "ex": "Amy was very tired.",
       "exAr": "كانت إيمي متعبة جدّاً."
      }
     ],
     "reading": {
      "title": "Welcome back, Amy!",
      "paras": [
       {
        "en": "Rania says, ‘Welcome back, Amy! I missed you. Did you have a nice time at summer camp?’ Amy says, ‘Yes, I had a great time, but I missed you too!’",
        "ar": "تقول رانيا: «أهلاً بعودتك يا إيمي! اشتقت إليك. هل قضيتِ وقتاً جميلاً في المخيّم الصيفي؟» تقول إيمي: «نعم، قضيت وقتاً رائعاً، لكنّي اشتقت إليك أنت أيضاً!»"
       },
       {
        "en": "Rania asks, ‘Oh dear! What happened to your arm?’ Amy says, ‘I fell down and broke it.’",
        "ar": "تسأل رانيا: «يا إلهي! ماذا حصل لذراعك؟» تقول إيمي: «سقطت وكسرتها.»"
       },
       {
        "en": "Amy was very tired. She climbed up the stairs of the tree house and fell back down. She crashed into the flowers and banged her head and arm.",
        "ar": "كانت إيمي متعبة جدّاً. صعدت درج البيت الشجري وسقطت إلى الأسفل. اصطدمت بالأزهار وضربت رأسها وذراعها."
       },
       {
        "en": "Amy’s friend Ann heard her fall. She called a teacher and Amy went to the hospital.",
        "ar": "سمعت صديقتها آن سقوطها. نادت معلّمة وذهبت إيمي إلى المستشفى."
       },
       {
        "en": "Amy’s arm doesn’t hurt anymore. She and Ben still had fun on their holiday.",
        "ar": "ذراع إيمي لم تعد تؤلمها. وما زالت هي وبن تستمتعان في عطلتهما."
       }
      ],
      "questions": [
       {
        "q": "Who did Amy miss?",
        "o": [
         "Rania",
         "Ben",
         "Ann"
        ],
        "a": 0
       },
       {
        "q": "Where did Amy have her accident?",
        "o": [
         "At school",
         "At summer camp",
         "At the beach"
        ],
        "a": 1
       },
       {
        "q": "What did Amy break?",
        "o": [
         "Her leg",
         "Her finger",
         "Her arm"
        ],
        "a": 2
       },
       {
        "q": "Who called a teacher?",
        "o": [
         "Amy’s friend Ann",
         "Rania",
         "Amy’s mum"
        ],
        "a": 0
       },
       {
        "q": "Where did Amy go after the accident?",
        "o": [
         "To the park",
         "To the hospital",
         "To the farm"
        ],
        "a": 1
       },
       {
        "tf": false,
        "q": "Amy’s arm still hurts a lot now.",
        "why": "ذراعها لم تعد تؤلمها (doesn’t hurt anymore)."
       }
      ]
     },
     "rules": [
      {
       "title": "Simple past",
       "titleAr": "الماضي البسيط",
       "explain": "نستعمل <b>الماضي البسيط</b> للأحداث التي انتهت في الماضي. الأفعال المنتظمة نضيف إليها <b>-ed</b>: <b>call → called</b>. وبعض الأفعال شاذّة: <b>fall → fell</b> و<b>break → broke</b> و<b>go → went</b> و<b>have → had</b> و<b>come → came</b>.",
       "form": "Subject + verb (past)",
       "examples": [
        {
         "en": "Amy **fell** down the stairs.",
         "ar": "سقطت إيمي على الدرج."
        },
        {
         "en": "She **broke** her arm.",
         "ar": "كسرت ذراعها."
        },
        {
         "en": "Her friend **called** a teacher.",
         "ar": "نادت صديقتها معلّمة."
        },
        {
         "en": "We **had** a great time.",
         "ar": "قضينا وقتاً رائعاً."
        }
       ],
       "questions": [
        {
         "q": "Amy ___ down the stairs yesterday.",
         "o": [
          "fall",
          "falls",
          "fell"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "Last summer we ___ to a summer camp. (go)",
         "a": [
          "went"
         ]
        },
        {
         "q": "She ___ her head and arm.",
         "o": [
          "banged",
          "bang",
          "bangs"
         ],
         "a": 0
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Amy",
          "came",
          "back",
          "to",
          "Palestine."
         ]
        },
        {
         "tf": true,
         "q": "The past of «have» is «had»."
        }
       ]
      },
      {
       "title": "Asking about the past",
       "titleAr": "الأسئلة عن الماضي",
       "explain": "نسأل عن الماضي بـ<b>Did</b> ثم الفاعل ثم الفعل في صيغته الأصلية: <b>Did you go?</b>. ومع كلمات السؤال: <b>Where / When / Who / What did you ...?</b>. وفي النفي نستعمل <b>didn’t</b> + الفعل الأصلي.",
       "form": "Wh-word + did + subject + verb?",
       "examples": [
        {
         "en": "**Where did** you **go**?",
         "ar": "أين ذهبتَ؟"
        },
        {
         "en": "**When did** you **go**?",
         "ar": "متى ذهبتَ؟"
        },
        {
         "en": "**Who did** you **go** with?",
         "ar": "مع من ذهبتَ؟"
        },
        {
         "en": "**What did** you **do**?",
         "ar": "ماذا فعلتَ؟"
        }
       ],
       "questions": [
        {
         "q": "___ did you go? To the beach.",
         "o": [
          "When",
          "Where",
          "Who"
         ],
         "a": 1
        },
        {
         "q": "___ did you go with? I went with my family.",
         "o": [
          "What",
          "Where",
          "Who"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "Where did you ___ in the summer holiday? (go)",
         "a": [
          "go"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "What",
          "did",
          "you",
          "do",
          "in",
          "the",
          "summer?"
         ]
        },
        {
         "q": "When did you go? ___ August.",
         "o": [
          "In",
          "On the",
          "At"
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
         "accident",
         "حادث"
        ],
        [
         "awful",
         "فظيع"
        ],
        [
         "stairs",
         "درج"
        ],
        [
         "tired",
         "متعب"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة miss في: I missed you؟",
       "o": [
        "اشتقت إليك",
        "أضعتُ",
        "كسرتُ"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Amy broke her arm at summer camp.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Rania went to the hospital.",
       "why": "إيمي هي التي ذهبت إلى المستشفى.",
       "lv": "easy"
      },
      {
       "q": "اختر الكلمة الإنجليزية التي تعني «يسقط»:",
       "o": [
        "call",
        "still",
        "fall"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "Amy had an ___ at summer camp.",
       "a": [
        "accident"
       ],
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Amy",
        "climbed",
        "up",
        "the",
        "stairs",
        "of",
        "the",
        "tree",
        "house."
       ],
       "lv": "medium"
      },
      {
       "q": "Why did Amy fall? Because she was ___.",
       "o": [
        "tired",
        "hungry",
        "happy"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Amy ___ her head and arm. (bang)",
       "a": [
        "banged"
       ],
       "lv": "medium"
      },
      {
       "q": "What did Rania say when she saw Amy’s arm?",
       "o": [
        "Welcome home!",
        "Oh dear!",
        "Well done!"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "q": "Which sentence is correct?",
       "o": [
        "I go to the beach last August.",
        "I goed to the beach last August.",
        "I went to the beach last August."
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "___ did you go with? I went with my cousin.",
       "a": [
        "who",
        "Who"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Ann",
        "called",
        "a",
        "teacher",
        "and",
        "Amy",
        "went",
        "to",
        "the",
        "hospital."
       ],
       "lv": "hard"
      },
      {
       "q": "Choose the correct question:",
       "o": [
        "When did you go to the beach?",
        "When you did go to the beach?",
        "When did you went to the beach?"
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "«Didn’t» is followed by the past form of the verb.",
       "why": "بعد didn’t نستعمل الفعل الأصلي، مثل: didn’t go.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "2": {
   "title": "أصدقاء طيّبون",
   "titleEn": "Good friends",
   "lessons": [
    {
     "id": "2-1",
     "title": "Good friends",
     "titleAr": "أصدقاء طيّبون",
     "vocab": [
      {
       "en": "anyone",
       "ar": "أيّ أحد",
       "em": "🧑",
       "ex": "I don’t like arguing with anyone.",
       "exAr": "لا أحبّ الجدال مع أيّ أحد."
      },
      {
       "en": "argue",
       "ar": "يتجادل",
       "em": "🗣️",
       "ex": "Rania argued with Fatima about her book.",
       "exAr": "تجادلت رانيا مع فاطمة بسبب كتابها."
      },
      {
       "en": "but",
       "ar": "لكن",
       "em": "↔️",
       "ex": "I had a great time, but I missed you.",
       "exAr": "قضيت وقتاً رائعاً، لكنّي اشتقت إليك."
      },
      {
       "en": "cry",
       "ar": "يبكي",
       "em": "😭",
       "ex": "Ben cried when Bilal said ‘Go away!’",
       "exAr": "بكى بن حين قال له بلال: «اذهب بعيداً!»"
      },
      {
       "en": "give back",
       "ar": "يُرجع",
       "em": "↩️",
       "ex": "Fatima gave back Rania’s book.",
       "exAr": "أرجعت فاطمة كتاب رانيا."
      },
      {
       "en": "go away",
       "ar": "يذهب بعيداً",
       "em": "🚶",
       "ex": "Bilal said to Ben, ‘Go away!’",
       "exAr": "قال بلال لبن: «اذهب بعيداً!»"
      },
      {
       "en": "invite",
       "ar": "يدعو",
       "em": "💌",
       "ex": "Omar invited Bilal to play.",
       "exAr": "دعا عمر بلالاً ليلعب."
      },
      {
       "en": "lend",
       "ar": "يُعير",
       "em": "🤲",
       "ex": "Rania lent Fatima her favourite book.",
       "exAr": "أعارت رانيا فاطمة كتابها المفضّل."
      },
      {
       "en": "problem",
       "ar": "مشكلة",
       "em": "😟",
       "ex": "Rania had a problem.",
       "exAr": "كانت لدى رانيا مشكلة."
      },
      {
       "en": "quiz",
       "ar": "اختبار قصير",
       "em": "📝",
       "ex": "Let’s do this quiz about friends!",
       "exAr": "لنحلّ هذا الاختبار القصير عن الأصدقاء!"
      },
      {
       "en": "share",
       "ar": "يشارك",
       "em": "🤝",
       "ex": "I like sharing my books with someone.",
       "exAr": "أحبّ أن أشارك كتبي مع أحد."
      },
      {
       "en": "someone",
       "ar": "شخص ما",
       "em": "👤",
       "ex": "We can find someone nice to play with.",
       "exAr": "نستطيع أن نجد شخصاً لطيفاً نلعب معه."
      },
      {
       "en": "understand",
       "ar": "يفهم",
       "em": "💡",
       "ex": "I don’t understand why you are crying.",
       "exAr": "لا أفهم لماذا تبكين."
      }
     ],
     "reading": {
      "title": "Rania has a problem",
      "paras": [
       {
        "en": "Rania was crying. She had a problem. She lent Fatima her favourite book, but Fatima left it at home. Rania needed her book.",
        "ar": "كانت رانيا تبكي. كانت لديها مشكلة. أعارت فاطمة كتابها المفضّل لكنّ فاطمة تركته في البيت. كانت رانيا بحاجة إلى كتابها."
       },
       {
        "en": "Fatima said, ‘Sorry, Rania. I will give back your book.’ Rania and Fatima were friends again.",
        "ar": "قالت فاطمة: «آسفة يا رانيا. سأُرجع لك كتابك.» وعادت رانيا وفاطمة صديقتين."
       },
       {
        "en": "Ben was very sad. Bilal said to Ben, ‘Go away! You’re not my friend.’ Ben didn’t understand why Bilal didn’t like playing with him.",
        "ar": "كان بن حزيناً جدّاً. قال بلال لبن: «اذهب بعيداً! لستَ صديقي.» لم يفهم بن لماذا لا يحبّ بلال اللعب معه."
       },
       {
        "en": "Omar said, ‘Come, Ben, don’t be sad. We can find someone nice to play with.’ Omar saw Bilal and invited him to play basketball.",
        "ar": "قال عمر: «تعال يا بن، لا تحزن. نستطيع أن نجد شخصاً لطيفاً نلعب معه.» رأى عمر بلالاً ودعاه ليلعب كرة السلّة."
       },
       {
        "en": "Ben and Bilal were friends again. Amy said, ‘Let’s go home and do this quiz about friends!’",
        "ar": "عاد بن وبلال صديقين. قالت إيمي: «لنذهب إلى البيت ونحلّ هذا الاختبار القصير عن الأصدقاء!»"
       }
      ],
      "questions": [
       {
        "q": "Why was Rania crying?",
        "o": [
         "Fatima didn’t give back her book.",
         "She lost her pen.",
         "Amy argued with her."
        ],
        "a": 0
       },
       {
        "q": "What did Rania lend Fatima?",
        "o": [
         "Her bag",
         "Her favourite book",
         "Her bike"
        ],
        "a": 1
       },
       {
        "q": "What did Bilal say to Ben?",
        "o": [
         "Come here!",
         "Let’s play!",
         "Go away!"
        ],
        "a": 2
       },
       {
        "q": "Who invited Bilal to play basketball?",
        "o": [
         "Omar",
         "Rania",
         "Fatima"
        ],
        "a": 0
       },
       {
        "q": "What did Amy want to do at the end?",
        "o": [
         "Play basketball",
         "Do a quiz about friends",
         "Go to the park"
        ],
        "a": 1
       },
       {
        "tf": false,
        "q": "Ben understood why Bilal was angry.",
        "why": "بن لم يفهم لماذا لا يحبّ بلال اللعب معه."
       }
      ]
     },
     "rules": [
      {
       "title": "Using «but»",
       "titleAr": "استعمال but",
       "explain": "نستعمل <b>but</b> (لكنّ) لنربط جملتين بينهما تناقض أو عكس: <b>I like apples, but I don’t like oranges.</b> نضع فاصلة قبل but عادةً.",
       "form": "Sentence 1, but sentence 2",
       "examples": [
        {
         "en": "I lent Fatima my book, **but** she left it at home.",
         "ar": "أعرتُ فاطمة كتابي لكنّها تركته في البيت."
        },
        {
         "en": "I like sharing, **but** I want my things back.",
         "ar": "أحبّ المشاركة لكنّي أريد أشيائي أن تعود."
        },
        {
         "en": "Ben was sad, **but** Omar helped him.",
         "ar": "كان بن حزيناً لكنّ عمر ساعده."
        },
        {
         "en": "We wanted to play, **but** it was late.",
         "ar": "أردنا اللعب لكنّ الوقت تأخّر."
        }
       ],
       "questions": [
        {
         "q": "I like football, ___ I don’t like swimming.",
         "o": [
          "because",
          "and",
          "but"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "Amy was tired, ___ she still had fun.",
         "a": [
          "but"
         ]
        },
        {
         "q": "Choose the sentence that uses «but» correctly:",
         "o": [
          "Rania was sad, but Fatima said sorry.",
          "Rania was sad, but happy because.",
          "But Rania was sad Fatima."
         ],
         "a": 0
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "I",
          "like",
          "sharing",
          "but",
          "I",
          "want",
          "them",
          "back."
         ]
        },
        {
         "tf": true,
         "q": "We use «but» to join two ideas that are different."
        }
       ]
      },
      {
       "title": "Past simple stories",
       "titleAr": "الماضي البسيط في القصص",
       "explain": "نحكي قصص الأصدقاء بالماضي البسيط: <b>lend → lent</b>، <b>give → gave</b>، <b>say → said</b>، <b>leave → left</b>، <b>tell → told</b>، والمنتظم: <b>invite → invited</b>، <b>cry → cried</b>، <b>argue → argued</b>.",
       "form": "Subject + verb (past)",
       "examples": [
        {
         "en": "Rania **lent** Fatima a book.",
         "ar": "أعارت رانيا فاطمة كتاباً."
        },
        {
         "en": "Fatima **left** it at home.",
         "ar": "تركته فاطمة في البيت."
        },
        {
         "en": "Omar **invited** Bilal to play.",
         "ar": "دعا عمر بلالاً للّعب."
        },
        {
         "en": "Ben **cried** when Bilal said ‘Go away!’",
         "ar": "بكى بن حين قال له بلال اذهب بعيداً."
        }
       ],
       "questions": [
        {
         "q": "Rania ___ Fatima her book yesterday.",
         "o": [
          "lend",
          "lent",
          "lends"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Bilal ___ ‘Go away!’ to Ben. (say)",
         "a": [
          "said"
         ]
        },
        {
         "q": "Ben ___ because he was sad.",
         "o": [
          "cry",
          "cries",
          "cried"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "Fatima ___ the book at home. (leave)",
         "a": [
          "left"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Omar",
          "invited",
          "Bilal",
          "to",
          "play",
          "basketball."
         ]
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
         "share",
         "يشارك"
        ],
        [
         "cry",
         "يبكي"
        ],
        [
         "invite",
         "يدعو"
        ],
        [
         "problem",
         "مشكلة"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة lend؟",
       "o": [
        "يُعير",
        "يُرجع",
        "يفهم"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Rania lent Fatima her favourite book.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Omar said ‘Go away!’ to Ben.",
       "why": "بلال هو الذي قال ذلك لبن.",
       "lv": "easy"
      },
      {
       "q": "The opposite of «sad» is ___.",
       "o": [
        "tired",
        "happy",
        "awful"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "Rania was ___ because she had a problem. (cry)",
       "a": [
        "crying"
       ],
       "lv": "medium"
      },
      {
       "q": "Fatima ___ Rania’s book at home.",
       "o": [
        "leaved",
        "leave",
        "left"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Fatima",
        "gave",
        "back",
        "the",
        "book."
       ],
       "lv": "medium"
      },
      {
       "q": "Which word means «يفهم»؟",
       "o": [
        "understand",
        "argue",
        "invite"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Bilal didn’t ___ to play with Ben. (want)",
       "a": [
        "want"
       ],
       "lv": "medium"
      },
      {
       "q": "Choose the best ending: Ben was sad, ___",
       "o": [
        "because happy.",
        "but Omar helped him.",
        "and not."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "q": "«Give back» means ___.",
       "o": [
        "lend something",
        "forget something",
        "return something"
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Omar",
        "saw",
        "Bilal",
        "and",
        "invited",
        "him."
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "I like sharing my toys, ___ I want them back.",
       "a": [
        "but"
       ],
       "lv": "hard"
      },
      {
       "q": "Which sentence is in the past?",
       "o": [
        "Omar invited Bilal.",
        "Omar invites Bilal.",
        "Omar is inviting Bilal."
       ],
       "a": 0,
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "3": {
   "title": "مغامرات الصيف",
   "titleEn": "Summer adventures",
   "lessons": [
    {
     "id": "3-1",
     "title": "Summer adventures",
     "titleAr": "مغامرات الصيف",
     "vocab": [
      {
       "en": "thirteenth",
       "ar": "الثالث عشر",
       "em": "1️⃣3️⃣",
       "ex": "Amy had an adventure on the thirteenth of August.",
       "exAr": "خاضت إيمي مغامرة في الثالث عشر من آب."
      },
      {
       "en": "fourteenth",
       "ar": "الرابع عشر",
       "em": "📅",
       "ex": "Omar was biking on the fourteenth of August.",
       "exAr": "كان عمر يركب دراجته في الرابع عشر من آب."
      },
      {
       "en": "fifteenth",
       "ar": "الخامس عشر",
       "em": "🗓️",
       "ex": "Rania’s holiday began on the fifteenth.",
       "exAr": "بدأت عطلة رانيا في الخامس عشر."
      },
      {
       "en": "sixteenth",
       "ar": "السادس عشر",
       "em": "📆",
       "ex": "I have swimming on the sixteenth.",
       "exAr": "عندي سباحة في السادس عشر."
      },
      {
       "en": "seventeenth",
       "ar": "السابع عشر",
       "em": "🔢",
       "ex": "Next Friday is the seventeenth.",
       "exAr": "يوم الجمعة القادم هو السابع عشر."
      },
      {
       "en": "eighteenth",
       "ar": "الثامن عشر",
       "em": "📅",
       "ex": "Rania’s family went home on the eighteenth.",
       "exAr": "عادت عائلة رانيا في الثامن عشر."
      },
      {
       "en": "nineteenth",
       "ar": "التاسع عشر",
       "em": "📅",
       "ex": "Her birthday is on the nineteenth.",
       "exAr": "عيد ميلادها في التاسع عشر."
      },
      {
       "en": "twentieth",
       "ar": "العشرون",
       "em": "🗓️",
       "ex": "We drove back the day after the twentieth.",
       "exAr": "عدنا بالسيارة في اليوم التالي للعشرين."
      },
      {
       "en": "twenty-first",
       "ar": "الحادي والعشرون",
       "em": "📆",
       "ex": "We left the farm on the twenty-first of July.",
       "exAr": "غادرنا المزرعة في الحادي والعشرين من تمّوز."
      },
      {
       "en": "thirtieth",
       "ar": "الثلاثون",
       "em": "🔢",
       "ex": "Amy’s family went horse riding on the thirtieth.",
       "exAr": "ذهبت عائلة إيمي لركوب الخيل في الثلاثين."
      },
      {
       "en": "adventure",
       "ar": "مغامرة",
       "em": "🧭",
       "ex": "Amy had an adventure in England.",
       "exAr": "خاضت إيمي مغامرة في إنجلترا."
      },
      {
       "en": "burst",
       "ar": "ينفجر",
       "em": "🎈",
       "ex": "Two of the car wheels burst!",
       "exAr": "انفجر إطاران من إطارات السيارة!"
      },
      {
       "en": "chase",
       "ar": "يطارد",
       "em": "🐺",
       "ex": "A wolf was chasing the sheep.",
       "exAr": "كان ذئب يطارد الأغنام."
      },
      {
       "en": "turn over",
       "ar": "ينقلب",
       "em": "🛶",
       "ex": "The boat turned over.",
       "exAr": "انقلب القارب."
      },
      {
       "en": "when",
       "ar": "عندما",
       "em": "⏰",
       "ex": "We were riding when we lost our way.",
       "exAr": "كنّا نركب عندما ضللنا الطريق."
      }
     ],
     "reading": {
      "title": "Summer adventures",
      "paras": [
       {
        "en": "Omar’s family stayed at their aunt’s sheep farm from the fifteenth to the twenty-first of July. A wolf was chasing the sheep when they ran away.",
        "ar": "أقامت عائلة عمر في مزرعة أغنام عمّتهم من الخامس عشر إلى الحادي والعشرين من تمّوز. كان ذئب يطارد الأغنام عندما هربت."
       },
       {
        "en": "Two of the car wheels burst! The first burst on the day they were travelling to the farm, and the second on the day they left the farm.",
        "ar": "انفجر إطاران من إطارات السيارة! انفجر الأوّل يوم سفرهم إلى المزرعة والثاني يوم غادروا المزرعة."
       },
       {
        "en": "Omar was telling Ben about his biking holiday on the fourteenth of August. He went to Jericho and won a bike race. He was looking at his parents and sister when he fell off his bike. Everyone laughed.",
        "ar": "كان عمر يخبر بن عن عطلته في ركوب الدرّاجات في الرابع عشر من آب. ذهب إلى أريحا وفاز بسباق دراجات. كان ينظر إلى والديه وأخته عندما سقط عن دراجته. ضحك الجميع."
       },
       {
        "en": "Amy had an adventure on the thirteenth of August in England. They were going down the river when the boat turned over. Her shoes floated in the water!",
        "ar": "خاضت إيمي مغامرة في الثالث عشر من آب في إنجلترا. كانوا ينزلون في النهر عندما انقلب القارب. طفت حذاؤها على الماء!"
       },
       {
        "en": "Amy’s family went horse riding on the thirtieth of August. They were riding horses in England when they lost their way. The clever horses took them back to the farm.",
        "ar": "ذهبت عائلة إيمي لركوب الخيل في الثلاثين من آب. كانوا يركبون الخيل في إنجلترا عندما ضلّوا الطريق. فأعادتهم الخيول الذكيّة إلى المزرعة."
       }
      ],
      "questions": [
       {
        "q": "What was the wolf doing to the sheep?",
        "o": [
         "Chasing them",
         "Feeding them",
         "Washing them"
        ],
        "a": 0
       },
       {
        "q": "What burst on Omar’s family car?",
        "o": [
         "The door",
         "Two wheels",
         "The window"
        ],
        "a": 1
       },
       {
        "q": "Where did Omar win a bike race?",
        "o": [
         "In England",
         "At the farm",
         "In Jericho"
        ],
        "a": 2
       },
       {
        "q": "What turned over in the river?",
        "o": [
         "Amy’s boat",
         "Omar’s bike",
         "The car"
        ],
        "a": 0
       },
       {
        "q": "What took Amy’s family back to the farm?",
        "o": [
         "A taxi",
         "The clever horses",
         "A bus"
        ],
        "a": 1
       },
       {
        "tf": false,
        "q": "Omar’s family stayed at the farm for a month.",
        "why": "أقاموا من 15 إلى 21 تمّوز، أي حوالي ستة أيّام."
       }
      ]
     },
     "rules": [
      {
       "title": "Dates and ordinal numbers",
       "titleAr": "التواريخ والأعداد الترتيبية",
       "explain": "نستعمل <b>الأعداد الترتيبية</b> للتواريخ: <b>the thirteenth of August</b> (13 آب). نكتبها بالأرقام هكذا: 13th، 21st، 30th. ونقول <b>from the fifteenth to the twenty-first</b> للفترة.",
       "form": "the + ordinal + of + month",
       "examples": [
        {
         "en": "Amy had an adventure on **the thirteenth** of August.",
         "ar": "خاضت إيمي مغامرة في الثالث عشر من آب."
        },
        {
         "en": "They stayed from **the fifteenth** to **the twenty-first** of July.",
         "ar": "أقاموا من الخامس عشر إلى الحادي والعشرين من تمّوز."
        },
        {
         "en": "We went horse riding on **the thirtieth**.",
         "ar": "ذهبنا لركوب الخيل في الثلاثين."
        },
        {
         "en": "The day after the sixteenth is **the seventeenth**.",
         "ar": "اليوم التالي للسادس عشر هو السابع عشر."
        }
       ],
       "questions": [
        {
         "q": "The day after the nineteenth is the ___.",
         "o": [
          "eighteenth",
          "thirteenth",
          "twentieth"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "The day before the fifteenth is the ___. (14th)",
         "a": [
          "fourteenth"
         ]
        },
        {
         "q": "21st is written as ___.",
         "o": [
          "twenty-first",
          "twenty-one",
          "twentieth"
         ],
         "a": 0
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "My",
          "birthday",
          "is",
          "on",
          "the",
          "thirtieth",
          "of",
          "August."
         ]
        },
        {
         "tf": true,
         "q": "«Seventeenth» means 17th."
        }
       ]
      },
      {
       "title": "Past continuous with «when»",
       "titleAr": "الماضي المستمر مع when",
       "explain": "نستعمل <b>الماضي المستمر</b> (was / were + verb-ing) لحدث كان مستمرّاً، ونستعمل <b>when</b> مع الحدث القصير الذي قطعه (بالماضي البسيط): <b>I was riding my bike when I fell.</b>",
       "form": "was / were + verb-ing + when + past simple",
       "examples": [
        {
         "en": "Amy **was playing** in the boat **when** it turned over.",
         "ar": "كانت إيمي تلعب في القارب عندما انقلب."
        },
        {
         "en": "Omar **was riding** his bike **when** he fell off.",
         "ar": "كان عمر يركب دراجته عندما سقط عنها."
        },
        {
         "en": "We **were driving** to the farm **when** the wheel burst.",
         "ar": "كنّا نقود إلى المزرعة عندما انفجر الإطار."
        },
        {
         "en": "They **were hiking when** they saw baby birds.",
         "ar": "كانوا يتنزّهون سيراً عندما رأوا فراخ طيور."
        }
       ],
       "questions": [
        {
         "q": "Omar ___ his bike when he fell.",
         "o": [
          "rode",
          "was riding",
          "is riding"
         ],
         "a": 1
        },
        {
         "q": "We were driving ___ the wheel burst.",
         "o": [
          "but",
          "because",
          "when"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "The sheep ___ running when the wolf chased them. (be)",
         "a": [
          "were"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Amy",
          "was",
          "playing",
          "in",
          "the",
          "boat",
          "when",
          "it",
          "turned",
          "over."
         ]
        },
        {
         "q": "Choose the correct sentence:",
         "o": [
          "I was swimming when it rained.",
          "I was swim when it rained.",
          "I swimming when it rained."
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
         "thirteenth",
         "الثالث عشر"
        ],
        [
         "twentieth",
         "العشرون"
        ],
        [
         "thirtieth",
         "الثلاثون"
        ],
        [
         "seventeenth",
         "السابع عشر"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة burst؟",
       "o": [
        "ينقلب",
        "ينفجر",
        "يطارد"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Amy’s boat turned over in the river.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "A bear chased the sheep at the farm.",
       "why": "الذي طارد الأغنام هو ذئب (wolf).",
       "lv": "easy"
      },
      {
       "q": "«Adventure» means ___.",
       "o": [
        "a bad dream",
        "a long road",
        "an exciting experience"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "The wolf was ___ the sheep when they ran away. (chase)",
       "a": [
        "chasing"
       ],
       "lv": "medium"
      },
      {
       "q": "Omar was ___ in Jericho when he fell off his bike.",
       "o": [
        "riding",
        "rode",
        "ride"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "The",
        "boat",
        "turned",
        "over",
        "in",
        "the",
        "river."
       ],
       "lv": "medium"
      },
      {
       "q": "The day after the fourteenth is the ___.",
       "o": [
        "thirteenth",
        "fifteenth",
        "sixteenth"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "They stayed at the farm from the fifteenth ___ the twenty-first.",
       "a": [
        "to"
       ],
       "lv": "medium"
      },
      {
       "q": "Which sentence about a hike is correct?",
       "o": [
        "We hiking when we saw the birds.",
        "We hike when we saw the birds.",
        "We were hiking when we saw the birds."
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "The wheels ___ when the family were driving. (burst)",
       "a": [
        "burst"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Omar",
        "was",
        "riding",
        "his",
        "bike",
        "when",
        "he",
        "fell",
        "off."
       ],
       "lv": "hard"
      },
      {
       "q": "What do we call the 20th and 21st? 20th is ___ and 21st is ___.",
       "o": [
        "twentieth, twenty-first",
        "twenty, twenty-one",
        "twentieth, twenty-one"
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "In «We were driving when the wheel burst», the long action is «burst».",
       "why": "الحدث الطويل هو were driving، أمّا burst فهو الحدث القصير.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "4": {
   "title": "أفلام أحبّها",
   "titleEn": "Films I like",
   "lessons": [
    {
     "id": "4-1",
     "title": "Films I like",
     "titleAr": "أفلام أحبّها",
     "vocab": [
      {
       "en": "attack",
       "ar": "يهاجم",
       "em": "🐅",
       "ex": "The tiger attacked the young ox.",
       "exAr": "هاجم النمر الثور الصغير."
      },
      {
       "en": "diver",
       "ar": "غوّاص",
       "em": "🤿",
       "ex": "A dolphin rescued a diver.",
       "exAr": "أنقذ دلفين غوّاصاً."
      },
      {
       "en": "fight",
       "ar": "يتقاتل",
       "em": "🥊",
       "ex": "The big green fish were fighting.",
       "exAr": "كانت الأسماك الخضراء الكبيرة تتقاتل."
      },
      {
       "en": "funny",
       "ar": "مضحك",
       "em": "😂",
       "ex": "Amy told Rania about a funny cartoon.",
       "exAr": "حكت إيمي لرانيا عن رسم متحرّك مضحك."
      },
      {
       "en": "mouse",
       "ar": "فأر",
       "em": "🐭",
       "ex": "The mouse hid and watched.",
       "exAr": "اختبأ الفأر وراقب."
      },
      {
       "en": "noise",
       "ar": "ضجيج",
       "em": "🔊",
       "ex": "The noise made an angry man get up.",
       "exAr": "جعل الضجيج رجلاً غاضباً ينهض."
      },
      {
       "en": "other",
       "ar": "آخر",
       "em": "👥",
       "ex": "The ox was not near the other oxen.",
       "exAr": "لم يكن الثور قرب الثيران الأخرى."
      },
      {
       "en": "ox",
       "ar": "ثور",
       "em": "🐂",
       "ex": "The young ox was eating.",
       "exAr": "كان الثور الصغير يأكل."
      },
      {
       "en": "push",
       "ar": "يدفع",
       "em": "🫸",
       "ex": "The dolphin pushed the diver to his boat.",
       "exAr": "دفع الدلفين الغوّاص إلى قاربه."
      },
      {
       "en": "safe",
       "ar": "آمن",
       "em": "🛡️",
       "ex": "The dolphin kept the diver safe.",
       "exAr": "أبقى الدلفين الغوّاص بأمان."
      },
      {
       "en": "together",
       "ar": "معاً",
       "em": "👫",
       "ex": "Oxen need to stay together.",
       "exAr": "تحتاج الثيران إلى البقاء معاً."
      },
      {
       "en": "while",
       "ar": "بينما",
       "em": "⏱️",
       "ex": "The tiger attacked while the young ox was eating.",
       "exAr": "هاجم النمر بينما كان الثور الصغير يأكل."
      }
     ],
     "reading": {
      "title": "Films I like",
      "paras": [
       {
        "en": "Amy told Rania about a funny cartoon. A dog was chasing a cat and the cat was chasing a mouse. An angry man got up when he heard the noise and chased them all.",
        "ar": "حكت إيمي لرانيا عن رسم متحرّك مضحك. كان كلب يطارد قطّة وكانت القطّة تطارد فأراً. نهض رجل غاضب عندما سمع الضجيج وطاردهم جميعاً."
       },
       {
        "en": "Omar told Ben about a rescue film. A dolphin rescued a diver when he got tired and stopped swimming. The dolphin pushed the diver to his boat and kept him safe.",
        "ar": "حكى عمر لبن عن فيلم إنقاذ. أنقذ دلفين غوّاصاً حين تعب وتوقّف عن السباحة. دفع الدلفين الغوّاص إلى قاربه وأبقاه بأمان."
       },
       {
        "en": "Omar’s parents watched a film about tigers. The young ox was not near the other oxen. While the young ox was eating, the tiger attacked it.",
        "ar": "شاهد والدا عمر فيلماً عن النمور. لم يكن الثور الصغير قرب الثيران الأخرى. بينما كان الثور الصغير يأكل هاجمه النمر."
       },
       {
        "en": "Oxen need to stay together. Then they are safe. Amy said, ‘Oh no, poor ox!’",
        "ar": "تحتاج الثيران أن تبقى معاً فتكون بأمان. قالت إيمي: «يا إلهي، يا للثور المسكين!»"
       },
       {
        "en": "While the big green fish were fighting, the small orange fish took their food. It hid under a green plant while it was eating. ‘How clever!’ said Omar.",
        "ar": "بينما كانت الأسماك الخضراء الكبيرة تتقاتل أخذت السمكة البرتقالية الصغيرة طعامها. اختبأت تحت نبتة خضراء وهي تأكل. قال عمر: «يا للذكاء!»"
       }
      ],
      "questions": [
       {
        "q": "What was the dog chasing in the cartoon?",
        "o": [
         "A cat",
         "A mouse",
         "A man"
        ],
        "a": 0
       },
       {
        "q": "Who rescued the diver?",
        "o": [
         "A tiger",
         "A dolphin",
         "A fish"
        ],
        "a": 1
       },
       {
        "q": "What did the tiger attack?",
        "o": [
         "The diver",
         "The mouse",
         "The young ox"
        ],
        "a": 2
       },
       {
        "q": "How do oxen stay safe?",
        "o": [
         "They stay together.",
         "They run away.",
         "They swim."
        ],
        "a": 0
       },
       {
        "q": "What did the small orange fish take?",
        "o": [
         "A plant",
         "The big fish’s food",
         "A boat"
        ],
        "a": 1
       },
       {
        "tf": false,
        "q": "The dolphin pushed the diver away from his boat.",
        "why": "دفع الدلفين الغوّاص إلى قاربه وليس بعيداً عنه."
       }
      ]
     },
     "rules": [
      {
       "title": "Past continuous with «while»",
       "titleAr": "الماضي المستمر مع while",
       "explain": "نستعمل <b>while</b> (بينما) لنربط حدثين يجريان في الوقت نفسه، وفيهما غالباً الماضي المستمر: <b>The dog was chasing the cat while the cat was chasing the mouse.</b> ونضع فاصلة إن بدأنا الجملة بـ while.",
       "form": "clause + while + was/were + verb-ing",
       "examples": [
        {
         "en": "The dog chased the cat **while** the cat **was chasing** the mouse.",
         "ar": "طارد الكلب القطّة بينما كانت القطّة تطارد الفأر."
        },
        {
         "en": "The tiger attacked **while** the oxen **were eating**.",
         "ar": "هاجم النمر بينما كانت الثيران تأكل."
        },
        {
         "en": "The mouse hid **while** the dog **was chasing** the cat.",
         "ar": "اختبأ الفأر بينما كان الكلب يطارد القطّة."
        },
        {
         "en": "Other divers watched **while** the dolphin **was pushing** the diver.",
         "ar": "راقب غوّاصون آخرون بينما كان الدلفين يدفع الغوّاص."
        }
       ],
       "questions": [
        {
         "q": "The cat crashed into a tree ___ it was chasing the mouse.",
         "o": [
          "but",
          "or",
          "while"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "The tiger attacked the ox while the oxen ___ eating. (be)",
         "a": [
          "were"
         ]
        },
        {
         "q": "The fish hid while the green fish ___ fighting.",
         "o": [
          "were",
          "was",
          "is"
         ],
         "a": 0
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "The",
          "mouse",
          "watched",
          "while",
          "the",
          "dog",
          "was",
          "chasing",
          "the",
          "cat."
         ]
        },
        {
         "tf": true,
         "q": "«While» can join two actions that happen at the same time."
        }
       ]
      },
      {
       "title": "Questions in the past continuous",
       "titleAr": "أسئلة الماضي المستمر",
       "explain": "نسأل عمّا كان يحدث بـ<b>What were you doing?</b> و<b>Where were you going?</b> و<b>Who were you with?</b>. ونجيب: <b>I was playing a game.</b>",
       "form": "Wh-word + was/were + subject + verb-ing?",
       "examples": [
        {
         "en": "**What were** you **doing**?",
         "ar": "ماذا كنتَ تفعل؟"
        },
        {
         "en": "**Where were** you **going**?",
         "ar": "إلى أين كنتَ ذاهباً؟"
        },
        {
         "en": "**What were** you **watching**?",
         "ar": "ماذا كنتَ تشاهد؟"
        },
        {
         "en": "**Who were** you **with**?",
         "ar": "مع من كنتَ؟"
        }
       ],
       "questions": [
        {
         "q": "___ were you watching? We were watching a great film.",
         "o": [
          "Where",
          "What",
          "Who"
         ],
         "a": 1
        },
        {
         "q": "___ were you going? I was going to the cinema.",
         "o": [
          "What",
          "Why",
          "Where"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "What ___ you doing last night? (be)",
         "a": [
          "were"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "What",
          "were",
          "they",
          "doing?"
         ]
        },
        {
         "q": "How do you answer «What were you doing?»",
         "o": [
          "I was playing a game.",
          "I play a game.",
          "I will play a game."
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
         "diver",
         "غوّاص"
        ],
        [
         "mouse",
         "فأر"
        ],
        [
         "noise",
         "ضجيج"
        ],
        [
         "safe",
         "آمن"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة funny؟",
       "o": [
        "غاضب",
        "مضحك",
        "سريع"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "The tiger attacked the young ox.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "The mouse made a noise and the cat was sleeping.",
       "why": "القطّة كانت تطارد الفأر ولم تكن نائمة.",
       "lv": "easy"
      },
      {
       "q": "The plural of «ox» is ___.",
       "o": [
        "oxes",
        "oxs",
        "oxen"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "The orange fish took the food ___ the green fish were fighting.",
       "a": [
        "while"
       ],
       "lv": "medium"
      },
      {
       "q": "Which word means «يدفع»؟",
       "o": [
        "push",
        "attack",
        "fight"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "The",
        "dolphin",
        "pushed",
        "the",
        "diver",
        "to",
        "his",
        "boat."
       ],
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "The dog was ___ the cat. (chase)",
       "a": [
        "chasing"
       ],
       "lv": "medium"
      },
      {
       "q": "Why did the small orange fish hide?",
       "o": [
        "To fight",
        "To eat safely",
        "To sleep"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "q": "Which sentence about Amy’s parents is correct?",
       "o": [
        "Amy’s parents watched a film while she did her homework were.",
        "Amy’s parents watching a film while she doing her homework.",
        "Amy’s parents watched a film while she was doing her homework."
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "What ___ you doing when I called? (be)",
       "a": [
        "were"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "The",
        "oxen",
        "were",
        "safe",
        "while",
        "they",
        "stayed",
        "together."
       ],
       "lv": "hard"
      },
      {
       "q": "Which pair happens at the same time?",
       "o": [
        "The cat was chasing the mouse while the dog was chasing the cat.",
        "The cat ate and then the dog slept.",
        "The mouse hid yesterday."
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "tf": true,
       "q": "«While» is used with was / were + verb-ing in this unit.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "5": {
   "title": "طعام صحّي",
   "titleEn": "Healthy food",
   "lessons": [
    {
     "id": "5-1",
     "title": "Healthy food",
     "titleAr": "طعام صحّي",
     "vocab": [
      {
       "en": "advice",
       "ar": "نصيحة",
       "em": "💬",
       "ex": "That is good advice.",
       "exAr": "هذه نصيحة جيّدة."
      },
      {
       "en": "a little",
       "ar": "قليل من",
       "em": "🤏",
       "ex": "You should only eat a little ice-cream.",
       "exAr": "يجب أن تأكل القليل من البوظة فقط."
      },
      {
       "en": "because",
       "ar": "لأنّ",
       "em": "🧩",
       "ex": "Fried food is not healthy because it makes you fat.",
       "exAr": "الطعام المقلي غير صحّي لأنّه يسمّن."
      },
      {
       "en": "bottom",
       "ar": "القاعدة / الأسفل",
       "em": "⬇️",
       "ex": "The bottom of the pyramid shows foods you should always eat.",
       "exAr": "تُظهر قاعدة الهرم الأطعمة التي يجب أن تأكلها دائماً."
      },
      {
       "en": "burger",
       "ar": "برغر",
       "em": "🍔",
       "ex": "We shouldn’t buy fizzy drinks or burgers.",
       "exAr": "يجب ألّا نشتري مشروبات غازية أو برغر."
      },
      {
       "en": "fizzy drink",
       "ar": "مشروب غازي",
       "em": "🥤",
       "ex": "Fizzy drinks are very sweet.",
       "exAr": "المشروبات الغازية حلوة جدّاً."
      },
      {
       "en": "fried",
       "ar": "مقلي",
       "em": "🍟",
       "ex": "You shouldn’t eat lots of fried food.",
       "exAr": "يجب ألّا تأكل الكثير من الطعام المقلي."
      },
      {
       "en": "prefer",
       "ar": "يفضّل",
       "em": "⭐",
       "ex": "I prefer healthy food.",
       "exAr": "أفضّل الطعام الصحّي."
      },
      {
       "en": "food pyramid",
       "ar": "هرم الغذاء",
       "em": "🔺",
       "ex": "This is a food pyramid.",
       "exAr": "هذا هرم الغذاء."
      },
      {
       "en": "should",
       "ar": "ينبغي",
       "em": "☝️",
       "ex": "You should eat lots of fruit and vegetables.",
       "exAr": "ينبغي أن تأكل الكثير من الفواكه والخضار."
      },
      {
       "en": "soup",
       "ar": "شوربة",
       "em": "🍲",
       "ex": "Vegetable soup is good for you.",
       "exAr": "شوربة الخضار مفيدة لك."
      },
      {
       "en": "sweet",
       "ar": "حلو",
       "em": "🍬",
       "ex": "Ice-cream is very sweet.",
       "exAr": "البوظة حلوة جدّاً."
      },
      {
       "en": "top",
       "ar": "القمّة / الأعلى",
       "em": "⬆️",
       "ex": "The top of the pyramid shows foods you should eat sometimes.",
       "exAr": "تُظهر قمّة الهرم أطعمة يجب أن تأكلها أحياناً."
      }
     ],
     "reading": {
      "title": "Healthy food",
      "paras": [
       {
        "en": "Mr Ali’s class are talking about food. They can eat all the food, but they should only eat a little of some foods. That is good advice.",
        "ar": "يتحدّث صفّ السيّد علي عن الطعام. يستطيعون أكل كلّ الأطعمة لكن يجب أن يأكلوا القليل فقط من بعضها. هذه نصيحة جيّدة."
       },
       {
        "en": "Ben shows Amy a food pyramid. The top of the pyramid shows foods you should only eat sometimes. The bottom shows foods you should always eat.",
        "ar": "يُري بن إيمي هرم الغذاء. تُظهر قمّة الهرم أطعمة يجب أن تأكلها أحياناً فقط. وتُظهر القاعدة أطعمة يجب أن تأكلها دائماً."
       },
       {
        "en": "Amy asks, ‘Should I eat ice-cream?’ Ben says, ‘Yes, but only a little because it’s very sweet.’ Rania asks, ‘Why shouldn’t we eat lots of fried food?’ ‘Because fried food makes you fat. It’s not healthy.’",
        "ar": "تسأل إيمي: «هل يجب أن آكل البوظة؟» يقول بن: «نعم لكن قليلاً فقط لأنّها حلوة جدّاً.» تسأل رانيا: «لماذا يجب ألّا نأكل الكثير من الطعام المقلي؟» «لأنّ الطعام المقلي يسمّن. إنّه غير صحّي.»"
       },
       {
        "en": "Mr Ali says, ‘You should eat rice and meat because they make you strong.’ Mum thinks Rania and Omar should eat lots of fruit and vegetables because they are healthy.",
        "ar": "يقول السيّد علي: «يجب أن تأكلوا الأرز واللحم لأنّهما يجعلانكم أقوياء.» وتعتقد الأمّ أنّ على رانيا وعمر أن يأكلا الكثير من الفواكه والخضار لأنّها صحّية."
       },
       {
        "en": "The children shouldn’t drink fizzy drinks because they are very sweet. For the picnic they should take bread, vegetables, fruit, a little meat and lots of water.",
        "ar": "يجب ألّا يشرب الأولاد المشروبات الغازية لأنّها حلوة جدّاً. وللنزهة يجب أن يأخذوا الخبز والخضار والفواكه والقليل من اللحم والكثير من الماء."
       }
      ],
      "questions": [
       {
        "q": "What does the food pyramid show?",
        "o": [
         "The food you should eat",
         "The way to cook",
         "The weather"
        ],
        "a": 0
       },
       {
        "q": "Which foods are at the top of the pyramid?",
        "o": [
         "Foods you should always eat",
         "Foods you should eat sometimes",
         "Foods that are free"
        ],
        "a": 1
       },
       {
        "q": "Why should Amy only eat a little ice-cream?",
        "o": [
         "It is very cold.",
         "It is old.",
         "It is very sweet."
        ],
        "a": 2
       },
       {
        "q": "Why shouldn’t we eat lots of fried food?",
        "o": [
         "It makes you fat.",
         "It is too cold.",
         "It is not tasty."
        ],
        "a": 0
       },
       {
        "q": "Why does Mr Ali say rice and meat are good?",
        "o": [
         "They are sweet.",
         "They make you strong.",
         "They are cheap."
        ],
        "a": 1
       },
       {
        "tf": false,
        "q": "The children should buy fizzy drinks for the picnic.",
        "why": "يجب ألّا يشتروا مشروبات غازية لأنّها حلوة جدّاً."
       }
      ]
     },
     "rules": [
      {
       "title": "Should / shouldn’t",
       "titleAr": "should وshouldn’t",
       "explain": "نستعمل <b>should</b> لإعطاء نصيحة (يجب / ينبغي)، و<b>shouldn’t</b> لعكسها (لا ينبغي). بعدهما الفعل الأصلي بلا to: <b>You should eat fruit.</b> و<b>You shouldn’t drink fizzy drinks.</b>",
       "form": "Subject + should / shouldn’t + verb",
       "examples": [
        {
         "en": "You **should** eat lots of fruit.",
         "ar": "ينبغي أن تأكل الكثير من الفواكه."
        },
        {
         "en": "You **shouldn’t** eat lots of fried food.",
         "ar": "لا ينبغي أن تأكل الكثير من الطعام المقلي."
        },
        {
         "en": "**Should** I eat ice-cream?",
         "ar": "هل ينبغي أن آكل البوظة؟"
        },
        {
         "en": "We **should** take lots of water.",
         "ar": "ينبغي أن نأخذ الكثير من الماء."
        }
       ],
       "questions": [
        {
         "q": "You ___ eat lots of vegetables. They are healthy.",
         "o": [
          "shouldn’t",
          "shoulds",
          "should"
         ],
         "a": 2
        },
        {
         "q": "You ___ drink fizzy drinks. They are very sweet.",
         "o": [
          "shouldn’t",
          "should",
          "must to"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "Should I ___ vegetable soup? Yes, you should. (eat)",
         "a": [
          "eat"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "You",
          "should",
          "drink",
          "lots",
          "of",
          "water."
         ]
        },
        {
         "tf": false,
         "q": "After «should» we use «to» + verb.",
         "why": "بعد should نستعمل الفعل الأصلي مباشرة بلا to."
        }
       ]
      },
      {
       "title": "Giving a reason with «because»",
       "titleAr": "إعطاء سبب بـ because",
       "explain": "نستعمل <b>because</b> (لأنّ) لنذكر السبب: <b>You shouldn’t eat fried food because it makes you fat.</b> ونسأل عن السبب بـ<b>Why?</b>",
       "form": "Advice + because + reason",
       "examples": [
        {
         "en": "You should eat rice **because** it makes you strong.",
         "ar": "ينبغي أن تأكل الأرز لأنّه يجعلك قويّاً."
        },
        {
         "en": "We shouldn’t drink fizzy drinks **because** they are sweet.",
         "ar": "لا ينبغي أن نشرب المشروبات الغازية لأنّها حلوة."
        },
        {
         "en": "Rania prefers fruit **because** it is healthier.",
         "ar": "تفضّل رانيا الفاكهة لأنّها أصحّ."
        },
        {
         "en": "**Why** shouldn’t we eat lots of fried food?",
         "ar": "لماذا لا ينبغي أن نأكل الكثير من الطعام المقلي؟"
        }
       ],
       "questions": [
        {
         "q": "You should eat soup ___ it is healthy.",
         "o": [
          "but",
          "because",
          "while"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Why shouldn’t I eat lots of ice-cream? ___ it is very sweet.",
         "a": [
          "because",
          "Because"
         ]
        },
        {
         "q": "Which sentence gives a reason?",
         "o": [
          "I prefer fruit but healthy.",
          "Fruit I prefer and.",
          "I prefer fruit because it is healthy."
         ],
         "a": 2
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "We",
          "should",
          "eat",
          "fruit",
          "because",
          "it",
          "is",
          "healthy."
         ]
        },
        {
         "tf": true,
         "q": "«Because» is followed by the reason."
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
         "soup",
         "شوربة"
        ],
        [
         "burger",
         "برغر"
        ],
        [
         "sweet",
         "حلو"
        ],
        [
         "fried",
         "مقلي"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة prefer؟",
       "o": [
        "يفضّل",
        "ينظّف",
        "يطبخ"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "The top of the food pyramid shows foods to eat sometimes.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Fizzy drinks are not sweet.",
       "why": "المشروبات الغازية حلوة جدّاً.",
       "lv": "easy"
      },
      {
       "q": "The opposite of «top» is ___.",
       "o": [
        "sweet",
        "bottom",
        "fried"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "You should eat lots of fruit and ___. (healthy plants)",
       "a": [
        "vegetables"
       ],
       "lv": "medium"
      },
      {
       "q": "We use «should» to give ___.",
       "o": [
        "a reason",
        "a question",
        "advice"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "You",
        "should",
        "only",
        "eat",
        "a",
        "little",
        "ice-cream."
       ],
       "lv": "medium"
      },
      {
       "q": "Which food should you eat only a little of?",
       "o": [
        "Ice-cream",
        "Vegetable soup",
        "Water"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Rice and meat make you ___.",
       "a": [
        "strong"
       ],
       "lv": "medium"
      },
      {
       "q": "Which is good advice for a picnic?",
       "o": [
        "We should take lots of burgers.",
        "We should take bread, fruit and water.",
        "We shouldn’t take any water."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "You shouldn’t eat lots of fried food ___ it makes you fat.",
       "a": [
        "because"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Why",
        "shouldn’t",
        "we",
        "eat",
        "lots",
        "of",
        "fried",
        "food?"
       ],
       "lv": "hard"
      },
      {
       "q": "What is the correct question?",
       "o": [
        "Should I to eat rice and meat?",
        "I should eat rice and meat?",
        "Should I eat rice and meat?"
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "«A little» and «lots of» mean the same thing.",
       "why": "a little تعني قليلاً، وlots of تعني كثيراً.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "6": {
   "title": "أشجار الزيتون في فلسطين",
   "titleEn": "The olive trees of Palestine",
   "lessons": [
    {
     "id": "6-1",
     "title": "The olive trees of Palestine",
     "titleAr": "أشجار الزيتون في فلسطين",
     "vocab": [
      {
       "en": "dish",
       "ar": "طبق (طعام)",
       "em": "🍽️",
       "ex": "We use olive oil in many dishes.",
       "exAr": "نستعمل زيت الزيتون في أطباق كثيرة."
      },
      {
       "en": "harvest",
       "ar": "يقطف / حصاد",
       "em": "🧺",
       "ex": "You can harvest olives from old trees.",
       "exAr": "تستطيع قطف الزيتون من الأشجار القديمة."
      },
      {
       "en": "hundred",
       "ar": "مئة",
       "em": "💯",
       "ex": "Some trees are more than a hundred years old.",
       "exAr": "بعض الأشجار عمرها أكثر من مئة عام."
      },
      {
       "en": "love",
       "ar": "يحبّ جدّاً",
       "em": "❤️",
       "ex": "I’d love to help you.",
       "exAr": "يسعدني أن أساعدك."
      },
      {
       "en": "may",
       "ar": "هل يجوز",
       "em": "🙋",
       "ex": "May I try one?",
       "exAr": "هل يمكنني أن أجرّب واحدة؟"
      },
      {
       "en": "million",
       "ar": "مليون",
       "em": "🔢",
       "ex": "There are millions of olive trees in Palestine.",
       "exAr": "هناك ملايين أشجار الزيتون في فلسطين."
      },
      {
       "en": "north",
       "ar": "الشمال",
       "em": "🧭",
       "ex": "Lots of olive trees are in the north.",
       "exAr": "كثير من أشجار الزيتون في الشمال."
      },
      {
       "en": "oil",
       "ar": "زيت",
       "em": "🫒",
       "ex": "We make olive oil.",
       "exAr": "نصنع زيت الزيتون."
      },
      {
       "en": "soap",
       "ar": "صابون",
       "em": "🧼",
       "ex": "We make soap from olive oil.",
       "exAr": "نصنع الصابون من زيت الزيتون."
      },
      {
       "en": "thousand",
       "ar": "ألف",
       "em": "🔟",
       "ex": "Palestinians grew olives five thousand years ago.",
       "exAr": "زرع الفلسطينيون الزيتون قبل خمسة آلاف عام."
      },
      {
       "en": "useful",
       "ar": "مفيد",
       "em": "🛠️",
       "ex": "Olives are very useful.",
       "exAr": "الزيتون مفيد جدّاً."
      },
      {
       "en": "wise",
       "ar": "حكيم",
       "em": "🧓",
       "ex": "Grandfather is wise.",
       "exAr": "الجدّ حكيم."
      }
     ],
     "reading": {
      "title": "At the olive farm",
      "paras": [
       {
        "en": "Omar and Rania are visiting their grandfather’s olive farm. Some olive trees are very old but you can harvest olives from them.",
        "ar": "يزور عمر ورانيا مزرعة زيتون جدّهما. بعض أشجار الزيتون قديمة جدّاً لكنّك تستطيع قطف الزيتون منها."
       },
       {
        "en": "Rania asks, ‘Grandpa, how old are these trees?’ Grandpa says, ‘My grandfather planted some of these trees. They are more than 150 years old.’",
        "ar": "تسأل رانيا: «يا جدّي، كم عمر هذه الأشجار؟» يقول الجدّ: «زرع جدّي بعضها. عمرها أكثر من 150 عاماً.»"
       },
       {
        "en": "There are millions of olive trees in Palestine. Lots of them are in the north. Palestinians were growing olives here more than 5,000 years ago!",
        "ar": "هناك ملايين أشجار الزيتون في فلسطين. كثير منها في الشمال. كان الفلسطينيون يزرعون الزيتون هنا منذ أكثر من 5000 عام!"
       },
       {
        "en": "In the kitchen, Rania says, ‘There is olive oil in the fatoush. May I try one?’ Grandma says, ‘Of course, go ahead.’ Olives are very useful. We eat them and we make olive oil and soap.",
        "ar": "في المطبخ تقول رانيا: «يوجد زيت زيتون في الفتّوش. هل يمكنني أن أجرّب واحدة؟» تقول الجدّة: «طبعاً، تفضّلي.» الزيتون مفيد جدّاً. نأكله ونصنع منه زيت الزيتون والصابون."
       },
       {
        "en": "Omar’s grandfather is wise because he knows olives are very healthy. He says, ‘We collect the olives after we harvest them. Then we press the olives and get olive oil.’",
        "ar": "جدّ عمر حكيم لأنّه يعرف أنّ الزيتون صحّي جدّاً. يقول: «نجمع الزيتون بعد أن نقطفه. ثمّ نعصر الزيتون ونحصل على زيت الزيتون.»"
       }
      ],
      "questions": [
       {
        "q": "Where are Omar and Rania?",
        "o": [
         "On their grandfather’s olive farm",
         "At school",
         "At the market"
        ],
        "a": 0
       },
       {
        "q": "How old are some of the olive trees?",
        "o": [
         "Ten years old",
         "More than 150 years old",
         "Two years old"
        ],
        "a": 1
       },
       {
        "q": "Where are lots of the olive trees in Palestine?",
        "o": [
         "In the south",
         "In the sea",
         "In the north"
        ],
        "a": 2
       },
       {
        "q": "What can we make from olive oil?",
        "o": [
         "Soap",
         "Glass",
         "Paper"
        ],
        "a": 0
       },
       {
        "q": "What do farmers do after they harvest olives?",
        "o": [
         "They throw them away.",
         "They press them to get oil.",
         "They freeze them."
        ],
        "a": 1
       },
       {
        "tf": false,
        "q": "Palestinians started to grow olives only fifty years ago.",
        "why": "بدأ الفلسطينيون يزرعون الزيتون منذ أكثر من 5000 عام."
       }
      ]
     },
     "rules": [
      {
       "title": "Asking permission: may / can",
       "titleAr": "طلب الإذن بـ may وcan",
       "explain": "نستعمل <b>May I ...?</b> لنطلب الإذن بأدب، ونجيب <b>Yes, of course. / Yes, you may. / Go ahead.</b> ويمكن استعمال <b>Can I ...?</b> بين الأصدقاء.",
       "form": "May I + verb?",
       "examples": [
        {
         "en": "**May I** try one?",
         "ar": "هل يمكنني أن أجرّب واحدة؟"
        },
        {
         "en": "**May I** open the window, please?",
         "ar": "هل يمكنني أن أفتح النافذة من فضلك؟"
        },
        {
         "en": "**Can I** drink some water?",
         "ar": "هل يمكنني أن أشرب بعض الماء؟"
        },
        {
         "en": "Yes, **of course**. Go ahead.",
         "ar": "نعم طبعاً. تفضّل."
        }
       ],
       "questions": [
        {
         "q": "___ I try one? Yes, of course.",
         "o": [
          "Must",
          "Should",
          "May"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "May I ___ the window, please? (open)",
         "a": [
          "open"
         ]
        },
        {
         "q": "Which answer says yes?",
         "o": [
          "Yes, of course. Go ahead.",
          "No, thank you.",
          "I can’t."
         ],
         "a": 0
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "May",
          "I",
          "help",
          "you?"
         ]
        },
        {
         "tf": true,
         "q": "«May I» is a polite way to ask for permission."
        }
       ]
      },
      {
       "title": "Invitations and offers",
       "titleAr": "الدعوات وعروض المساعدة",
       "explain": "نقدّم دعوة بـ<b>Would you like to ...?</b> ونقبل بـ<b>Yes, I’d love to.</b>. ونعرض المساعدة بـ<b>May I help you?</b> ونقبل بـ<b>Yes, please.</b> أو <b>Yes, sure.</b>",
       "form": "Would you like to + verb?",
       "examples": [
        {
         "en": "**Would you like to** help me make soap?",
         "ar": "هل تودّين أن تساعديني في صنع الصابون؟"
        },
        {
         "en": "Yes, **I’d love to**!",
         "ar": "نعم، يسعدني ذلك!"
        },
        {
         "en": "**May I help** you?",
         "ar": "هل أستطيع مساعدتك؟"
        },
        {
         "en": "Yes, **please**.",
         "ar": "نعم من فضلك."
        }
       ],
       "questions": [
        {
         "q": "___ you like to play football after school?",
         "o": [
          "May",
          "Would",
          "Should"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Yes, I’d ___ to!",
         "a": [
          "love"
         ]
        },
        {
         "q": "You want to offer help. You say:",
         "o": [
          "Would you like me?",
          "Go away.",
          "May I help you?"
         ],
         "a": 2
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Would",
          "you",
          "like",
          "to",
          "help",
          "me?"
         ]
        },
        {
         "q": "«I’d love to» means ___.",
         "o": [
          "I would really like to",
          "I don’t want to",
          "I can’t"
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
         "soap",
         "صابون"
        ],
        [
         "oil",
         "زيت"
        ],
        [
         "north",
         "الشمال"
        ],
        [
         "useful",
         "مفيد"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة harvest؟",
       "o": [
        "يغسل",
        "يقطف الثمار",
        "يرسم"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "There are millions of olive trees in Palestine.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "You can’t make soap from olive oil.",
       "why": "نصنع الصابون من زيت الزيتون.",
       "lv": "easy"
      },
      {
       "q": "How many is a thousand?",
       "o": [
        "100",
        "1,000,000",
        "1,000"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "A ___ is 1,000,000.",
       "a": [
        "million"
       ],
       "lv": "medium"
      },
      {
       "q": "«May I help you?» Which is a good answer?",
       "o": [
        "Yes, please.",
        "No, I won’t.",
        "It is red."
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "We",
        "press",
        "the",
        "olives",
        "and",
        "get",
        "olive",
        "oil."
       ],
       "lv": "medium"
      },
      {
       "q": "Grandfather is wise because he ___.",
       "o": [
        "is old",
        "knows olives are healthy",
        "is tall"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "May I ___ one? (try)",
       "a": [
        "try"
       ],
       "lv": "medium"
      },
      {
       "q": "You want to invite a friend. What do you say?",
       "o": [
        "May you come house?",
        "Do you invite?",
        "Would you like to come to my house?"
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Palestinians were ___ olives here more than 5,000 years ago. (grow)",
       "a": [
        "growing"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Olive",
        "oil",
        "is",
        "used",
        "in",
        "many",
        "Palestinian",
        "dishes."
       ],
       "lv": "hard"
      },
      {
       "q": "Which sentence is polite?",
       "o": [
        "May I open the window, please?",
        "Open the window!",
        "I open window."
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "Most olive trees are in the south of Palestine.",
       "why": "معظم أشجار الزيتون في شمال فلسطين.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "7": {
   "title": "لافتات من حولنا",
   "titleEn": "Signs around us",
   "lessons": [
    {
     "id": "7-1",
     "title": "Signs around us",
     "titleAr": "لافتات من حولنا",
     "vocab": [
      {
       "en": "boil",
       "ar": "يغلي",
       "em": "♨️",
       "ex": "You boil the potatoes.",
       "exAr": "تسلق البطاطا."
      },
      {
       "en": "careful",
       "ar": "حذر",
       "em": "⚠️",
       "ex": "You must be careful, it gets very hot.",
       "exAr": "يجب أن تكون حذراً، فهو يصبح ساخناً جدّاً."
      },
      {
       "en": "fire",
       "ar": "نار",
       "em": "🔥",
       "ex": "You mustn’t make a fire here.",
       "exAr": "ممنوع إشعال النار هنا."
      },
      {
       "en": "garlic",
       "ar": "ثوم",
       "em": "🧄",
       "ex": "Add some onions and garlic.",
       "exAr": "أضف بعض البصل والثوم."
      },
      {
       "en": "grass",
       "ar": "عشب",
       "em": "🌱",
       "ex": "You must not walk on the grass.",
       "exAr": "ممنوع المشي على العشب."
      },
      {
       "en": "hungry",
       "ar": "جائع",
       "em": "😋",
       "ex": "Mmm, this smells good. I’m hungry.",
       "exAr": "ممم، رائحته طيّبة. أنا جائع."
      },
      {
       "en": "must",
       "ar": "يجب",
       "em": "❗",
       "ex": "You must wash your hands.",
       "exAr": "يجب أن تغسل يديك."
      },
      {
       "en": "pepper",
       "ar": "فلفل",
       "em": "🌶️",
       "ex": "You mustn’t add lots of salt and pepper.",
       "exAr": "يجب ألّا تضيف الكثير من الملح والفلفل."
      },
      {
       "en": "ready",
       "ar": "جاهز",
       "em": "✅",
       "ex": "They are getting the picnic ready.",
       "exAr": "يجهّزون النزهة."
      },
      {
       "en": "salt",
       "ar": "ملح",
       "em": "🧂",
       "ex": "Ben added lots of salt.",
       "exAr": "أضاف بن الكثير من الملح."
      },
      {
       "en": "sign",
       "ar": "لافتة",
       "em": "🪧",
       "ex": "That sign says you mustn’t pick the flowers.",
       "exAr": "تقول تلك اللافتة إنّه ممنوع قطف الزهور."
      },
      {
       "en": "smell",
       "ar": "رائحة / يشمّ",
       "em": "👃",
       "ex": "Mmm, this smells good.",
       "exAr": "ممم، رائحته طيّبة."
      },
      {
       "en": "stone",
       "ar": "حجر",
       "em": "🪨",
       "ex": "Rania, stop playing with stones.",
       "exAr": "يا رانيا، توقّفي عن اللعب بالحجارة."
      }
     ],
     "reading": {
      "title": "A picnic in the park",
      "paras": [
       {
        "en": "Ben’s mum is making a potato dish for the picnic. Ben is helping her in the kitchen. She says, ‘You boil the potatoes and add in some onions and garlic.’",
        "ar": "تصنع أمّ بن طبق بطاطا للنزهة. يساعدها بن في المطبخ. تقول: «تسلق البطاطا وتضيف بعض البصل والثوم.»"
       },
       {
        "en": "Ben wants to add salt and pepper. His mum says, ‘You mustn’t add lots of salt and pepper. It’s not healthy!’",
        "ar": "يريد بن أن يضيف الملح والفلفل. تقول أمّه: «يجب ألّا تضيف الكثير من الملح والفلفل. إنّه غير صحّي!»"
       },
       {
        "en": "Omar’s mum says, ‘You fry the chicken in a little olive oil. You must be careful, it gets very hot.’ Ben says, ‘Mmm, this smells good. I’m hungry.’",
        "ar": "تقول أمّ عمر: «تقلي الدجاج بقليل من زيت الزيتون. يجب أن تكوني حذرة فهو يصبح ساخناً جدّاً.» يقول بن: «ممم، رائحته طيّبة. أنا جائع.»"
       },
       {
        "en": "Rania, Amy and their mums are in the park. Rania says, ‘That sign says you mustn’t pick the flowers.’ Amy says, ‘That sign says you mustn’t ride your bike there.’",
        "ar": "رانيا وإيمي وأمّاهما في الحديقة. تقول رانيا: «تقول تلك اللافتة إنّه ممنوع قطف الزهور.» وتقول إيمي: «تقول تلك اللافتة إنّه ممنوع ركوب الدرّاجة هناك.»"
       },
       {
        "en": "Ben and Omar see signs: you must not walk on the grass and you must not make fires. Rania’s mum says, ‘Rania, stop playing with stones. You must wash your hands. Get ready for lunch!’",
        "ar": "يرى بن وعمر لافتات: ممنوع المشي على العشب وممنوع إشعال النار. تقول أمّ رانيا: «يا رانيا، توقّفي عن اللعب بالحجارة. يجب أن تغسلي يديك. استعدّي للغداء!»"
       }
      ],
      "questions": [
       {
        "q": "What is Ben helping his mum make?",
        "o": [
         "A potato dish",
         "A cake",
         "A fried chicken"
        ],
        "a": 0
       },
       {
        "q": "What did Ben want to add to the potatoes?",
        "o": [
         "Sugar",
         "Lots of salt and pepper",
         "Olive oil"
        ],
        "a": 1
       },
       {
        "q": "What does Omar’s mum say about the hot oil?",
        "o": [
         "You should run.",
         "It is cold.",
         "You must be careful."
        ],
        "a": 2
       },
       {
        "q": "What does the sign in the park say about flowers?",
        "o": [
         "You mustn’t pick them.",
         "You must pick them.",
         "You can sell them."
        ],
        "a": 0
       },
       {
        "q": "What must Rania do before lunch?",
        "o": [
         "Ride her bike",
         "Wash her hands",
         "Play with stones"
        ],
        "a": 1
       },
       {
        "tf": false,
        "q": "The signs say you must walk on the grass.",
        "why": "تقول اللافتات إنّه ممنوع المشي على العشب."
       }
      ]
     },
     "rules": [
      {
       "title": "Must / mustn’t",
       "titleAr": "must وmustn’t",
       "explain": "نستعمل <b>must</b> للشيء الواجب (يجب)، و<b>mustn’t</b> للشيء الممنوع (ممنوع). بعدهما الفعل الأصلي: <b>You must wash your hands.</b> <b>You mustn’t pick the flowers.</b> وتُكتب mustn’t بفاصلة عليا ’ بدل الحرف المحذوف.",
       "form": "Subject + must / mustn’t + verb",
       "examples": [
        {
         "en": "You **must** wash your hands.",
         "ar": "يجب أن تغسل يديك."
        },
        {
         "en": "You **must** be careful.",
         "ar": "يجب أن تكون حذراً."
        },
        {
         "en": "You **mustn’t** pick the flowers.",
         "ar": "ممنوع أن تقطف الزهور."
        },
        {
         "en": "You **mustn’t** make a fire here.",
         "ar": "ممنوع إشعال النار هنا."
        }
       ],
       "questions": [
        {
         "q": "You ___ walk on the grass. The sign says no.",
         "o": [
          "must",
          "should to",
          "mustn’t"
         ],
         "a": 2
        },
        {
         "q": "You ___ wash your hands before lunch.",
         "o": [
          "must",
          "mustn’t",
          "mustn"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "You ___ be careful with hot oil. (must)",
         "a": [
          "must"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "You",
          "mustn’t",
          "add",
          "lots",
          "of",
          "salt."
         ]
        },
        {
         "tf": true,
         "q": "«Mustn’t» means something is not allowed."
        }
       ]
      },
      {
       "title": "Polite requests with «could»",
       "titleAr": "الطلب بأدب بـ could",
       "explain": "نستعمل <b>Could you ... , please?</b> لنطلب من شخص أن يفعل شيئاً، و<b>Could I help, please?</b> لنعرض المساعدة. ونجيب <b>Yes, of course.</b>",
       "form": "Could you + verb, please?",
       "examples": [
        {
         "en": "**Could you** help me, please?",
         "ar": "هل يمكنك أن تساعدني من فضلك؟"
        },
        {
         "en": "**Could I** help, please?",
         "ar": "هل يمكنني أن أساعد من فضلك؟"
        },
        {
         "en": "**Could you** boil some water, please?",
         "ar": "هل يمكنك أن تغلي بعض الماء من فضلك؟"
        },
        {
         "en": "Yes, of course.",
         "ar": "نعم طبعاً."
        }
       ],
       "questions": [
        {
         "q": "___ you help me put the books on the shelf, please?",
         "o": [
          "Must",
          "Could",
          "Mustn’t"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Could you ___ some water, please? (boil)",
         "a": [
          "boil"
         ]
        },
        {
         "q": "A polite answer to a request is:",
         "o": [
          "No way!",
          "Go home.",
          "Yes, of course."
         ],
         "a": 2
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Could",
          "I",
          "help,",
          "please?"
         ]
        },
        {
         "q": "Which request is polite?",
         "o": [
          "Could you wash the dishes, please?",
          "Wash dishes now.",
          "Dishes you wash."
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
         "salt",
         "ملح"
        ],
        [
         "garlic",
         "ثوم"
        ],
        [
         "stone",
         "حجر"
        ],
        [
         "grass",
         "عشب"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة hungry؟",
       "o": [
        "متعب",
        "جائع",
        "حذر"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Ben’s mum made a potato dish.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "The sign says you must pick the flowers.",
       "why": "اللافتة تقول إنّه ممنوع قطف الزهور.",
       "lv": "easy"
      },
      {
       "q": "Which word means «لافتة»؟",
       "o": [
        "smell",
        "stone",
        "sign"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "You ___ the potatoes in hot water. (boil)",
       "a": [
        "boil"
       ],
       "lv": "medium"
      },
      {
       "q": "«Be careful» means ___.",
       "o": [
        "take care",
        "run fast",
        "be hungry"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "You",
        "must",
        "wash",
        "your",
        "hands."
       ],
       "lv": "medium"
      },
      {
       "q": "What does the dish smell like?",
       "o": [
        "It smells bad.",
        "It smells good.",
        "It has no smell."
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "You mustn’t make a ___ in the park.",
       "a": [
        "fire"
       ],
       "lv": "medium"
      },
      {
       "q": "Which sentence about bikes is correct?",
       "o": [
        "You mustn’t to ride your bike here.",
        "You mustn’t riding your bike here.",
        "You mustn’t ride your bike here."
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Get ___ for the picnic! (prepared)",
       "a": [
        "ready"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Could",
        "you",
        "help",
        "me",
        "put",
        "the",
        "books",
        "on",
        "the",
        "shelf?"
       ],
       "lv": "hard"
      },
      {
       "q": "What does «mustn’t» stand for?",
       "o": [
        "must not",
        "may not",
        "must to"
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "After «must» we use «to» + verb.",
       "why": "بعد must نستعمل الفعل الأصلي مباشرة بلا to.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "8": {
   "title": "من أين يأتي المطر؟",
   "titleEn": "Where does rain come from?",
   "lessons": [
    {
     "id": "8-1",
     "title": "Where does rain come from?",
     "titleAr": "من أين يأتي المطر؟",
     "vocab": [
      {
       "en": "above",
       "ar": "فوق",
       "em": "⬆️",
       "ex": "The sun is high above us.",
       "exAr": "الشمس عالية فوقنا."
      },
      {
       "en": "air",
       "ar": "هواء",
       "em": "🌬️",
       "ex": "Hot air rises.",
       "exAr": "الهواء الساخن يرتفع."
      },
      {
       "en": "become",
       "ar": "يصبح",
       "em": "🔄",
       "ex": "The clouds become heavy with water.",
       "exAr": "تصبح الغيوم ثقيلة بالماء."
      },
      {
       "en": "change",
       "ar": "يتحوّل / يتغيّر",
       "em": "🔁",
       "ex": "Water changes into vapour.",
       "exAr": "يتحوّل الماء إلى بخار."
      },
      {
       "en": "cloud",
       "ar": "غيمة",
       "em": "☁️",
       "ex": "The vapour makes clouds.",
       "exAr": "يصنع البخار الغيوم."
      },
      {
       "en": "correct",
       "ar": "صحيح",
       "em": "✔️",
       "ex": "You are correct, Rania!",
       "exAr": "أنتِ محقّة يا رانيا!"
      },
      {
       "en": "cycle",
       "ar": "دورة",
       "em": "🔄",
       "ex": "The water cycle shows us how we get rain.",
       "exAr": "تُظهر دورة الماء كيف نحصل على المطر."
      },
      {
       "en": "into",
       "ar": "إلى / يتحوّل إلى",
       "em": "➡️",
       "ex": "Water changes into vapour.",
       "exAr": "يتحوّل الماء إلى بخار."
      },
      {
       "en": "rain",
       "ar": "مطر",
       "em": "🌧️",
       "ex": "Rain comes from the clouds.",
       "exAr": "المطر يأتي من الغيوم."
      },
      {
       "en": "rise",
       "ar": "يرتفع",
       "em": "📈",
       "ex": "The hot vapour rises.",
       "exAr": "البخار الساخن يرتفع."
      },
      {
       "en": "sun",
       "ar": "شمس",
       "em": "☀️",
       "ex": "The sun makes the water hot.",
       "exAr": "الشمس تجعل الماء ساخناً."
      },
      {
       "en": "vapour",
       "ar": "بخار",
       "em": "💨",
       "ex": "The water changes into vapour.",
       "exAr": "يتحوّل الماء إلى بخار."
      }
     ],
     "reading": {
      "title": "The water cycle",
      "paras": [
       {
        "en": "Mr Ali asks the class about rain. He shows a picture of the water cycle. The children think rain comes from many places and they are correct.",
        "ar": "يسأل السيّد علي الصفّ عن المطر. ويُري صورة لدورة الماء. يظنّ الأولاد أنّ المطر يأتي من أماكن كثيرة وهم محقّون."
       },
       {
        "en": "The sun is very hot. The water in the sea becomes warm and some of it changes into vapour. The air becomes wet.",
        "ar": "الشمس حارّة جدّاً. يصبح ماء البحر دافئاً ويتحوّل جزء منه إلى بخار. ويصبح الهواء رطباً."
       },
       {
        "en": "The vapour is hot, so it rises into the air. Hot air rises. When the vapour is high above us, it cools and makes clouds.",
        "ar": "البخار ساخن فيرتفع في الهواء. الهواء الساخن يرتفع. وحين يصير البخار عالياً فوقنا يبرد ويصنع الغيوم."
       },
       {
        "en": "Mr Ali boils water. It changes into vapour and rises into the air. He holds a spoon above the hot vapour. The vapour touches the spoon, becomes water and falls.",
        "ar": "يغلي السيّد علي الماء. يتحوّل إلى بخار ويرتفع في الهواء. يمسك ملعقة فوق البخار الساخن. يلمس البخار الملعقة ويتحوّل إلى ماء ويسقط."
       },
       {
        "en": "The clouds get full of water and then it rains. Then the cycle starts again! Mr Ali says, ‘Fantastic! What clever children you are!’",
        "ar": "تمتلئ الغيوم بالماء ثمّ تمطر. ثمّ تبدأ الدورة من جديد! يقول السيّد علي: «رائع! يا لكم من أولاد أذكياء!»"
       }
      ],
      "questions": [
       {
        "q": "What does Mr Ali show the class?",
        "o": [
         "A picture of the water cycle",
         "A map",
         "A film"
        ],
        "a": 0
       },
       {
        "q": "What makes the sea water warm?",
        "o": [
         "The wind",
         "The sun",
         "The clouds"
        ],
        "a": 1
       },
       {
        "q": "What does hot vapour do?",
        "o": [
         "It falls into the sea.",
         "It freezes.",
         "It rises into the air."
        ],
        "a": 2
       },
       {
        "q": "What happens when the vapour touches the cold spoon?",
        "o": [
         "It changes into water.",
         "It disappears.",
         "It becomes soap."
        ],
        "a": 0
       },
       {
        "q": "When does it rain?",
        "o": [
         "When the sun is hot",
         "When the clouds are full of water",
         "When the wind stops"
        ],
        "a": 1
       },
       {
        "tf": false,
        "q": "Vapour is cold and heavy.",
        "why": "البخار ساخن ويرتفع إلى أعلى."
       }
      ]
     },
     "rules": [
      {
       "title": "Present simple for facts",
       "titleAr": "المضارع البسيط للحقائق",
       "explain": "نستعمل <b>المضارع البسيط</b> للحقائق العلمية التي تحدث دائماً: <b>Rain comes from the clouds.</b> ومع he / she / it والمفرد نضيف <b>-s</b> إلى الفعل: <b>rises, changes, falls</b>.",
       "form": "Subject + verb(s)",
       "examples": [
        {
         "en": "The sun **makes** the water hot.",
         "ar": "الشمس تجعل الماء ساخناً."
        },
        {
         "en": "Hot air **rises**.",
         "ar": "الهواء الساخن يرتفع."
        },
        {
         "en": "Water **changes** into vapour.",
         "ar": "يتحوّل الماء إلى بخار."
        },
        {
         "en": "Rain **comes** from the clouds.",
         "ar": "المطر يأتي من الغيوم."
        }
       ],
       "questions": [
        {
         "q": "The sun ___ the water hot.",
         "o": [
          "make",
          "making",
          "makes"
         ],
         "a": 2
        },
        {
         "q": "Hot vapour ___ into the air.",
         "o": [
          "rises",
          "rise",
          "rising"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "Water ___ into vapour when it is hot. (change)",
         "a": [
          "changes"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Rain",
          "comes",
          "from",
          "the",
          "clouds."
         ]
        },
        {
         "tf": true,
         "q": "With «it» in the present simple we add -s to the verb."
        }
       ]
      },
      {
       "title": "Sequence words",
       "titleAr": "كلمات الترتيب",
       "explain": "نستعمل <b>First, Then, Next, In the end</b> لنصف خطوات العمليّة بالترتيب: <b>First the sun makes the water hot. Then the vapour rises.</b> وبعد First أو Then نضع فاصلة أحياناً.",
       "form": "First, ... Then ... Next ... In the end ...",
       "examples": [
        {
         "en": "**First** the sun makes the water hot.",
         "ar": "أوّلاً تجعل الشمس الماء ساخناً."
        },
        {
         "en": "**Then** the hot vapour rises.",
         "ar": "ثمّ يرتفع البخار الساخن."
        },
        {
         "en": "**Next** it cools and becomes clouds.",
         "ar": "بعد ذلك يبرد ويصبح غيوماً."
        },
        {
         "en": "**In the end** the clouds get heavy and rain falls.",
         "ar": "في النهاية تثقل الغيوم ويسقط المطر."
        }
       ],
       "questions": [
        {
         "q": "___ the sun makes the water hot. This is the first step.",
         "o": [
          "In the end",
          "First",
          "Next"
         ],
         "a": 1
        },
        {
         "q": "___ the clouds get heavy and the rain falls. This is the last step.",
         "o": [
          "First",
          "Then",
          "In the end"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "First, then, ___, in the end. (the third word)",
         "a": [
          "next"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Then",
          "the",
          "hot",
          "vapour",
          "rises."
         ]
        },
        {
         "tf": true,
         "q": "«First» is used for the first step."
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
         "rain",
         "مطر"
        ],
        [
         "cloud",
         "غيمة"
        ],
        [
         "sun",
         "شمس"
        ],
        [
         "air",
         "هواء"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة vapour؟",
       "o": [
        "بخار",
        "غيمة",
        "مطر"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "The sun makes the water hot.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Rain comes from the ground.",
       "why": "المطر يأتي من الغيوم.",
       "lv": "easy"
      },
      {
       "q": "The opposite of «below» is ___.",
       "o": [
        "into",
        "above",
        "correct"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "The hot vapour ___ into the sky. (rise)",
       "a": [
        "rises"
       ],
       "lv": "medium"
      },
      {
       "q": "Which word means «يرتفع»؟",
       "o": [
        "change",
        "become",
        "rise"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "First",
        "the",
        "sun",
        "makes",
        "the",
        "water",
        "hot."
       ],
       "lv": "medium"
      },
      {
       "q": "What does Mr Ali hold above the hot vapour?",
       "o": [
        "A spoon",
        "A cup",
        "A book"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "The water ___ into vapour. (change)",
       "a": [
        "changes"
       ],
       "lv": "medium"
      },
      {
       "q": "Which is the correct order?",
       "o": [
        "Rain, sun, clouds, vapour",
        "Sun, vapour, clouds, rain",
        "Clouds, sun, rain, vapour"
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Hot air ___ and cool air falls. (rise)",
       "a": [
        "rises"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "In",
        "the",
        "end",
        "the",
        "clouds",
        "get",
        "heavy",
        "and",
        "it",
        "rains."
       ],
       "lv": "hard"
      },
      {
       "q": "«Water cycle» means ___.",
       "o": [
        "a bike for water",
        "a very big river",
        "how water moves from the sea to the sky and back"
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "Vapour changes into clouds when it is hot.",
       "why": "يتحوّل البخار إلى غيوم حين يبرد.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "9": {
   "title": "زيارة إلى البحر الميّت",
   "titleEn": "A visit to the Dead Sea",
   "lessons": [
    {
     "id": "9-1",
     "title": "A visit to the Dead Sea",
     "titleAr": "زيارة إلى البحر الميّت",
     "vocab": [
      {
       "en": "anywhere",
       "ar": "أيّ مكان",
       "em": "📍",
       "ex": "Have you ever been anywhere below sea level?",
       "exAr": "هل ذهبتَ من قبل إلى أيّ مكان تحت مستوى سطح البحر؟"
      },
      {
       "en": "below sea level",
       "ar": "تحت مستوى سطح البحر",
       "em": "⬇️",
       "ex": "The Dead Sea is 400 metres below sea level.",
       "exAr": "البحر الميّت على عمق 400 متر تحت مستوى سطح البحر."
      },
      {
       "en": "desert",
       "ar": "صحراء",
       "em": "🏜️",
       "ex": "There are many desert animals near the Dead Sea.",
       "exAr": "هناك حيوانات صحراويّة كثيرة قرب البحر الميّت."
      },
      {
       "en": "ever",
       "ar": "في أيّ وقت / من قبل",
       "em": "❓",
       "ex": "Have you ever been to the Dead Sea?",
       "exAr": "هل زرتَ البحر الميّت من قبل؟"
      },
      {
       "en": "gazelle",
       "ar": "غزال",
       "em": "🦌",
       "ex": "I’ve seen a jerboa and a gazelle.",
       "exAr": "رأيت يربوعاً وغزالاً."
      },
      {
       "en": "jerboa",
       "ar": "يربوع",
       "em": "🐭",
       "ex": "A jerboa is a desert animal.",
       "exAr": "اليربوع حيوان صحراويّ."
      },
      {
       "en": "man",
       "ar": "رجل",
       "em": "👨",
       "ex": "The man is floating and reading a newspaper.",
       "exAr": "الرجل يطفو ويقرأ صحيفة."
      },
      {
       "en": "mud",
       "ar": "طين",
       "em": "🟤",
       "ex": "People put black mud on their bodies.",
       "exAr": "يضع الناس الطين الأسود على أجسادهم."
      },
      {
       "en": "oasis",
       "ar": "واحة",
       "em": "🌴",
       "ex": "Palm trees grow in an oasis.",
       "exAr": "تنمو أشجار النخيل في الواحة."
      },
      {
       "en": "palm tree",
       "ar": "نخلة",
       "em": "🌴",
       "ex": "Palm trees grow where water comes from a spring.",
       "exAr": "تنمو النخيل حيث يأتي الماء من نبع."
      },
      {
       "en": "rock",
       "ar": "صخرة",
       "em": "🪨",
       "ex": "Some plants can grow between the rocks.",
       "exAr": "تستطيع بعض النباتات أن تنمو بين الصخور."
      },
      {
       "en": "salty",
       "ar": "مالح",
       "em": "🧂",
       "ex": "The water is very salty.",
       "exAr": "الماء مالح جدّاً."
      },
      {
       "en": "skin",
       "ar": "جلد / بشرة",
       "em": "🖐️",
       "ex": "The mud makes your skin feel great.",
       "exAr": "الطين يجعل بشرتك تشعر بالراحة."
      },
      {
       "en": "spring",
       "ar": "نبع",
       "em": "💧",
       "ex": "The water in an oasis comes from a spring.",
       "exAr": "الماء في الواحة يأتي من نبع."
      }
     ],
     "reading": {
      "title": "The Dead Sea",
      "paras": [
       {
        "en": "Amy, Rania and Ben are looking at pictures of the Dead Sea. Rania visited the Dead Sea two years ago. The man in the picture is floating and reading a newspaper!",
        "ar": "تنظر إيمي ورانيا وبن إلى صور البحر الميّت. زارت رانيا البحر الميّت قبل عامين. الرجل في الصورة يطفو ويقرأ صحيفة!"
       },
       {
        "en": "The Dead Sea is 400 metres below sea level. The water is very salty. There are no fish or plants in this sea.",
        "ar": "البحر الميّت على عمق 400 متر تحت مستوى سطح البحر. الماء مالح جدّاً. لا توجد أسماك أو نباتات في هذا البحر."
       },
       {
        "en": "Amy and Rania are looking at photos of people with black mud on their bodies. The mud is a medicine for your skin. It makes your skin feel great.",
        "ar": "تنظر إيمي ورانيا إلى صور لأشخاص عليهم طين أسود على أجسادهم. الطين دواء لبشرتك ويجعلها تشعر بالراحة."
       },
       {
        "en": "Palm trees grow in an oasis because water comes from a spring. Some plants can grow between the rocks in the desert.",
        "ar": "تنمو النخيل في الواحة لأنّ الماء يأتي من نبع. وتستطيع بعض النباتات أن تنمو بين الصخور في الصحراء."
       },
       {
        "en": "There are many desert animals near the Dead Sea. Omar has seen a jerboa and a gazelle. Rania asks, ‘Have you ever put Dead Sea mud on your body?’",
        "ar": "هناك حيوانات صحراويّة كثيرة قرب البحر الميّت. رأى عمر يربوعاً وغزالاً. تسأل رانيا: «هل وضعتَ من قبل طين البحر الميّت على جسمك؟»"
       }
      ],
      "questions": [
       {
        "q": "How far below sea level is the Dead Sea?",
        "o": [
         "400 metres",
         "40 metres",
         "4 metres"
        ],
        "a": 0
       },
       {
        "q": "What can you do in the Dead Sea?",
        "o": [
         "Catch fish",
         "Float and read a newspaper",
         "Grow plants"
        ],
        "a": 1
       },
       {
        "q": "Why do people put mud on their skin?",
        "o": [
         "It is cold.",
         "It is sweet.",
         "It is a medicine for the skin."
        ],
        "a": 2
       },
       {
        "q": "Where does the water of an oasis come from?",
        "o": [
         "A spring",
         "The sea",
         "The rain only"
        ],
        "a": 0
       },
       {
        "q": "Which desert animals has Omar seen?",
        "o": [
         "A tiger and a lion",
         "A jerboa and a gazelle",
         "A dolphin and a fish"
        ],
        "a": 1
       },
       {
        "tf": false,
        "q": "There are lots of fish in the Dead Sea.",
        "why": "لا توجد أسماك ولا نباتات في البحر الميّت لأنّ ماءه مالح جدّاً."
       }
      ]
     },
     "rules": [
      {
       "title": "Present perfect with «ever»",
       "titleAr": "المضارع التامّ مع ever",
       "explain": "نستعمل <b>Have you ever + past participle?</b> لنسأل عن تجربة حدثت في حياتنا (لم نذكر وقتها). الجواب: <b>Yes, I have.</b> أو <b>No, I haven’t.</b> وفي المفرد الغائب نستعمل <b>Has he / she ever ...?</b>",
       "form": "Have / Has + subject + ever + past participle?",
       "examples": [
        {
         "en": "**Have you ever been** to the Dead Sea?",
         "ar": "هل ذهبتَ من قبل إلى البحر الميّت؟"
        },
        {
         "en": "**Have you ever floated** in the sea?",
         "ar": "هل طفوتَ من قبل في البحر؟"
        },
        {
         "en": "**Has she ever seen** a jerboa?",
         "ar": "هل رأت يوماً يربوعاً؟"
        },
        {
         "en": "Yes, I **have**. / No, I **haven’t**.",
         "ar": "نعم. / لا."
        }
       ],
       "questions": [
        {
         "q": "Have you ___ been to the Dead Sea?",
         "o": [
          "never",
          "yet to",
          "ever"
         ],
         "a": 2
        },
        {
         "q": "Have you ever ___ a gazelle?",
         "o": [
          "seen",
          "saw",
          "see"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "Has Huda ever ___ a camel? (ride → ridden)",
         "a": [
          "ridden"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Have",
          "you",
          "ever",
          "floated",
          "in",
          "the",
          "sea?"
         ]
        },
        {
         "q": "A short answer for «Have you ever seen a jerboa?» is ___.",
         "o": [
          "Yes, I did.",
          "Yes, I have.",
          "Yes, I am."
         ],
         "a": 1
        }
       ]
      },
      {
       "title": "Past participles",
       "titleAr": "التصريف الثالث (past participle)",
       "explain": "نكوّن المضارع التامّ بـ <b>have / has + past participle</b>. المنتظم نضيف ed: <b>float → floated</b>. والشاذّ يتغيّر: <b>be → been</b>، <b>see → seen</b>، <b>eat → eaten</b>، <b>drink → drunk</b>، <b>fly → flown</b>، <b>fall → fallen</b>.",
       "form": "have / has + past participle",
       "examples": [
        {
         "en": "I **have been** to the Dead Sea.",
         "ar": "لقد ذهبتُ إلى البحر الميّت."
        },
        {
         "en": "She **has seen** a jerboa.",
         "ar": "لقد رأت يربوعاً."
        },
        {
         "en": "They **have drunk** water from a spring.",
         "ar": "لقد شربوا ماءً من نبع."
        },
        {
         "en": "He **has fallen** off a bike.",
         "ar": "لقد سقط عن دراجة."
        }
       ],
       "questions": [
        {
         "q": "The past participle of «see» is ___.",
         "o": [
          "saw",
          "seed",
          "seen"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "The past participle of «drink» is ___.",
         "a": [
          "drunk"
         ]
        },
        {
         "q": "I have ___ a camel.",
         "o": [
          "ridden",
          "rode",
          "ride"
         ],
         "a": 0
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "She",
          "has",
          "seen",
          "a",
          "jerboa."
         ]
        },
        {
         "tf": true,
         "q": "The past participle of «float» is «floated»."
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
         "desert",
         "صحراء"
        ],
        [
         "mud",
         "طين"
        ],
        [
         "salty",
         "مالح"
        ],
        [
         "skin",
         "جلد"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة oasis؟",
       "o": [
        "نبع",
        "واحة",
        "صخرة"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "The Dead Sea is below sea level.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Palm trees grow in the sea.",
       "why": "تنمو النخيل في الواحة حيث الماء من نبع.",
       "lv": "easy"
      },
      {
       "q": "A jerboa is a ___.",
       "o": [
        "fish",
        "bird",
        "desert animal"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "Have you ever ___ to the Dead Sea? (be → been)",
       "a": [
        "been"
       ],
       "lv": "medium"
      },
      {
       "q": "What do people use as medicine for their skin?",
       "o": [
        "Dead Sea mud",
        "Olive oil",
        "Sand"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "The",
        "Dead",
        "Sea",
        "is",
        "very",
        "salty."
       ],
       "lv": "medium"
      },
      {
       "q": "Which word means «نبع»؟",
       "o": [
        "rock",
        "spring",
        "skin"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Some plants can grow between the ___ in the desert.",
       "a": [
        "rocks"
       ],
       "lv": "medium"
      },
      {
       "q": "Which question is correct?",
       "o": [
        "Has she ever saw a gazelle?",
        "Have she ever seen a gazelle?",
        "Has she ever seen a gazelle?"
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Rania has ___ the Dead Sea. (visit)",
       "a": [
        "visited"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Have",
        "you",
        "ever",
        "put",
        "mud",
        "on",
        "your",
        "skin?"
       ],
       "lv": "hard"
      },
      {
       "q": "What is «anywhere» in Arabic?",
       "o": [
        "أيّ مكان",
        "لا مكان",
        "هناك"
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "«Have you ever…?» asks about a definite time yesterday.",
       "why": "هذا السؤال عن تجربة عامّة في الحياة ولا يحدّد وقتاً.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "10": {
   "title": "أشياء مثيرة نفعلها",
   "titleEn": "Exciting things to do",
   "lessons": [
    {
     "id": "10-1",
     "title": "Exciting things to do",
     "titleAr": "أشياء مثيرة نفعلها",
     "vocab": [
      {
       "en": "bat",
       "ar": "خفّاش",
       "em": "🦇",
       "ex": "I’ve seen bats flying out of a cave at night.",
       "exAr": "رأيت خفافيش تطير من كهف ليلاً."
      },
      {
       "en": "cave",
       "ar": "كهف",
       "em": "🕳️",
       "ex": "The bats flew out of a cave.",
       "exAr": "طارت الخفافيش من كهف."
      },
      {
       "en": "coral",
       "ar": "مرجان",
       "em": "🪸",
       "ex": "I’ve swum under the water and I’ve seen coral!",
       "exAr": "سبحتُ تحت الماء ورأيت المرجان!"
      },
      {
       "en": "flippers",
       "ar": "زعانف سباحة",
       "em": "🦶",
       "ex": "Have you ever used goggles and flippers?",
       "exAr": "هل استعملتَ من قبل نظّارات وزعانف سباحة؟"
      },
      {
       "en": "goggles",
       "ar": "نظّارات سباحة",
       "em": "🥽",
       "ex": "I’ve never used goggles.",
       "exAr": "لم أستعمل نظّارات السباحة قطّ."
      },
      {
       "en": "hedgehog",
       "ar": "قنفذ",
       "em": "🦔",
       "ex": "I saw wild cats and a hedgehog.",
       "exAr": "رأيت قططاً برّية وقنفذاً."
      },
      {
       "en": "never",
       "ar": "أبداً",
       "em": "🚫",
       "ex": "No, I’ve never used flippers.",
       "exAr": "لا، لم أستعمل الزعانف أبداً."
      },
      {
       "en": "sail",
       "ar": "يبحر",
       "em": "⛵",
       "ex": "I sailed in a boat at summer camp.",
       "exAr": "أبحرتُ في قارب في المخيّم الصيفي."
      },
      {
       "en": "star",
       "ar": "نجمة",
       "em": "⭐",
       "ex": "Have you ever slept under the stars?",
       "exAr": "هل نمتَ يوماً تحت النجوم؟"
      },
      {
       "en": "sunrise",
       "ar": "شروق الشمس",
       "em": "🌅",
       "ex": "Have you ever got up at sunrise?",
       "exAr": "هل استيقظتَ يوماً عند شروق الشمس؟"
      },
      {
       "en": "sunset",
       "ar": "غروب الشمس",
       "em": "🌇",
       "ex": "I’ve seen a beautiful sunset.",
       "exAr": "رأيت غروباً جميلاً."
      },
      {
       "en": "wild cat",
       "ar": "قطّ برّي",
       "em": "🐈",
       "ex": "We saw wild cats while camping.",
       "exAr": "رأينا قططاً برّية أثناء التخييم."
      }
     ],
     "reading": {
      "title": "Have you ever...?",
      "paras": [
       {
        "en": "Omar and Ben are talking about things they have done. Omar asks, ‘Have you ever ridden a camel?’ Ben says, ‘Yes, of course! In Jericho. I love riding camels.’",
        "ar": "يتحدّث عمر وبن عمّا فعلاه. يسأل عمر: «هل ركبتَ جملاً من قبل؟» يقول بن: «نعم طبعاً! في أريحا. أحبّ ركوب الجمال.»"
       },
       {
        "en": "Ben asks, ‘Have you ever used goggles and flippers?’ Omar says, ‘No, I’ve never used goggles and flippers. But I’ve swum under the water and I’ve seen coral!’",
        "ar": "يسأل بن: «هل استعملتَ نظّارات وزعانف سباحة؟» يقول عمر: «لا، لم أستعملها أبداً. لكنّي سبحتُ تحت الماء ورأيت المرجان!»"
       },
       {
        "en": "Rania and Amy are talking too. Amy says, ‘I sailed in a boat at summer camp last year.’ Rania says, ‘I’ve never sailed, but I’ve seen a beautiful sunset.’",
        "ar": "رانيا وإيمي تتحدّثان أيضاً. تقول إيمي: «أبحرتُ في قارب في المخيّم الصيفي العام الماضي.» تقول رانيا: «لم أبحر قطّ لكنّي رأيت غروباً جميلاً.»"
       },
       {
        "en": "Mr Ali talks to his class about desert animals in Palestine. A boy says, ‘I saw wild cats and a hedgehog while camping.’ Another boy says, ‘I’ve seen bats flying out of a cave at night.’",
        "ar": "يتحدّث السيّد علي إلى صفّه عن حيوانات الصحراء في فلسطين. يقول ولد: «رأيت قططاً برّية وقنفذاً أثناء التخييم.» ويقول آخر: «رأيت خفافيش تطير من كهف ليلاً.»"
       },
       {
        "en": "Omar and Ben’s dads talk about what they did when they were young. ‘Have you ever camped at the Dead Sea?’ ‘Yes! Have you ever slept under the stars?’ ‘Yes, and it’s cool at sunrise.’",
        "ar": "يتحدّث والدا عمر وبن عمّا فعلاه حين كانا صغيرين. «هل خيّمتَ عند البحر الميّت؟» «نعم! وهل نمتَ تحت النجوم؟» «نعم، والجوّ لطيف عند الشروق.»"
       }
      ],
      "questions": [
       {
        "q": "Where has Ben ridden a camel?",
        "o": [
         "In Jericho",
         "At the beach",
         "In England"
        ],
        "a": 0
       },
       {
        "q": "What has Omar seen under the water?",
        "o": [
         "A car",
         "Coral",
         "A tree"
        ],
        "a": 1
       },
       {
        "q": "What did Amy do at summer camp last year?",
        "o": [
         "Rode a horse",
         "Flew a kite",
         "Sailed in a boat"
        ],
        "a": 2
       },
       {
        "q": "What did the boy see flying out of a cave?",
        "o": [
         "Bats",
         "Birds",
         "Planes"
        ],
        "a": 0
       },
       {
        "q": "When is it cool at the Dead Sea, says the dad?",
        "o": [
         "At noon",
         "At sunrise",
         "At midnight"
        ],
        "a": 1
       },
       {
        "tf": false,
        "q": "Omar has used goggles and flippers many times.",
        "why": "عمر لم يستعمل النظّارات والزعانف أبداً (never)."
       }
      ]
     },
     "rules": [
      {
       "title": "Present perfect with «never»",
       "titleAr": "المضارع التامّ مع never",
       "explain": "نستعمل <b>never</b> (أبداً) مع have / has لنقول إنّنا لم نفعل شيئاً في حياتنا: <b>I’ve never used flippers.</b> ولا نستعمل not مع never. و<b>I’ve = I have</b> و<b>he’s = he has</b>.",
       "form": "Subject + have / has + never + past participle",
       "examples": [
        {
         "en": "I’**ve never** used goggles.",
         "ar": "لم أستعمل نظّارات السباحة أبداً."
        },
        {
         "en": "Omar **has never** ridden a camel.",
         "ar": "عمر لم يركب جملاً قطّ."
        },
        {
         "en": "They’**ve never** seen a hedgehog.",
         "ar": "لم يروا قنفذاً قطّ."
        },
        {
         "en": "Ben **has never** seen desert animals.",
         "ar": "بن لم يرَ حيوانات صحراء قطّ."
        }
       ],
       "questions": [
        {
         "q": "I have ___ sailed in a boat. This is my first time.",
         "o": [
          "ever",
          "always",
          "never"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "Omar has ___ used flippers. (never)",
         "a": [
          "never"
         ]
        },
        {
         "q": "We have never ___ a wild cat.",
         "o": [
          "seen",
          "saw",
          "see"
         ],
         "a": 0
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "I",
          "have",
          "never",
          "ridden",
          "a",
          "horse."
         ]
        },
        {
         "tf": false,
         "q": "We use «not» together with «never».",
         "why": "لا نستعمل not مع never لأنّ never نفي بحدّ ذاتها."
        }
       ]
      },
      {
       "title": "Ever and never in short answers",
       "titleAr": "ever وnever في الأسئلة والأجوبة",
       "explain": "نسأل بـ<b>ever</b>: <b>Has Ben ever sailed in a boat?</b> ونجيب <b>Yes, he has.</b> أو <b>No, he hasn’t. He has never sailed.</b> وندمج الجواب بالاختصار: <b>I’ve</b>، <b>he’s</b>، <b>they’ve</b>.",
       "form": "Have / Has + subject + ever + past participle?",
       "examples": [
        {
         "en": "**Has Ben ever sailed** in a boat?",
         "ar": "هل أبحر بن يوماً في قارب؟"
        },
        {
         "en": "Yes, **he has**.",
         "ar": "نعم."
        },
        {
         "en": "**Have you ever seen** bats?",
         "ar": "هل رأيتَ خفافيش يوماً؟"
        },
        {
         "en": "No, **I haven’t**. I’ve never seen bats.",
         "ar": "لا. لم أرَ خفافيش قطّ."
        }
       ],
       "questions": [
        {
         "q": "___ Omar ever used goggles?",
         "o": [
          "Have",
          "Has",
          "Is"
         ],
         "a": 1
        },
        {
         "q": "Have they ever camped? Yes, they ___.",
         "o": [
          "has",
          "did",
          "have"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "Have you ever slept under the stars? No, I ___.",
         "a": [
          "haven’t"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Has",
          "Ben",
          "ever",
          "sailed",
          "in",
          "a",
          "boat?"
         ]
        },
        {
         "q": "«I’ve» is short for ___.",
         "o": [
          "I have",
          "I has",
          "I am"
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
         "coral",
         "مرجان"
        ],
        [
         "cave",
         "كهف"
        ],
        [
         "star",
         "نجمة"
        ],
        [
         "sunset",
         "غروب الشمس"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة never؟",
       "o": [
        "دائماً",
        "أبداً",
        "أحياناً"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Ben has ridden a camel in Jericho.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Omar has used flippers and goggles.",
       "why": "عمر لم يستعملها أبداً.",
       "lv": "easy"
      },
      {
       "q": "Which word means «شروق الشمس»؟",
       "o": [
        "sunset",
        "star",
        "sunrise"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "Bats fly out of a ___ at night.",
       "a": [
        "cave"
       ],
       "lv": "medium"
      },
      {
       "q": "You wear ___ on your feet to swim fast.",
       "o": [
        "flippers",
        "goggles",
        "stars"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "I",
        "have",
        "never",
        "used",
        "goggles",
        "and",
        "flippers."
       ],
       "lv": "medium"
      },
      {
       "q": "Who sailed in a boat at summer camp?",
       "o": [
        "Rania",
        "Amy",
        "Omar"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Have you ever ___ under the stars? (sleep → slept)",
       "a": [
        "slept"
       ],
       "lv": "medium"
      },
      {
       "q": "Which sentence about Ben and desert animals is correct?",
       "o": [
        "Ben has never saw desert animals.",
        "Ben never has seen not desert animals.",
        "Ben has never seen desert animals."
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Has Ben ever ___ in a boat? (sail → sailed)",
       "a": [
        "sailed"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "They",
        "have",
        "seen",
        "wild",
        "cats",
        "and",
        "a",
        "hedgehog."
       ],
       "lv": "hard"
      },
      {
       "q": "«I’ve never worn a coat» means ___.",
       "o": [
        "I haven’t worn a coat in my life",
        "I always wear a coat",
        "I wore a coat yesterday"
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "tf": true,
       "q": "«Has he ever sailed?» can be answered with «Yes, he has.»",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "11": {
   "title": "في العيادة",
   "titleEn": "At the clinic",
   "lessons": [
    {
     "id": "11-1",
     "title": "At the clinic",
     "titleAr": "في العيادة",
     "vocab": [
      {
       "en": "backache",
       "ar": "ألم في الظهر",
       "em": "🦴",
       "ex": "I’ve a backache too.",
       "exAr": "عندي ألم في الظهر أيضاً."
      },
      {
       "en": "bug",
       "ar": "فيروس / عدوى",
       "em": "🦠",
       "ex": "There’s a flu bug going around.",
       "exAr": "هناك عدوى إنفلونزا منتشرة."
      },
      {
       "en": "cold",
       "ar": "زكام",
       "em": "🤧",
       "ex": "I think they both have colds.",
       "exAr": "أظنّ أنّ كليهما مصاب بالزكام."
      },
      {
       "en": "cough",
       "ar": "يسعل",
       "em": "😷",
       "ex": "Amy was coughing all day yesterday.",
       "exAr": "كانت إيمي تسعل طوال أمس."
      },
      {
       "en": "earache",
       "ar": "ألم في الأذن",
       "em": "👂",
       "ex": "I have an earache.",
       "exAr": "عندي ألم في الأذن."
      },
      {
       "en": "fever",
       "ar": "حمّى",
       "em": "🌡️",
       "ex": "Omar has a fever.",
       "exAr": "عمر عنده حمّى."
      },
      {
       "en": "flu",
       "ar": "إنفلونزا",
       "em": "🤒",
       "ex": "Omar had flu.",
       "exAr": "كان عمر مصاباً بالإنفلونزا."
      },
      {
       "en": "sick",
       "ar": "مريض",
       "em": "🤢",
       "ex": "How long have you been sick?",
       "exAr": "منذ متى وأنتَ مريض؟"
      },
      {
       "en": "since",
       "ar": "منذ (نقطة زمنية)",
       "em": "📍",
       "ex": "They have been sick since last night.",
       "exAr": "هم مرضى منذ ليلة أمس."
      },
      {
       "en": "sneeze",
       "ar": "يعطس",
       "em": "🤧",
       "ex": "Ben was sneezing all day.",
       "exAr": "كان بن يعطس طوال اليوم."
      },
      {
       "en": "sore throat",
       "ar": "التهاب الحلق",
       "em": "🗣️",
       "ex": "Rania has a sore throat.",
       "exAr": "رانيا عندها التهاب في الحلق."
      },
      {
       "en": "stomachache",
       "ar": "ألم في المعدة",
       "em": "🤕",
       "ex": "Hassan has had a stomachache all night.",
       "exAr": "حسّان يعاني ألم المعدة طوال الليل."
      },
      {
       "en": "thirsty",
       "ar": "عطشان",
       "em": "🥵",
       "ex": "I’m so hot and thirsty.",
       "exAr": "أنا حارّ جدّاً وعطشان."
      },
      {
       "en": "until",
       "ar": "حتّى",
       "em": "⏳",
       "ex": "Stay in bed until you feel better.",
       "exAr": "ابقَ في السرير حتّى تشعر بتحسّن."
      }
     ],
     "reading": {
      "title": "At the clinic",
      "paras": [
       {
        "en": "Ben’s mum took the children to the doctor’s. The doctor asks, ‘Good morning! How long have the children been sick?’ Ben’s mum says, ‘Since yesterday. I think they both have colds.’",
        "ar": "أخذت أمّ بن الأولاد إلى الطبيب. يسأل الطبيب: «صباح الخير! منذ متى الأولاد مرضى؟» تقول أمّ بن: «منذ أمس. أظنّ أنّ كليهما مصاب بالزكام.»"
       },
       {
        "en": "Ben was sneezing and Amy was coughing all day yesterday. Ben says, ‘I’ve been tired for a week. And I have a backache too.’",
        "ar": "كان بن يعطس وإيمي تسعل طوال أمس. يقول بن: «أنا متعب منذ أسبوع. وعندي ألم في الظهر أيضاً.»"
       },
       {
        "en": "The doctor says, ‘They should go home and stay in bed until they feel better.’ Omar’s mum, Rania and Omar were also at the doctor’s. Omar had flu and Rania had a sore throat. The doctor gave them some medicine.",
        "ar": "يقول الطبيب: «يجب أن يعودوا إلى البيت ويبقوا في السرير حتّى يتحسّنوا.» كانت أمّ عمر ورانيا وعمر هناك أيضاً. كان عمر مصاباً بالإنفلونزا ورانيا عندها التهاب حلق. أعطاهم الطبيب دواءً."
       },
       {
        "en": "Omar hasn’t slept well since last night and he has a fever. Rania says, ‘I’m so hot and thirsty.’ Omar says, ‘I have an earache and a toothache too.’",
        "ar": "لم ينم عمر جيّداً منذ ليلة أمس وعنده حمّى. تقول رانيا: «أنا حارّة جدّاً وعطشانة.» يقول عمر: «عندي ألم أذن وألم أسنان أيضاً.»"
       },
       {
        "en": "Many children visited the clinic that morning with a stomachache. There was a stomach bug going around. Mr Ali only had five children in his class the next morning.",
        "ar": "زار الكثير من الأولاد العيادة ذلك الصباح بألم في المعدة. كانت هناك عدوى معدة منتشرة. لم يكن عند السيّد علي سوى خمسة أولاد في صفّه صباح اليوم التالي."
       }
      ],
      "questions": [
       {
        "q": "How long have Ben and Amy been sick?",
        "o": [
         "Since yesterday",
         "For a year",
         "Since last month"
        ],
        "a": 0
       },
       {
        "q": "What was Amy doing all day yesterday?",
        "o": [
         "Swimming",
         "Coughing",
         "Singing"
        ],
        "a": 1
       },
       {
        "q": "What does the doctor say they should do?",
        "o": [
         "Go to school",
         "Play outside",
         "Stay in bed until they feel better"
        ],
        "a": 2
       },
       {
        "q": "What did Omar have?",
        "o": [
         "Flu",
         "A broken arm",
         "A toothache only"
        ],
        "a": 0
       },
       {
        "q": "Why did Mr Ali only have five children in class?",
        "o": [
         "It was a holiday.",
         "A bug was going around.",
         "The school was closed."
        ],
        "a": 1
       },
       {
        "tf": false,
        "q": "Rania has an earache.",
        "why": "رانيا عندها التهاب في الحلق (a sore throat)."
       }
      ]
     },
     "rules": [
      {
       "title": "Present perfect with «for» and «since»",
       "titleAr": "المضارع التامّ مع for وsince",
       "explain": "نستعمل <b>since</b> مع نقطة بدء زمنية: <b>since yesterday, since 5 o’clock, since last night</b>. ونستعمل <b>for</b> مع مدّة زمنية: <b>for a week, for two hours, for three days</b>. والفعل: <b>have / has + past participle</b>.",
       "form": "have / has + past participle + for / since",
       "examples": [
        {
         "en": "Ben has been tired **for** a week.",
         "ar": "بن متعب منذ أسبوع."
        },
        {
         "en": "They have been sick **since** yesterday.",
         "ar": "هم مرضى منذ أمس."
        },
        {
         "en": "Omar hasn’t slept well **since** last night.",
         "ar": "لم ينم عمر جيّداً منذ ليلة أمس."
        },
        {
         "en": "Amy has coughed **for** two days.",
         "ar": "إيمي تسعل منذ يومين."
        }
       ],
       "questions": [
        {
         "q": "Ben has been sick ___ yesterday.",
         "o": [
          "for",
          "in",
          "since"
         ],
         "a": 2
        },
        {
         "q": "Amy has had a cold ___ three days.",
         "o": [
          "for",
          "since",
          "from"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "Omar has been sick ___ 5 o’clock. (point in time)",
         "a": [
          "since"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "They",
          "have",
          "been",
          "sick",
          "since",
          "last",
          "night."
         ]
        },
        {
         "tf": true,
         "q": "We use «for» with a period of time like «a week»."
        }
       ]
      },
      {
       "title": "Asking «How long ...?»",
       "titleAr": "السؤال How long",
       "explain": "نسأل <b>How long have you been ...?</b> عن مدّة استمرار شيء حتّى الآن، ونجيب بـ for أو since: <b>How long have you been sick? — For two days. / Since Monday.</b>",
       "form": "How long + have / has + subject + been ...?",
       "examples": [
        {
         "en": "**How long have** you **been** sick?",
         "ar": "منذ متى وأنتَ مريض؟"
        },
        {
         "en": "**How long has** Ben **been** tired?",
         "ar": "منذ متى بن متعب؟"
        },
        {
         "en": "**How long have** they **had** colds?",
         "ar": "منذ متى هم مصابون بالزكام؟"
        },
        {
         "en": "**For** a week.",
         "ar": "منذ أسبوع."
        }
       ],
       "questions": [
        {
         "q": "___ have you been sick? For two days.",
         "o": [
          "How many",
          "How long",
          "How old"
         ],
         "a": 1
        },
        {
         "q": "How long has Ben ___ tired? Since Monday.",
         "o": [
          "be",
          "was",
          "been"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "How long ___ the children been sick? (have)",
         "a": [
          "have"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "How",
          "long",
          "have",
          "you",
          "been",
          "sick?"
         ]
        },
        {
         "q": "Which answer to «How long has Hassan had a stomachache?» is correct?",
         "o": [
          "Since last night.",
          "In last night.",
          "Is last night."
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
         "fever",
         "حمّى"
        ],
        [
         "cough",
         "يسعل"
        ],
        [
         "thirsty",
         "عطشان"
        ],
        [
         "sick",
         "مريض"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة sneeze؟",
       "o": [
        "يسعل",
        "يعطس",
        "ينام"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "The doctor gave Omar and Rania some medicine.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Ben and Amy have been sick for a year.",
       "why": "هما مريضان منذ أمس (since yesterday).",
       "lv": "easy"
      },
      {
       "q": "Which word means «ألم في الأذن»؟",
       "o": [
        "backache",
        "stomachache",
        "earache"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "Rania has a ___ throat.",
       "a": [
        "sore"
       ],
       "lv": "medium"
      },
      {
       "q": "We use «for» with ___.",
       "o": [
        "a length of time",
        "a starting point",
        "a place"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "There",
        "is",
        "a",
        "flu",
        "bug",
        "going",
        "around."
       ],
       "lv": "medium"
      },
      {
       "q": "The doctor says to stay in bed ___ you feel better.",
       "o": [
        "since",
        "until",
        "for"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Ben has been tired ___ a week.",
       "a": [
        "for"
       ],
       "lv": "medium"
      },
      {
       "q": "Which pair is correct?",
       "o": [
        "since two days / for Monday",
        "for Monday / since two days",
        "for two days / since Monday"
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Omar ___ not slept well since last night. (has)",
       "a": [
        "has"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "How",
        "long",
        "has",
        "Ben",
        "been",
        "tired?"
       ],
       "lv": "hard"
      },
      {
       "q": "«A bug is going around» means ___.",
       "o": [
        "many people are getting the same illness",
        "an insect is flying",
        "a bus is moving"
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "«Since» is followed by a length of time like «a week».",
       "why": "since تأتي مع نقطة بداية مثل since yesterday، أمّا a week فمع for.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "12": {
   "title": "مستكشفون عظماء",
   "titleEn": "Great explorers",
   "lessons": [
    {
     "id": "12-1",
     "title": "Great explorers",
     "titleAr": "مستكشفون عظماء",
     "vocab": [
      {
       "en": "agree",
       "ar": "يوافق",
       "em": "👍",
       "ex": "I agree with you.",
       "exAr": "أوافقك الرأي."
      },
      {
       "en": "compass",
       "ar": "بوصلة",
       "em": "🧭",
       "ex": "A compass shows you north, south, east and west.",
       "exAr": "تُظهر البوصلة الشمال والجنوب والشرق والغرب."
      },
      {
       "en": "direction",
       "ar": "اتّجاه",
       "em": "➡️",
       "ex": "It shows you the direction to go.",
       "exAr": "تُظهر لك الاتّجاه الذي تسير فيه."
      },
      {
       "en": "Earth",
       "ar": "الأرض (الكوكب)",
       "em": "🌍",
       "ex": "This is a map of the Earth.",
       "exAr": "هذه خريطة للأرض."
      },
      {
       "en": "east",
       "ar": "الشرق",
       "em": "➡️",
       "ex": "Ibn Battuta travelled east.",
       "exAr": "سافر ابن بطّوطة شرقاً."
      },
      {
       "en": "explore",
       "ar": "يستكشف",
       "em": "🔭",
       "ex": "Jacques Cousteau sailed to explore the oceans.",
       "exAr": "أبحر جاك كوستو ليستكشف المحيطات."
      },
      {
       "en": "explorer",
       "ar": "مستكشف",
       "em": "🧗",
       "ex": "Mr Ali’s class talk about famous explorers.",
       "exAr": "يتحدّث صفّ السيّد علي عن مستكشفين مشهورين."
      },
      {
       "en": "ocean",
       "ar": "محيط",
       "em": "🌊",
       "ex": "There is lots of coral under the ocean.",
       "exAr": "هناك الكثير من المرجان تحت المحيط."
      },
      {
       "en": "south",
       "ar": "الجنوب",
       "em": "⬇️",
       "ex": "He visited Africa in the south.",
       "exAr": "زار أفريقيا في الجنوب."
      },
      {
       "en": "west",
       "ar": "الغرب",
       "em": "⬅️",
       "ex": "The sun goes down in the west.",
       "exAr": "تغرب الشمس في الغرب."
      },
      {
       "en": "woman",
       "ar": "امرأة",
       "em": "👩",
       "ex": "She was the first woman to go into space.",
       "exAr": "كانت أوّل امرأة تذهب إلى الفضاء."
      }
     ],
     "reading": {
      "title": "Great explorers",
      "paras": [
       {
        "en": "Mr Ali and his class talk about famous explorers. Rania and Omar know about exploring the Earth and the oceans. Mr Ali shows a map of the Earth and a compass. A compass shows the directions: north, south, east and west.",
        "ar": "يتحدّث السيّد علي وصفّه عن مستكشفين مشهورين. يعرف رانيا وعمر عن استكشاف الأرض والمحيطات. يُري السيّد علي خريطة للأرض وبوصلة. تُظهر البوصلة الاتّجاهات: الشمال والجنوب والشرق والغرب."
       },
       {
        "en": "This is Jacques Cousteau. He was famous and he was from Europe. The name of his boat was ‘Calypso’. He sailed in a boat to explore the oceans and he lived on the boat for many months.",
        "ar": "هذا جاك كوستو. كان مشهوراً وكان من أوروبا. اسم قاربه «كاليبسو». أبحر في قارب ليستكشف المحيطات وعاش على القارب أشهراً كثيرة."
       },
       {
        "en": "Amy says, ‘I think it is interesting to see sea plants and sea animals.’ Ben says, ‘I agree with you. There’s lots of coral under the sea. I think it’s beautiful!’",
        "ar": "تقول إيمي: «أظنّ أنّ رؤية نباتات البحر وحيواناته أمر مثير.» يقول بن: «أوافقك. هناك الكثير من المرجان تحت البحر. أظنّه جميلاً!»"
       },
       {
        "en": "This is Ibn Battuta. He was from the north of Africa. He travelled east to visit the holy cities of Makkah and Madinah. He visited Asia in the east, Europe in the north and Africa in the south, but not North America. Omar thinks he did the most exciting things.",
        "ar": "هذا ابن بطّوطة. كان من شمال أفريقيا. سافر شرقاً ليزور مكّة والمدينة. زار آسيا في الشرق وأوروبا في الشمال وأفريقيا في الجنوب لكن ليس أمريكا الشمالية. يظنّ عمر أنّه فعل أكثر الأشياء إثارة."
       },
       {
        "en": "This is Valentina Tereshkova. She was from Asia and she was the first woman to go into space. Her spaceship went around the Earth 48 times. Alia says, ‘I don’t think travelling in space is safe.’ Rania says, ‘I don’t agree with you, Alia! I think it is more exciting than exploring the oceans.’",
        "ar": "هذه فالنتينا تيريشكوفا. كانت من آسيا وكانت أوّل امرأة تذهب إلى الفضاء. دارت مركبتها حول الأرض 48 مرّة. تقول عاليا: «لا أظنّ أنّ السفر في الفضاء آمن.» تقول رانيا: «لا أوافقك يا عاليا! أظنّه أكثر إثارة من استكشاف المحيطات.»"
       }
      ],
      "questions": [
       {
        "q": "What shows the directions north, south, east and west?",
        "o": [
         "A compass",
         "A map only",
         "A boat"
        ],
        "a": 0
       },
       {
        "q": "What was the name of Jacques Cousteau’s boat?",
        "o": [
         "Dolphin",
         "Calypso",
         "Explorer"
        ],
        "a": 1
       },
       {
        "q": "Where was Ibn Battuta from?",
        "o": [
         "Asia",
         "Europe",
         "The north of Africa"
        ],
        "a": 2
       },
       {
        "q": "Who was the first woman to go into space?",
        "o": [
         "Valentina Tereshkova",
         "Alia",
         "Amy"
        ],
        "a": 0
       },
       {
        "q": "How many times did her spaceship go around the Earth?",
        "o": [
         "4 times",
         "48 times",
         "80 times"
        ],
        "a": 1
       },
       {
        "tf": false,
        "q": "Alia thinks travelling in space is safe.",
        "why": "عاليا قالت إنّها لا تظنّ أنّ السفر في الفضاء آمن."
       }
      ]
     },
     "rules": [
      {
       "title": "Giving opinions: agree and disagree",
       "titleAr": "إبداء الرأي والموافقة والاعتراض",
       "explain": "نعبّر عن رأينا بـ<b>I think ...</b> ونوافق بـ<b>I agree with you.</b> ونعترض بـ<b>I don’t agree with you.</b> أو <b>I don’t think ...</b> ونقول <b>agree with + شخص</b>.",
       "form": "I think + sentence. / I agree (don’t agree) with + person",
       "examples": [
        {
         "en": "**I think** it is interesting.",
         "ar": "أظنّ أنّه مثير."
        },
        {
         "en": "**I agree with** you.",
         "ar": "أوافقك."
        },
        {
         "en": "**I don’t agree with** you, Alia!",
         "ar": "لا أوافقك يا عاليا!"
        },
        {
         "en": "**I don’t think** travelling in space is safe.",
         "ar": "لا أظنّ أنّ السفر في الفضاء آمن."
        }
       ],
       "questions": [
        {
         "q": "I ___ with you. I think it is beautiful, too.",
         "o": [
          "think",
          "explore",
          "agree"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "I don’t ___ with you. I think it is boring.",
         "a": [
          "agree"
         ]
        },
        {
         "q": "Which sentence gives an opinion?",
         "o": [
          "I think coral is beautiful.",
          "Coral is under the sea.",
          "The coral is blue."
         ],
         "a": 0
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "I",
          "agree",
          "with",
          "you,",
          "Rania."
         ]
        },
        {
         "tf": true,
         "q": "«I don’t agree with you» means «I think you are wrong»."
        }
       ]
      },
      {
       "title": "Comparatives and superlatives (revision)",
       "titleAr": "المقارنة والتفضيل (مراجعة)",
       "explain": "للمقارنة بين شيئين نستعمل صفة + <b>er</b> + <b>than</b> أو <b>more</b> + صفة طويلة + <b>than</b>: <b>more exciting than</b>. وللأعلى درجة نستعمل <b>the</b> + صفة + <b>est</b> أو <b>the most</b> + صفة: <b>the most exciting</b>.",
       "form": "adj-er / more adj + than ; the adj-est / the most adj",
       "examples": [
        {
         "en": "Space is **more exciting than** the oceans.",
         "ar": "الفضاء أكثر إثارة من المحيطات."
        },
        {
         "en": "Ibn Battuta did **the most exciting** things.",
         "ar": "فعل ابن بطّوطة أكثر الأشياء إثارة."
        },
        {
         "en": "Coral is **more beautiful than** rocks.",
         "ar": "المرجان أجمل من الصخور."
        },
        {
         "en": "It is **the most interesting** book.",
         "ar": "إنّه أكثر الكتب إثارة للاهتمام."
        }
       ],
       "questions": [
        {
         "q": "Exploring space is ___ exciting than exploring the oceans.",
         "o": [
          "most",
          "more",
          "very more"
         ],
         "a": 1
        },
        {
         "q": "Ibn Battuta did the ___ exciting things.",
         "o": [
          "more",
          "much",
          "most"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "The ocean is ___ than a river. (big)",
         "a": [
          "bigger"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Omar",
          "thinks",
          "Ibn",
          "Battuta",
          "did",
          "the",
          "most",
          "exciting",
          "things."
         ]
        },
        {
         "q": "Which sentence is a superlative?",
         "o": [
          "She is the bravest explorer.",
          "She is braver than him.",
          "She is brave."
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
         "compass",
         "بوصلة"
        ],
        [
         "ocean",
         "محيط"
        ],
        [
         "woman",
         "امرأة"
        ],
        [
         "explorer",
         "مستكشف"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة agree؟",
       "o": [
        "يستكشف",
        "يوافق",
        "يبحر"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Valentina Tereshkova was a man.",
       "why": "فالنتينا امرأة (the first woman in space).",
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Jacques Cousteau explored the oceans.",
       "lv": "easy"
      },
      {
       "q": "The sun comes up in the ___ and goes down in the west.",
       "o": [
        "south",
        "north",
        "east"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "A ___ shows you the direction to go.",
       "a": [
        "compass"
       ],
       "lv": "medium"
      },
      {
       "q": "Which word means «يستكشف»؟",
       "o": [
        "explore",
        "agree",
        "sail"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "I",
        "think",
        "it",
        "is",
        "interesting",
        "to",
        "see",
        "sea",
        "animals."
       ],
       "lv": "medium"
      },
      {
       "q": "Omar thinks Ibn Battuta did ___.",
       "o": [
        "the easiest things",
        "the most exciting things",
        "nothing"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Rania says, ‘I don’t ___ with you, Alia!’",
       "a": [
        "agree"
       ],
       "lv": "medium"
      },
      {
       "q": "Which is the correct way to disagree politely?",
       "o": [
        "I am agree you.",
        "I agree not you.",
        "I don’t agree with you."
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Space is more exciting ___ the oceans.",
       "a": [
        "than"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "She",
        "was",
        "the",
        "first",
        "woman",
        "to",
        "go",
        "into",
        "space."
       ],
       "lv": "hard"
      },
      {
       "q": "Ibn Battuta travelled to Makkah and Madinah. Which direction did he go?",
       "o": [
        "East",
        "West",
        "Down"
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "tf": true,
       "q": "«Earth» is the name of the planet we live on.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "13": {
   "title": "أصدقائي ولماذا أحبّهم",
   "titleEn": "My friends and why I love them",
   "lessons": [
    {
     "id": "13-1",
     "title": "My friends and why I love them",
     "titleAr": "أصدقائي ولماذا أحبّهم",
     "vocab": [
      {
       "en": "brave",
       "ar": "شجاع",
       "em": "🦁",
       "ex": "Reem is brave.",
       "exAr": "ريم شجاعة."
      },
      {
       "en": "don’t mind",
       "ar": "لا مانع عندي",
       "em": "🙂",
       "ex": "I hope you don’t mind me telling my class about you.",
       "exAr": "آمل ألّا تمانعي أن أحكي لصفّي عنكِ."
      },
      {
       "en": "friendly",
       "ar": "ودود",
       "em": "😊",
       "ex": "He’s helpful and friendly.",
       "exAr": "هو متعاون وودود."
      },
      {
       "en": "generous",
       "ar": "كريم",
       "em": "🎁",
       "ex": "Amy is generous. She lends her books.",
       "exAr": "إيمي كريمة. تُعير كتبها."
      },
      {
       "en": "hate",
       "ar": "يكره",
       "em": "👎",
       "ex": "I hate shouting!",
       "exAr": "أكره الصراخ!"
      },
      {
       "en": "helpful",
       "ar": "متعاون",
       "em": "🤲",
       "ex": "Mohammad is helpful.",
       "exAr": "محمّد متعاون."
      },
      {
       "en": "honest",
       "ar": "صادق",
       "em": "✅",
       "ex": "Jordan is honest. He never tells lies.",
       "exAr": "جوردان صادق. لا يكذب أبداً."
      },
      {
       "en": "hope",
       "ar": "يأمل",
       "em": "🌠",
       "ex": "Reem hopes to be a spacewoman.",
       "exAr": "تأمل ريم أن تصبح رائدة فضاء."
      },
      {
       "en": "kind",
       "ar": "لطيف",
       "em": "💗",
       "ex": "Alena is kind and polite to others.",
       "exAr": "أليينا لطيفة ومهذّبة مع الآخرين."
      },
      {
       "en": "polite",
       "ar": "مهذّب",
       "em": "🙏",
       "ex": "Alena is polite to others.",
       "exAr": "أليينا مهذّبة مع الآخرين."
      },
      {
       "en": "promise",
       "ar": "يعد",
       "em": "🤞",
       "ex": "I promise to give her books back.",
       "exAr": "أعد بأن أُرجع لها كتبها."
      },
      {
       "en": "shout",
       "ar": "يصرخ",
       "em": "📢",
       "ex": "He shouts when he is angry.",
       "exAr": "يصرخ حين يغضب."
      },
      {
       "en": "tell lies",
       "ar": "يكذب",
       "em": "🤥",
       "ex": "He never tells lies.",
       "exAr": "لا يكذب أبداً."
      }
     ],
     "reading": {
      "title": "Why I love my friends",
      "paras": [
       {
        "en": "Amy’s class are talking about why they love their friends. Amy’s teacher says, ‘Children, today we are going to talk about our friends and why we love them.’",
        "ar": "يتحدّث صفّ إيمي عن سبب حبّهم لأصدقائهم. تقول معلّمتها: «يا أولاد، سنتحدّث اليوم عن أصدقائنا ولماذا نحبّهم.»"
       },
       {
        "en": "Mohammad says, ‘I love my friend Jordan because he’s honest. He never tells lies. But when he is angry he always shouts. I hate shouting!’ Jordan says, ‘I love my friend Mohammad because he’s helpful and friendly. He’s teaching me to swim.’",
        "ar": "يقول محمّد: «أحبّ صديقي جوردان لأنّه صادق. لا يكذب أبداً. لكنّه حين يغضب يصرخ دائماً. أكره الصراخ!» يقول جوردان: «أحبّ صديقي محمّد لأنّه متعاون وودود. إنّه يعلّمني السباحة.»"
       },
       {
        "en": "Alena says, ‘I love my friend Amy because she is generous. I promise to give her books back.’ Amy says, ‘Alena is kind and polite to others. She is good at listening and giving good advice.’",
        "ar": "تقول أليينا: «أحبّ صديقتي إيمي لأنّها كريمة. أعد بأن أُرجع لها كتبها.» تقول إيمي: «أليينا لطيفة ومهذّبة مع الآخرين. وهي جيّدة في الاستماع وإعطاء النصيحة.»"
       },
       {
        "en": "Bilal says, ‘I love my big sister Reem. She enjoys writing stories about explorers.’ He thinks she is brave because she can’t walk, but she hopes to be a spacewoman.",
        "ar": "يقول بلال: «أحبّ أختي الكبرى ريم. تستمتع بكتابة قصص عن المستكشفين.» يظنّ أنّها شجاعة لأنّها لا تستطيع المشي لكنّها تأمل أن تصبح رائدة فضاء."
       },
       {
        "en": "Bilal says to Reem, ‘I hope you don’t mind me telling my class about you.’ Reem says, ‘No, of course not! I don’t need to walk in space, I can float.’",
        "ar": "يقول بلال لريم: «آمل ألّا تمانعي أن أحكي لصفّي عنكِ.» تقول ريم: «لا، طبعاً! لا أحتاج إلى المشي في الفضاء، أستطيع أن أطفو.»"
       }
      ],
      "questions": [
       {
        "q": "Why does Mohammad love Jordan?",
        "o": [
         "Jordan is honest.",
         "Jordan is rich.",
         "Jordan is tall."
        ],
        "a": 0
       },
       {
        "q": "What does Mohammad hate?",
        "o": [
         "Swimming",
         "Shouting",
         "Books"
        ],
        "a": 1
       },
       {
        "q": "Why does Alena love Amy?",
        "o": [
         "Amy is fast.",
         "Amy is quiet.",
         "Amy is generous."
        ],
        "a": 2
       },
       {
        "q": "What does Reem hope to be?",
        "o": [
         "A spacewoman",
         "A teacher",
         "A doctor"
        ],
        "a": 0
       },
       {
        "q": "What does Reem enjoy writing?",
        "o": [
         "Letters to Bilal",
         "Stories about explorers",
         "Songs"
        ],
        "a": 1
       },
       {
        "tf": false,
        "q": "Jordan is teaching Mohammad to swim.",
        "why": "محمّد هو الذي يعلّم جوردان السباحة."
       }
      ]
     },
     "rules": [
      {
       "title": "Verbs followed by «-ing»",
       "titleAr": "أفعال يتبعها فعل مع ing",
       "explain": "بعض الأفعال يأتي بعدها فعل آخر في صيغة <b>-ing</b>: <b>hate shouting</b> (أكره الصراخ)، <b>enjoy writing</b> (يستمتع بالكتابة)، <b>love swimming</b>، <b>like reading</b>. لا نقول: I hate to shout هنا بل <b>I hate shouting</b> عندما نتحدّث عن شيء نكرهه عموماً.",
       "form": "like / love / hate / enjoy + verb-ing",
       "examples": [
        {
         "en": "I **hate shouting**.",
         "ar": "أكره الصراخ."
        },
        {
         "en": "Reem **enjoys writing** stories.",
         "ar": "تستمتع ريم بكتابة القصص."
        },
        {
         "en": "She **loves helping** me.",
         "ar": "تحبّ مساعدتي."
        },
        {
         "en": "He **likes swimming**.",
         "ar": "يحبّ السباحة."
        }
       ],
       "questions": [
        {
         "q": "Mohammad hates ___.",
         "o": [
          "shout",
          "to shouted",
          "shouting"
         ],
         "a": 2
        },
        {
         "q": "Reem enjoys ___ stories.",
         "o": [
          "writing",
          "write",
          "wrote"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "Alena loves ___ people. (help)",
         "a": [
          "helping"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "I",
          "hate",
          "shouting."
         ]
        },
        {
         "tf": true,
         "q": "After «enjoy» we use a verb with -ing."
        }
       ]
      },
      {
       "title": "Verbs followed by «to + infinitive»",
       "titleAr": "أفعال يتبعها to + مصدر",
       "explain": "بعض الأفعال يأتي بعدها <b>to</b> + الفعل الأصلي: <b>hope to be</b> (تأمل أن تكون)، <b>promise to give</b> (يعد أن يُعطي)، <b>want to learn</b>، <b>agree to lend</b> (يوافق على إعارة).",
       "form": "hope / promise / want / agree + to + verb",
       "examples": [
        {
         "en": "Reem **hopes to be** a spacewoman.",
         "ar": "تأمل ريم أن تصبح رائدة فضاء."
        },
        {
         "en": "I **promise to give** your books back.",
         "ar": "أعد بإرجاع كتبك."
        },
        {
         "en": "Jordan **wants to learn** to swim.",
         "ar": "يريد جوردان أن يتعلّم السباحة."
        },
        {
         "en": "Amy **agrees to lend** her books.",
         "ar": "توافق إيمي على إعارة كتبها."
        }
       ],
       "questions": [
        {
         "q": "Reem hopes ___ a spacewoman.",
         "o": [
          "being",
          "to be",
          "be"
         ],
         "a": 1
        },
        {
         "q": "I promise ___ your book back.",
         "o": [
          "giving",
          "gave",
          "to give"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "Jordan wants ___ swim. (to)",
         "a": [
          "to"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Amy",
          "agrees",
          "to",
          "lend",
          "her",
          "books."
         ]
        },
        {
         "tf": true,
         "q": "After «hope» we use «to» + the base verb."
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
         "brave",
         "شجاع"
        ],
        [
         "generous",
         "كريم"
        ],
        [
         "polite",
         "مهذّب"
        ],
        [
         "honest",
         "صادق"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة hate؟",
       "o": [
        "يكره",
        "يحبّ",
        "يأمل"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Reem is brave because she hopes to be a spacewoman.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Jordan tells lies all the time.",
       "why": "جوردان صادق ولا يكذب أبداً.",
       "lv": "easy"
      },
      {
       "q": "Which word means «يصرخ»؟",
       "o": [
        "promise",
        "shout",
        "hope"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "A friend who helps you is ___.",
       "a": [
        "helpful"
       ],
       "lv": "medium"
      },
      {
       "q": "Alena is kind and polite ___ others.",
       "o": [
        "at",
        "from",
        "to"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Reem",
        "enjoys",
        "writing",
        "stories",
        "about",
        "explorers."
       ],
       "lv": "medium"
      },
      {
       "q": "«I don’t mind» means ___.",
       "o": [
        "it is OK with me",
        "I am angry",
        "I am sorry"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "I ___ to give her books back. (promise)",
       "a": [
        "promise"
       ],
       "lv": "medium"
      },
      {
       "q": "Which sentence about Mohammad is correct?",
       "o": [
        "Mohammad hates shout.",
        "Mohammad hates shouting.",
        "Mohammad hates to shouting."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Reem hopes ___ become a spacewoman.",
       "a": [
        "to"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "I",
        "hope",
        "you",
        "don’t",
        "mind",
        "me",
        "telling",
        "my",
        "class",
        "about",
        "you."
       ],
       "lv": "hard"
      },
      {
       "q": "«Never tells lies» means the person is ___.",
       "o": [
        "generous",
        "angry",
        "honest"
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "After «promise» we use a verb with -ing.",
       "why": "بعد promise نستعمل to + الفعل الأصلي.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "14": {
   "title": "آداب سلوك حسنة",
   "titleEn": "Good manners",
   "lessons": [
    {
     "id": "14-1",
     "title": "Good manners",
     "titleAr": "آداب سلوك حسنة",
     "vocab": [
      {
       "en": "clearly",
       "ar": "بوضوح",
       "em": "🗣️",
       "ex": "Please speak clearly. I can’t hear you.",
       "exAr": "من فضلك تكلّم بوضوح. لا أسمعك."
      },
      {
       "en": "complain",
       "ar": "يشتكي",
       "em": "😤",
       "ex": "Our neighbours will complain.",
       "exAr": "سيشتكي جيراننا."
      },
      {
       "en": "in a hurry",
       "ar": "على عجل",
       "em": "🏃",
       "ex": "Amy is in a hurry.",
       "exAr": "إيمي على عجل."
      },
      {
       "en": "interrupt",
       "ar": "يقاطع",
       "em": "✋",
       "ex": "You shouldn’t interrupt while others are speaking.",
       "exAr": "يجب ألّا تقاطع بينما يتكلّم الآخرون."
      },
      {
       "en": "librarian",
       "ar": "أمين المكتبة",
       "em": "👩‍🏫",
       "ex": "The librarian wants the girls to talk quietly.",
       "exAr": "تريد أمينة المكتبة من الفتاتين أن تتحدّثا بهدوء."
      },
      {
       "en": "library",
       "ar": "مكتبة",
       "em": "📚",
       "ex": "We come to the library to read quietly.",
       "exAr": "نأتي إلى المكتبة لنقرأ بهدوء."
      },
      {
       "en": "neighbour",
       "ar": "جار",
       "em": "🏘️",
       "ex": "Our neighbours will complain.",
       "exAr": "سيشتكي جيراننا."
      },
      {
       "en": "notice",
       "ar": "يلاحظ",
       "em": "👀",
       "ex": "We came in quickly and didn’t notice the queue.",
       "exAr": "دخلنا بسرعة ولم نلاحظ الطابور."
      },
      {
       "en": "push in",
       "ar": "يتجاوز الطابور",
       "em": "⏩",
       "ex": "Please don’t push in!",
       "exAr": "من فضلك لا تتجاوز الطابور!"
      },
      {
       "en": "queue",
       "ar": "طابور",
       "em": "🧍",
       "ex": "Ben’s family are waiting in a queue.",
       "exAr": "تنتظر عائلة بن في طابور."
      },
      {
       "en": "quickly",
       "ar": "بسرعة",
       "em": "💨",
       "ex": "We came in quickly.",
       "exAr": "دخلنا بسرعة."
      },
      {
       "en": "rudely",
       "ar": "بوقاحة",
       "em": "😠",
       "ex": "The boy pushed in rudely.",
       "exAr": "تجاوز الولد الطابور بوقاحة."
      },
      {
       "en": "take turns",
       "ar": "يتناوبون",
       "em": "🔁",
       "ex": "We should take turns.",
       "exAr": "يجب أن نتناوب."
      }
     ],
     "reading": {
      "title": "Good manners",
      "paras": [
       {
        "en": "Ben and his family are waiting in a queue in a restaurant. A small boy and his mother do not notice the queue and push in rudely. Ben’s dad says, ‘Excuse me! Please don’t push in! There’s a queue here.’",
        "ar": "تنتظر عائلة بن في طابور في مطعم. ولد صغير وأمّه لا يلاحظان الطابور ويتجاوزانه بوقاحة. يقول والد بن: «المعذرة! من فضلكما لا تتجاوزا الطابور! هنا طابور.»"
       },
       {
        "en": "The mother says, ‘Oh dear, we are sorry. We came in quickly and didn’t notice the queue. We’ll go to the back.’",
        "ar": "تقول الأمّ: «يا للأسف، نحن آسفان. دخلنا بسرعة ولم نلاحظ الطابور. سنذهب إلى الخلف.»"
       },
       {
        "en": "Two girls start to speak loudly in the library. The librarian says, ‘Excuse me, girls. This is a library. Please talk quietly.’ People come to the library to read and work quietly.",
        "ar": "تبدأ فتاتان بالكلام بصوت عالٍ في المكتبة. تقول أمينة المكتبة: «المعذرة يا فتاتان. هذه مكتبة. من فضلكما تحدّثا بهدوء.» يأتي الناس إلى المكتبة ليقرؤوا ويعملوا بهدوء."
       },
       {
        "en": "Ben and Omar are talking about where to play. Jordan interrupts them. Omar says, ‘Hey Jordan! You shouldn’t interrupt while others are speaking. Mum says we should take turns.’",
        "ar": "يتحدّث بن وعمر عن مكان اللعب. يقاطعهما جوردان. يقول عمر: «يا جوردان! يجب ألّا تقاطع بينما يتكلّم الآخرون. أمّي تقول إنّه يجب أن نتناوب.»"
       },
       {
        "en": "Amy is in a hurry. She is not doing her work carefully. The teacher says, ‘Amy, please write carefully. I can’t read your writing.’ ‘Amy, I can’t hear you. Please speak clearly.’ Mr Ali thinks we play noisily. Our neighbours will complain.",
        "ar": "إيمي على عجل. إنّها لا تؤدّي عملها بعناية. تقول المعلّمة: «يا إيمي، اكتبي بعناية من فضلك. لا أستطيع قراءة خطّك.» «يا إيمي، لا أسمعك. تكلّمي بوضوح.» يظنّ السيّد علي أنّنا نلعب بصخب. سيشتكي جيراننا."
       }
      ],
      "questions": [
       {
        "q": "Where is Ben’s family waiting in a queue?",
        "o": [
         "In a restaurant",
         "In a library",
         "At school"
        ],
        "a": 0
       },
       {
        "q": "Why did the boy and his mother push in?",
        "o": [
         "They liked to push.",
         "They didn’t notice the queue.",
         "They were angry."
        ],
        "a": 1
       },
       {
        "q": "What does the librarian want the girls to do?",
        "o": [
         "Sing",
         "Leave the library",
         "Talk quietly"
        ],
        "a": 2
       },
       {
        "q": "What did Jordan do to Ben and Omar?",
        "o": [
         "He interrupted them.",
         "He helped them.",
         "He gave them food."
        ],
        "a": 0
       },
       {
        "q": "What did the teacher ask Amy to do about her writing?",
        "o": [
         "Write faster",
         "Write carefully",
         "Stop writing"
        ],
        "a": 1
       },
       {
        "tf": false,
        "q": "The mother and boy stayed at the front of the queue.",
        "why": "قالت الأمّ إنّهما سيذهبان إلى الخلف."
       }
      ]
     },
     "rules": [
      {
       "title": "Adverbs of manner",
       "titleAr": "ظروف الحال (الكيفيّة)",
       "explain": "نكوّن <b>ظرف الكيفيّة</b> غالباً بإضافة <b>-ly</b> إلى الصفة: <b>quiet → quietly</b>، <b>clear → clearly</b>، <b>quick → quickly</b>، <b>careful → carefully</b>، <b>rude → rudely</b>. ويصف الظرف <b>كيف</b> نفعل الشيء (ويأتي غالباً بعد الفعل).",
       "form": "verb + adverb (adjective + ly)",
       "examples": [
        {
         "en": "Please talk **quietly**.",
         "ar": "من فضلك تحدّث بهدوء."
        },
        {
         "en": "Please speak **clearly**.",
         "ar": "من فضلك تكلّم بوضوح."
        },
        {
         "en": "Amy, write **carefully**.",
         "ar": "اكتبي بعناية يا إيمي."
        },
        {
         "en": "The boy pushed in **rudely**.",
         "ar": "تجاوز الولد الطابور بوقاحة."
        }
       ],
       "questions": [
        {
         "q": "You must speak ___ in the library. (quiet)",
         "o": [
          "quiet",
          "quieter",
          "quietly"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "Please write ___. I can’t read it. (careful)",
         "a": [
          "carefully"
         ]
        },
        {
         "q": "The boy walked in ___ and didn’t see the queue. (quick)",
         "o": [
          "quickly",
          "quick",
          "quicker"
         ],
         "a": 0
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Please",
          "speak",
          "clearly."
         ]
        },
        {
         "tf": true,
         "q": "Many adverbs of manner end in -ly."
        }
       ]
      },
      {
       "title": "Polite requests and orders",
       "titleAr": "الطلبات والأوامر المهذّبة",
       "explain": "نستعمل <b>Please + verb</b> للطلب بأدب: <b>Please talk quietly.</b> وللنهي: <b>Please don’t push in.</b> ونقول <b>Excuse me</b> لنلفت الانتباه و<b>I’m sorry</b> لنعتذر. ونقول <b>You shouldn’t interrupt</b> لننصح.",
       "form": "Please (don’t) + verb",
       "examples": [
        {
         "en": "**Please don’t** push in!",
         "ar": "من فضلك لا تتجاوز الطابور!"
        },
        {
         "en": "**Excuse me**, girls.",
         "ar": "المعذرة يا فتاتان."
        },
        {
         "en": "**I’m sorry**, Miss Smith.",
         "ar": "أنا آسف يا آنسة سميث."
        },
        {
         "en": "You **shouldn’t interrupt** others.",
         "ar": "يجب ألّا تقاطع الآخرين."
        }
       ],
       "questions": [
        {
         "q": "___ me! There’s a queue here.",
         "o": [
          "Please",
          "Excuse",
          "Sorry"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Please ___ push in! (don’t)",
         "a": [
          "don’t"
         ]
        },
        {
         "q": "You step on someone’s foot. You say:",
         "o": [
          "Excuse you.",
          "Go away.",
          "I’m sorry."
         ],
         "a": 2
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "You",
          "shouldn’t",
          "interrupt",
          "while",
          "others",
          "are",
          "speaking."
         ]
        },
        {
         "q": "Which request to a talking friend is polite?",
         "o": [
          "Please talk quietly.",
          "Talk quiet!",
          "Quiet you!"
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
         "library",
         "مكتبة"
        ],
        [
         "queue",
         "طابور"
        ],
        [
         "neighbour",
         "جار"
        ],
        [
         "librarian",
         "أمين المكتبة"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة interrupt؟",
       "o": [
        "يلاحظ",
        "يقاطع",
        "يشتكي"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "A librarian works in a library.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "In a library you should talk loudly.",
       "why": "في المكتبة يجب أن نتحدّث بهدوء.",
       "lv": "easy"
      },
      {
       "q": "Which word means «بسرعة»؟",
       "o": [
        "clearly",
        "rudely",
        "quickly"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "When people take ___, each person has a turn.",
       "a": [
        "turns"
       ],
       "lv": "medium"
      },
      {
       "q": "The adverb of «quiet» is ___.",
       "o": [
        "quietly",
        "quieter",
        "quietness"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Please",
        "don’t",
        "push",
        "in!"
       ],
       "lv": "medium"
      },
      {
       "q": "What do neighbours do when you play noisily?",
       "o": [
        "They sing.",
        "They complain.",
        "They clap."
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Amy is in a ___. She is not doing her work carefully.",
       "a": [
        "hurry"
       ],
       "lv": "medium"
      },
      {
       "q": "Which sentence has an adverb of manner?",
       "o": [
        "The boy is quick.",
        "The quick boy.",
        "The boy ran quickly."
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Please talk ___. This is a library. (quiet)",
       "a": [
        "quietly"
       ],
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "We",
        "came",
        "in",
        "quickly",
        "and",
        "didn’t",
        "notice",
        "the",
        "queue."
       ],
       "lv": "hard"
      },
      {
       "q": "You want a friend to stop talking while you speak. What do you say?",
       "o": [
        "Please don’t interrupt me.",
        "Interrupt me!",
        "Please interrupts."
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "tf": true,
       "q": "«Rudely» is the adverb of «rude».",
       "lv": "hard"
      }
     ]
    }
   ]
  }
 }
};
