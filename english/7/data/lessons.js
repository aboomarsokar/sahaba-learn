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
   "title": "أهلاً ومرحباً",
   "titleEn": "Oh, hello!",
   "lessons": [
    {
     "id": "1-1",
     "title": "Oh, hello!",
     "titleAr": "أهلاً ومرحباً",
     "vocab": [
      {
       "en": "hug",
       "ar": "يعانق",
       "em": "🤗",
       "ex": "In some countries people always kiss and hug their friends.",
       "exAr": "في بعض البلدان يقبّل الناس أصدقاءهم ويعانقونهم دائماً."
      },
      {
       "en": "kiss",
       "ar": "يقبّل",
       "em": "😘",
       "ex": "When I meet my best friend I always give her a kiss.",
       "exAr": "حين ألقى صديقتي المقرّبة أعطيها قبلة دائماً."
      },
      {
       "en": "often",
       "ar": "غالباً",
       "em": "🔁",
       "ex": "Young people don’t often shake hands.",
       "exAr": "الشباب لا يصافحون غالباً."
      },
      {
       "en": "perhaps",
       "ar": "ربّما",
       "em": "🤔",
       "ex": "Perhaps my friend is happy to see me.",
       "exAr": "ربّما صديقي سعيد برؤيتي."
      },
      {
       "en": "pleased",
       "ar": "مسرور",
       "em": "😊",
       "ex": "You can say ‘pleased to meet you’.",
       "exAr": "يمكنك أن تقول «مسرور بلقائك»."
      },
      {
       "en": "smile",
       "ar": "يبتسم",
       "em": "🙂",
       "ex": "I usually smile when I meet new people.",
       "exAr": "أبتسم عادةً حين ألقى أشخاصاً جدداً."
      },
      {
       "en": "surprised",
       "ar": "متفاجئ",
       "em": "😲",
       "ex": "I’m really surprised to see you here!",
       "exAr": "أنا متفاجئ حقّاً برؤيتك هنا!"
      },
      {
       "en": "bored",
       "ar": "يشعر بالملل",
       "em": "🥱",
       "ex": "I’m bored, the film is very long.",
       "exAr": "أشعر بالملل، الفيلم طويل جدّاً."
      },
      {
       "en": "bow",
       "ar": "ينحني",
       "em": "🙇",
       "ex": "People often bow or nod when they meet new people.",
       "exAr": "غالباً ينحني الناس أو يومئون برؤوسهم حين يلاقون أشخاصاً جدداً."
      },
      {
       "en": "fold",
       "ar": "يعقد / يطوي",
       "em": "🙅",
       "ex": "If you fold your arms, you can look bored.",
       "exAr": "إن عقدتَ ذراعيك فقد تبدو ضجراً."
      },
      {
       "en": "arms",
       "ar": "ذراعان",
       "em": "💪",
       "ex": "Folding your arms will make you look bored.",
       "exAr": "عقد ذراعيك يجعلك تبدو ضجراً."
      },
      {
       "en": "important",
       "ar": "مهمّ",
       "em": "⭐",
       "ex": "Body language is important when you meet someone.",
       "exAr": "لغة الجسد مهمّة حين تلاقي أحداً."
      },
      {
       "en": "nod",
       "ar": "يومئ برأسه",
       "em": "🙆",
       "ex": "In some countries, people nod when they meet new people.",
       "exAr": "في بعض البلدان يومئ الناس برؤوسهم حين يلاقون أشخاصاً جدداً."
      },
      {
       "en": "shake hands",
       "ar": "يصافح",
       "em": "🤝",
       "ex": "Men often shake hands and women sometimes do too.",
       "exAr": "الرجال غالباً يتصافحون والنساء أحياناً كذلك."
      },
      {
       "en": "upset",
       "ar": "منزعج / حزين",
       "em": "😢",
       "ex": "Ali is crying, he must be upset.",
       "exAr": "عليّ يبكي، لا بدّ أنّه حزين."
      },
      {
       "en": "way",
       "ar": "طريقة",
       "em": "🛤️",
       "ex": "A smile is the best way to say hello in any language!",
       "exAr": "الابتسامة أفضل طريقة لقول مرحباً بأيّ لغة!"
      }
     ],
     "reading": {
      "title": "Saying hello around the world",
      "paras": [
       {
        "en": "Men often shake hands and women sometimes do too. In the UK, men don’t often shake hands when they meet friends but they always do when they meet new people. Do you sometimes shake hands with new people?",
        "ar": "غالباً يتصافح الرجال وتفعل النساء ذلك أحياناً أيضاً. في بريطانيا لا يتصافح الرجال غالباً حين يلاقون أصدقاءهم لكنّهم يفعلون ذلك دائماً حين يلاقون أشخاصاً جدداً. هل تصافح أحياناً أشخاصاً جدداً؟"
       },
       {
        "en": "In some countries, they never shake hands. They don’t usually touch and they can be upset if you touch them. In those countries, people often bow or nod when they meet new people.",
        "ar": "في بعض البلدان لا يتصافحون أبداً. لا يلمسون بعضهم عادةً وقد ينزعجون إن لمستهم. في تلك البلدان غالباً ينحني الناس أو يومئون برؤوسهم حين يلاقون أشخاصاً جدداً."
       },
       {
        "en": "Mr. Lee: Mr. Angchuang! Nice to see you again! How are you? Mr. Angchuang: It’s great to see you again too. I’m not too bad. How are you? Mr. Lee: Very well, thank you. You must come and visit some time. Mr. Angchuang: I’d like that, thank you.",
        "ar": "السيّد لي: سيّد أنغتشوانغ! سعيد برؤيتك مجدّداً! كيف حالك؟ السيّد أنغتشوانغ: من الرائع أن أراك مجدّداً أنت أيضاً. لستُ بحال سيّئة. كيف حالك؟ السيّد لي: بخير جدّاً، شكراً. يجب أن تأتي لزيارتنا في وقتٍ ما. السيّد أنغتشوانغ: يسعدني ذلك، شكراً."
       },
       {
        "en": "Body language is important when you meet someone. Folding your arms or not smiling will make you look bored. Not looking at the other person can make you look bored too. A smile is always very important. It’s the best way to say hello in any language!",
        "ar": "لغة الجسد مهمّة حين تلاقي أحداً. عقد ذراعيك أو عدم الابتسام يجعلك تبدو ضجراً. وعدم النظر إلى الشخص الآخر قد يجعلك تبدو ضجراً أيضاً. الابتسامة مهمّة جدّاً دائماً. إنّها أفضل طريقة لقول مرحباً بأيّ لغة!"
       }
      ],
      "questions": [
       {
        "q": "In the UK, when do men always shake hands?",
        "o": [
         "When they meet friends.",
         "When they meet new people.",
         "When they say goodbye."
        ],
        "a": 1
       },
       {
        "q": "What can happen if you touch people in some countries?",
        "o": [
         "They can be upset.",
         "They always shake hands.",
         "They always smile."
        ],
        "a": 0
       },
       {
        "q": "What do people often do in those countries?",
        "o": [
         "They kiss their friends.",
         "They fold their arms.",
         "They bow or nod."
        ],
        "a": 2
       },
       {
        "q": "What can make you look bored?",
        "o": [
         "Smiling",
         "Shaking hands",
         "Folding your arms"
        ],
        "a": 2
       },
       {
        "q": "What does Mr. Lee say to Mr. Angchuang at the end?",
        "o": [
         "You must come and visit some time.",
         "Please sit down.",
         "Go home now."
        ],
        "a": 0
       },
       {
        "tf": true,
        "q": "A smile is always very important."
       },
       {
        "tf": false,
        "q": "In the UK, men never shake hands with new people."
       }
      ]
     },
     "rules": [
      {
       "title": "Adverbs of frequency",
       "titleAr": "ظروف التكرار",
       "explain": "نستعمل <b>always, usually, often, sometimes, never</b> لنقول <b>كم مرّة</b> يحدث الشيء. نضعها <b>بعد</b> am / is / are لكن <b>قبل</b> الأفعال الأخرى.",
       "form": "Subject + adverb + verb  |  Subject + be + adverb",
       "examples": [
        {
         "en": "I **usually** smile when I meet new people.",
         "ar": "أبتسم عادةً حين ألقى أشخاصاً جدداً."
        },
        {
         "en": "She **sometimes** hugs her friends.",
         "ar": "تعانق صديقاتها أحياناً."
        },
        {
         "en": "I am **often** quiet when I meet new people.",
         "ar": "أكون هادئاً غالباً حين ألقى أشخاصاً جدداً."
        },
        {
         "en": "They aren’t **usually** happy to meet new people.",
         "ar": "ليسوا سعداء عادةً بلقاء أشخاص جدد."
        }
       ],
       "questions": [
        {
         "q": "He ___ in the park on Fridays.",
         "o": [
          "often plays",
          "plays often",
          "often play"
         ],
         "a": 0
        },
        {
         "q": "She is ___ late for school.",
         "o": [
          "never is",
          "never",
          "is never"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "We ___ kiss our friends. (always)",
         "a": [
          "always"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "I",
          "usually",
          "go",
          "to",
          "school",
          "by",
          "bus."
         ]
        },
        {
         "q": "Which sentence is correct?",
         "o": [
          "I smile always at my friends.",
          "Always I smile at my friends.",
          "I always smile at my friends."
         ],
         "a": 2
        }
       ]
      },
      {
       "title": "Question mark and full stop",
       "titleAr": "علامة الاستفهام والنقطة",
       "explain": "كل <b>سؤال</b> ينتهي بعلامة استفهام <b>?</b> وكل <b>جملة خبرية</b> تنتهي بنقطة <b>.</b> ونبدأ كل جملة بحرف كبير.",
       "form": "Statement.  |  Question?",
       "examples": [
        {
         "en": "Do you often see your cousin**?**",
         "ar": "هل ترى ابن عمّك كثيراً؟"
        },
        {
         "en": "I always stay with him in the summer**.**",
         "ar": "أبقى معه دائماً في الصيف."
        },
        {
         "en": "How do you usually go to school**?**",
         "ar": "كيف تذهب إلى المدرسة عادةً؟"
        },
        {
         "en": "I usually go by bus**.**",
         "ar": "أذهب عادةً بالحافلة."
        }
       ],
       "questions": [
        {
         "q": "How do we end a question?",
         "o": [
          "With a full stop",
          "With a question mark",
          "With a comma"
         ],
         "a": 1
        },
        {
         "q": "How do we end a sentence that is not a question?",
         "o": [
          "With a full stop",
          "With a question mark",
          "With a capital letter"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "Write the mark at the end of ‘Where do you live’: ___",
         "a": [
          "?"
         ]
        },
        {
         "tf": true,
         "q": "A question ends with a question mark."
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "How",
          "often",
          "do",
          "you",
          "see",
          "your",
          "grandparents?"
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
         "hug",
         "يعانق"
        ],
        [
         "smile",
         "يبتسم"
        ],
        [
         "bow",
         "ينحني"
        ],
        [
         "nod",
         "يومئ برأسه"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة upset؟",
       "o": [
        "مسرور",
        "مهمّ",
        "منزعج / حزين"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "People in some countries bow or nod when they meet new people.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Folding your arms makes you look happy.",
       "why": "عقد الذراعين يجعلك تبدو ضجراً.",
       "lv": "easy"
      },
      {
       "q": "‘Perhaps’ means ___.",
       "o": [
        "دائماً",
        "أبداً",
        "ربّما"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "A smile is the best ___ to say hello.",
       "a": [
        "way"
       ],
       "lv": "medium"
      },
      {
       "q": "She ___ hugs her friends. (sometimes)",
       "o": [
        "sometimes",
        "is sometimes",
        "does sometimes"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Young",
        "people",
        "don’t",
        "often",
        "shake",
        "hands."
       ],
       "lv": "medium"
      },
      {
       "q": "The word for the opposite of «always» is ___.",
       "o": [
        "often",
        "never",
        "usually"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "I’m really ___ to see you here! (surprised / pleased)",
       "a": [
        "surprised",
        "pleased"
       ],
       "lv": "medium"
      },
      {
       "q": "Choose the correct sentence:",
       "o": [
        "He never is bored.",
        "He is never bored.",
        "Never he is bored."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "What",
        "do",
        "you",
        "usually",
        "do",
        "when",
        "you",
        "meet",
        "a",
        "friend?"
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "The plural of «woman» is ___.",
       "a": [
        "women"
       ],
       "lv": "hard"
      },
      {
       "q": "Which is true about body language?",
       "o": [
        "You should always fold your arms.",
        "Never look at the other person.",
        "A smile is the best way to say hello."
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "In the UK, men always shake hands with friends.",
       "why": "في بريطانيا لا يتصافح الرجال غالباً مع الأصدقاء.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "2": {
   "title": "لغات العالم",
   "titleEn": "World languages",
   "lessons": [
    {
     "id": "2-1",
     "title": "World languages",
     "titleAr": "لغات العالم",
     "vocab": [
      {
       "en": "Chinese",
       "ar": "الصينية",
       "em": "🇨🇳",
       "ex": "I think learning Chinese is really hard.",
       "exAr": "أظنّ أنّ تعلّم الصينية صعب حقّاً."
      },
      {
       "en": "communicate",
       "ar": "يتواصل",
       "em": "💬",
       "ex": "Jake is learning Arabic to communicate with lots of people.",
       "exAr": "يتعلّم جيك العربية ليتواصل مع كثيرين."
      },
      {
       "en": "different",
       "ar": "مختلف",
       "em": "🔀",
       "ex": "People in Palestine speak different Arabic from people in Egypt.",
       "exAr": "يتكلّم الناس في فلسطين عربية مختلفة عن الناس في مصر."
      },
      {
       "en": "hard",
       "ar": "صعب",
       "em": "💪",
       "ex": "I think learning Chinese is really hard.",
       "exAr": "أظنّ أنّ تعلّم الصينية صعب حقّاً."
      },
      {
       "en": "learn",
       "ar": "يتعلّم",
       "em": "📚",
       "ex": "What languages are you learning?",
       "exAr": "ما اللغات التي تتعلّمها؟"
      },
      {
       "en": "number",
       "ar": "عدد / رقم",
       "em": "🔢",
       "ex": "The number of Arabic speakers is rising all over the world.",
       "exAr": "عدد الناطقين بالعربية يرتفع في العالم كلّه."
      },
      {
       "en": "prepare",
       "ar": "يُعِدّ / يهيّئ",
       "em": "🧰",
       "ex": "Learning Arabic will prepare me for the future!",
       "exAr": "تعلّم العربية سيُعِدّني للمستقبل!"
      },
      {
       "en": "standard",
       "ar": "فصيح / معياري",
       "em": "📏",
       "ex": "Jake is studying standard Arabic.",
       "exAr": "يدرس جيك العربية الفصحى."
      },
      {
       "en": "United Nations",
       "ar": "الأمم المتّحدة",
       "em": "🇺🇳",
       "ex": "The United Nations uses six different languages.",
       "exAr": "تستعمل الأمم المتّحدة ستّ لغات مختلفة."
      },
      {
       "en": "artist",
       "ar": "فنّان",
       "em": "🎨",
       "ex": "Scientists, doctors, businessmen and artists use English.",
       "exAr": "العلماء والأطبّاء ورجال الأعمال والفنّانون يستعملون الإنجليزية."
      },
      {
       "en": "billion",
       "ar": "مليار",
       "em": "💯",
       "ex": "About two billion people speak English.",
       "exAr": "نحو ملياري شخص يتكلّمون الإنجليزية."
      },
      {
       "en": "businessman",
       "ar": "رجل أعمال",
       "em": "💼",
       "ex": "A businessman often speaks English when he meets people from other countries.",
       "exAr": "غالباً يتكلّم رجل الأعمال الإنجليزية حين يلاقي أناساً من بلدان أخرى."
      },
      {
       "en": "leader",
       "ar": "قائد / زعيم",
       "em": "🧑‍💼",
       "ex": "Palestinian leaders speak English when they meet to talk about our country.",
       "exAr": "يتكلّم القادة الفلسطينيون الإنجليزية حين يلتقون للحديث عن بلدنا."
      },
      {
       "en": "Middle East",
       "ar": "الشرق الأوسط",
       "em": "🗺️",
       "ex": "Arabic is spoken in the Middle East and North Africa.",
       "exAr": "تُتكلَّم العربية في الشرق الأوسط وشمال أفريقيا."
      },
      {
       "en": "Russian",
       "ar": "الروسية",
       "em": "🇷🇺",
       "ex": "The number of Russian speakers is falling.",
       "exAr": "عدد الناطقين بالروسية يتناقص."
      },
      {
       "en": "technology",
       "ar": "التكنولوجيا",
       "em": "💻",
       "ex": "English is the language of science and technology.",
       "exAr": "الإنجليزية لغة العلم والتكنولوجيا."
      }
     ],
     "reading": {
      "title": "Arabic and English in the world",
      "paras": [
       {
        "en": "Arabic is a world language. About 400 million people speak Arabic in the countries of the Middle East and North Africa. Many millions more around the world understand some Arabic because it is the language of the Holy Qur’an.",
        "ar": "العربية لغة عالمية. يتكلّم العربية نحو ٤٠٠ مليون شخص في بلدان الشرق الأوسط وشمال أفريقيا. وملايين آخرون حول العالم يفهمون بعض العربية لأنها لغة القرآن الكريم."
       },
       {
        "en": "The number of speakers of a world language is always changing because the world is changing. The number of Arabic speakers is rising every year. But the number of Russian speakers is falling. English is like Arabic: the number is rising.",
        "ar": "عدد الناطقين بلغة عالمية يتغيّر دائماً لأنّ العالم يتغيّر. عدد الناطقين بالعربية يرتفع كلّ سنة. لكنّ عدد الناطقين بالروسية يتناقص. والإنجليزية مثل العربية: العدد يرتفع."
       },
       {
        "en": "More and more people are communicating in English every day. Why? Because people from different countries often speak English when they meet. Palestinian leaders speak English when they meet to talk about our country.",
        "ar": "يتواصل المزيد من الناس بالإنجليزية كلّ يوم. لماذا؟ لأنّ الناس من بلدان مختلفة يتكلّمون الإنجليزية غالباً حين يلتقون. ويتكلّم القادة الفلسطينيون الإنجليزية حين يلتقون للحديث عن بلدنا."
       },
       {
        "en": "It is the language of science and technology – the language scientists, doctors, businessmen and artists use. About two billion people speak English in countries like Britain, the United States, Australia and India. Many more are learning it in schools all over the world.",
        "ar": "إنّها لغة العلم والتكنولوجيا؛ لغة يستعملها العلماء والأطبّاء ورجال الأعمال والفنّانون. يتكلّم الإنجليزية نحو ملياري شخص في بلدان مثل بريطانيا والولايات المتّحدة وأستراليا والهند. والمزيد يتعلّمونها في المدارس حول العالم."
       }
      ],
      "questions": [
       {
        "q": "What is the language of the Holy Qur’an?",
        "o": [
         "English",
         "Arabic",
         "Russian"
        ],
        "a": 1
       },
       {
        "q": "Why is the number of speakers of a world language always changing?",
        "o": [
         "Because the world is changing.",
         "Because people forget languages.",
         "Because schools are closed."
        ],
        "a": 0
       },
       {
        "q": "Which number is falling?",
        "o": [
         "The number of Arabic speakers",
         "The number of English speakers",
         "The number of Russian speakers"
        ],
        "a": 2
       },
       {
        "q": "Who speaks English when they meet to talk about Palestine?",
        "o": [
         "Only teachers",
         "Only tourists",
         "Palestinian leaders"
        ],
        "a": 2
       },
       {
        "q": "About how many people speak English?",
        "o": [
         "Two billion",
         "Two hundred",
         "Two thousand"
        ],
        "a": 0
       },
       {
        "tf": false,
        "q": "The language of technology is Arabic."
       },
       {
        "tf": true,
        "q": "The number of Arabic speakers is rising every year."
       }
      ]
     },
     "rules": [
      {
       "title": "Present continuous",
       "titleAr": "المضارع المستمر",
       "explain": "نستعمل <b>am / is / are + verb-ing</b> لفعل يحدث <b>الآن</b> ولشيء <b>يتغيّر</b> هذه الأيّام.",
       "form": "Subject + am / is / are + verb-ing",
       "examples": [
        {
         "en": "I’m **learning** standard Arabic these days.",
         "ar": "أتعلّم العربية الفصحى هذه الأيّام."
        },
        {
         "en": "The number of English speakers is **increasing**.",
         "ar": "عدد الناطقين بالإنجليزية يزداد."
        },
        {
         "en": "We’re **preparing** our future!",
         "ar": "نحن نُعِدّ مستقبلنا!"
        },
        {
         "en": "Is he **visiting** more countries?",
         "ar": "هل يزور بلداناً أكثر؟"
        }
       ],
       "questions": [
        {
         "q": "We ___ learning English and Arabic.",
         "o": [
          "is",
          "are",
          "am"
         ],
         "a": 1
        },
        {
         "q": "The world ___ changing very quickly.",
         "o": [
          "are",
          "is",
          "am"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "My sister ___ growing up quickly! (is / are)",
         "a": [
          "is"
         ]
        },
        {
         "q": "Which sentence about languages is right?",
         "o": [
          "They is learning Chinese.",
          "They learning are Chinese.",
          "They are learning Chinese."
         ],
         "a": 2
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Are",
          "you",
          "using",
          "English",
          "outside",
          "school?"
         ]
        }
       ]
      },
      {
       "title": "Contractions",
       "titleAr": "الاختصارات",
       "explain": "نستعمل الاختصارات <b>I’m, you’re, he’s, she’s, we’re, they’re</b> في الكلام وحين نكتب كلام شخص يتحدّث.",
       "form": "I am → I’m  |  they are → they’re",
       "examples": [
        {
         "en": "**I’m** listening to different kinds of music.",
         "ar": "أستمع إلى أنواع مختلفة من الموسيقى."
        },
        {
         "en": "**They’re** learning English at school.",
         "ar": "إنّهم يتعلّمون الإنجليزية في المدرسة."
        },
        {
         "en": "**We’re** speaking more languages.",
         "ar": "نتكلّم لغات أكثر."
        },
        {
         "en": "**She’s** studying Chinese.",
         "ar": "هي تدرس الصينية."
        }
       ],
       "questions": [
        {
         "q": "The short form of «they are» is ___.",
         "o": [
          "they’re",
          "their",
          "there’s"
         ],
         "a": 0
        },
        {
         "q": "The short form of «I am» is ___.",
         "o": [
          "I’ll",
          "I’m",
          "I’d"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "we are → ___",
         "a": [
          "we’re"
         ]
        },
        {
         "q": "Which is written correctly?",
         "o": [
          "They’re learning English.",
          "Theyre learning English.",
          "They’are learning English."
         ],
         "a": 0
        },
        {
         "tf": true,
         "q": "We write ‘you’re’ for ‘you are’."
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
         "billion",
         "مليار"
        ],
        [
         "leader",
         "قائد"
        ],
        [
         "artist",
         "فنّان"
        ],
        [
         "technology",
         "التكنولوجيا"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة communicate؟",
       "o": [
        "يُعِدّ",
        "يتعلّم",
        "يتواصل"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "English is like Arabic: the number of speakers is rising.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Arabic is the language of technology in the world.",
       "why": "في النصّ أنّ الإنجليزية لغة العلم والتكنولوجيا.",
       "lv": "easy"
      },
      {
       "q": "‘Standard Arabic’ means ___.",
       "o": [
        "العربية الدارجة",
        "اللغة الصينية",
        "العربية الفصحى"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "We ___ learning English now. (are)",
       "a": [
        "are"
       ],
       "lv": "medium"
      },
      {
       "q": "The number of Russian speakers is ___.",
       "o": [
        "falling",
        "rising",
        "growing"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "The",
        "world",
        "is",
        "changing",
        "very",
        "quickly."
       ],
       "lv": "medium"
      },
      {
       "q": "Which means the opposite of «easy»?",
       "o": [
        "different",
        "hard",
        "standard"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "They’re = they ___",
       "a": [
        "are"
       ],
       "lv": "medium"
      },
      {
       "q": "Choose the correct question:",
       "o": [
        "Is the number of people goes up?",
        "Is the number of people going up?",
        "Are the number of people going up?"
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "More",
        "and",
        "more",
        "people",
        "are",
        "communicating",
        "in",
        "English."
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Many people are learning Chinese. Learning it is really ___.",
       "a": [
        "hard"
       ],
       "lv": "hard"
      },
      {
       "q": "The United Nations uses ___.",
       "o": [
        "one language",
        "no languages",
        "six different languages"
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "Only people in Britain speak English.",
       "why": "ينطق الإنجليزية ناس في بريطانيا والولايات المتّحدة وأستراليا والهند وغيرها.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "3": {
   "title": "حيوانات مدهشة",
   "titleEn": "Animal magic",
   "lessons": [
    {
     "id": "3-1",
     "title": "Animal magic",
     "titleAr": "حيوانات مدهشة",
     "vocab": [
      {
       "en": "afraid",
       "ar": "خائف",
       "em": "😨",
       "ex": "Julia is afraid of dogs. She doesn’t like them.",
       "exAr": "جوليا تخاف من الكلاب. لا تحبّها."
      },
      {
       "en": "bark",
       "ar": "ينبح",
       "em": "🐕",
       "ex": "Those dogs bark every night!",
       "exAr": "تلك الكلاب تنبح كلّ ليلة!"
      },
      {
       "en": "common",
       "ar": "شائع",
       "em": "👥",
       "ex": "Singing isn’t common in the animal world.",
       "exAr": "الغناء ليس شائعاً في عالم الحيوان."
      },
      {
       "en": "maybe",
       "ar": "ربّما",
       "em": "🤷",
       "ex": "Maybe the dog is barking because it’s happy to see Karama.",
       "exAr": "ربّما ينبح الكلب لأنّه سعيد برؤية كرامة."
      },
      {
       "en": "neck",
       "ar": "رقبة",
       "em": "🦒",
       "ex": "Cool! It’s got a very long neck.",
       "exAr": "رائع! لها رقبة طويلة جدّاً."
      },
      {
       "en": "rub",
       "ar": "يفرك / يحتكّ",
       "em": "🐱",
       "ex": "The cat is rubbing Alice’s leg.",
       "exAr": "القطّة تحتكّ بساق أليس."
      },
      {
       "en": "tail",
       "ar": "ذيل",
       "em": "🐕‍🦺",
       "ex": "Look at his tail. I know he likes it.",
       "exAr": "انظر إلى ذيله. أعرف أنّه يحبّها."
      },
      {
       "en": "warning",
       "ar": "تحذير",
       "em": "⚠️",
       "ex": "Dogs often bark as a warning.",
       "exAr": "غالباً تنبح الكلاب كتحذير."
      },
      {
       "en": "distance",
       "ar": "مسافة",
       "em": "📏",
       "ex": "Some animals communicate over a long distance.",
       "exAr": "بعض الحيوانات تتواصل عبر مسافة طويلة."
      },
      {
       "en": "gorilla",
       "ar": "غوريلا",
       "em": "🦍",
       "ex": "Koko is a very intelligent gorilla.",
       "exAr": "كوكو غوريلا ذكيّة جدّاً."
      },
      {
       "en": "intelligent",
       "ar": "ذكيّ",
       "em": "🧠",
       "ex": "Heba is an intelligent student. She is the first in her class.",
       "exAr": "هبة طالبة ذكيّة. هي الأولى في صفّها."
      },
      {
       "en": "kilometre",
       "ar": "كيلومتر",
       "em": "🛣️",
       "ex": "The noise travels hundreds of kilometres under the sea.",
       "exAr": "يقطع الصوت مئات الكيلومترات تحت البحر."
      },
      {
       "en": "know",
       "ar": "يعرف",
       "em": "💡",
       "ex": "Koko knows about one thousand signs.",
       "exAr": "تعرف كوكو نحو ألف إشارة."
      },
      {
       "en": "popular",
       "ar": "شائع / محبوب",
       "em": "🌟",
       "ex": "Stories about people talking to animals are popular in English.",
       "exAr": "القصص عن أناس يكلّمون الحيوانات شائعة في الإنجليزية."
      },
      {
       "en": "story",
       "ar": "قصّة",
       "em": "📖",
       "ex": "Yesterday, I read an interesting story.",
       "exAr": "بالأمس قرأت قصّة مشوّقة."
      }
     ],
     "reading": {
      "title": "How animals communicate",
      "paras": [
       {
        "en": "Animals talk to people in different ways and some people learn to understand. Koko is a very intelligent gorilla. She lives with some scientists in the United States. She knows about one thousand signs and she understands about two thousand words in English.",
        "ar": "تتحدّث الحيوانات إلى الناس بطرق مختلفة وبعض الناس يتعلّمون أن يفهموها. كوكو غوريلا ذكيّة جدّاً. تعيش مع بعض العلماء في الولايات المتّحدة. تعرف نحو ألف إشارة وتفهم نحو ألفي كلمة بالإنجليزية."
       },
       {
        "en": "Many animals, like dogs, cats and elephants, make a noise to communicate and some animals communicate over a long distance. Whales make a sound like singing and the noise travels hundreds of kilometres under the sea to other whales.",
        "ar": "كثير من الحيوانات مثل الكلاب والقطط والفيلة تُصدر صوتاً لتتواصل، وبعضها يتواصل عبر مسافة طويلة. تُصدر الحيتان صوتاً يشبه الغناء ويقطع الصوت مئات الكيلومترات تحت البحر إلى حيتان أخرى."
       },
       {
        "en": "Some animals communicate in other ways. Bees dance when they find food. Then other bees know what direction to go in.",
        "ar": "بعض الحيوانات تتواصل بطرق أخرى. ترقص النحل حين تجد الطعام. عندها تعرف النحلات الأخرى أيّ اتّجاه تسلك."
       },
       {
        "en": "Stories about people talking to and understanding animals are popular in English. Three famous stories are Tarzan, The Jungle Book and the Doctor Dolittle books. Doctor Dolittle is a scientist with many animal friends. He talks to them in their languages.",
        "ar": "القصص عن أناس يتحدّثون إلى الحيوانات ويفهمونها شائعة في الإنجليزية. ومن القصص الشهيرة طرزان وكتاب الغابة وكتب الدكتور دوليتل. الدكتور دوليتل عالِم له أصدقاء كثيرون من الحيوانات. يكلّمهم بلغاتهم."
       }
      ],
      "questions": [
       {
        "q": "Where does Koko live?",
        "o": [
         "In a school in Palestine",
         "With scientists in the United States",
         "In a jungle in Africa"
        ],
        "a": 1
       },
       {
        "q": "About how many English words does Koko understand?",
        "o": [
         "Two thousand",
         "Ten",
         "One hundred"
        ],
        "a": 0
       },
       {
        "q": "How far does a whale’s noise travel?",
        "o": [
         "A few metres",
         "Thousands of kilometres",
         "Hundreds of kilometres"
        ],
        "a": 2
       },
       {
        "q": "Why do bees dance?",
        "o": [
         "They are happy to see people.",
         "They are afraid.",
         "They find food."
        ],
        "a": 2
       },
       {
        "q": "Who is Doctor Dolittle?",
        "o": [
         "A scientist with many animal friends",
         "A very intelligent gorilla",
         "A famous singer"
        ],
        "a": 0
       },
       {
        "tf": true,
        "q": "Elephants make a noise to communicate."
       },
       {
        "tf": false,
        "q": "The noise that whales make travels thousands of kilometres."
       }
      ]
     },
     "rules": [
      {
       "title": "Stative verbs (thinking and liking)",
       "titleAr": "أفعال الحالة (التفكير والحبّ)",
       "explain": "أفعال <b>think, know, understand, like, love, want, hear, mean</b> نادراً ما تأتي في المضارع المستمر، بل نستعمل <b>المضارع البسيط</b> حتى لو حدث الأمر الآن.",
       "form": "I + like / know / want (not I’m liking)",
       "examples": [
        {
         "en": "I **think** it’s angry!",
         "ar": "أظنّ أنّه غاضب!"
        },
        {
         "en": "We don’t always **know** what they’re saying.",
         "ar": "لا نعرف دائماً ماذا يقولون."
        },
        {
         "en": "She **loves** cats.",
         "ar": "هي تحبّ القطط."
        },
        {
         "en": "Do you **hear** that noise?",
         "ar": "هل تسمع ذلك الصوت؟"
        }
       ],
       "questions": [
        {
         "q": "I ___ dogs very much. (don’t like)",
         "o": [
          "’m not liking",
          "don’t like",
          "am not like"
         ],
         "a": 1
        },
        {
         "q": "She ___ cats.",
         "o": [
          "is loving",
          "loves",
          "love"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Do you ___ that noise? (hear)",
         "a": [
          "hear"
         ]
        },
        {
         "q": "We’re watching a film and we ___ it. It’s good.",
         "o": [
          "’re loving",
          "love",
          "loving"
         ],
         "a": 1
        },
        {
         "q": "He ___ a book in English but he doesn’t understand much.",
         "o": [
          "’s reading",
          "is read",
          "reading"
         ],
         "a": 0
        }
       ]
      },
      {
       "title": "Giving an opinion",
       "titleAr": "إبداء الرأي",
       "explain": "نقول <b>I think …</b> لنعبّر عن رأينا، ونجيب بـ <b>I think so</b> أو <b>I don’t think so</b>، ونسأل <b>What do you think of …?</b> و<b>What do you mean?</b>",
       "form": "I think + sentence",
       "examples": [
        {
         "en": "I **think** it’s interesting.",
         "ar": "أظنّ أنّه مثير للاهتمام."
        },
        {
         "en": "What do you **think** of this?",
         "ar": "ما رأيك في هذا؟"
        },
        {
         "en": "I **don’t think** so.",
         "ar": "لا أظنّ ذلك."
        },
        {
         "en": "What do you **mean**?",
         "ar": "ماذا تقصد؟"
        }
       ],
       "questions": [
        {
         "q": "‘What do you think of this song?’ A good answer is ___.",
         "o": [
          "I think it’s great.",
          "I thinking so.",
          "It’s thinks great."
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "Do you think the dog likes the ball? – I ___ so. (think)",
         "a": [
          "think"
         ]
        },
        {
         "q": "To ask for the meaning you say ‘What do you ___?’",
         "o": [
          "means",
          "meaning",
          "mean"
         ],
         "a": 2
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "I",
          "don’t",
          "think",
          "so."
         ]
        },
        {
         "tf": true,
         "q": "‘I don’t think so’ means ‘أظنّ أنّ الجواب لا’."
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
         "neck",
         "رقبة"
        ],
        [
         "tail",
         "ذيل"
        ],
        [
         "afraid",
         "خائف"
        ],
        [
         "story",
         "قصّة"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة bark؟",
       "o": [
        "يفرك",
        "يعرف",
        "ينبح"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Koko is a very intelligent gorilla.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Bees dance when they are afraid.",
       "why": "ترقص النحل حين تجد الطعام.",
       "lv": "easy"
      },
      {
       "q": "A giraffe is a tall animal with a long ___.",
       "o": [
        "neck",
        "story",
        "warning"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "Dogs often bark as a ___. (warning)",
       "a": [
        "warning"
       ],
       "lv": "medium"
      },
      {
       "q": "Singing isn’t ___ in the animal world.",
       "o": [
        "popular here",
        "common",
        "afraid"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Whales",
        "make",
        "a",
        "sound",
        "like",
        "singing."
       ],
       "lv": "medium"
      },
      {
       "q": "The baby is crying, ___ he is hungry.",
       "o": [
        "but",
        "because",
        "or"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "She ___ cats. (love)",
       "a": [
        "loves"
       ],
       "lv": "medium"
      },
      {
       "q": "Which sentence is right?",
       "o": [
        "We are loving our country.",
        "We loves our country.",
        "We love our country."
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "What",
        "do",
        "you",
        "mean?"
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Many animals communicate over a long ___. (distance)",
       "a": [
        "distance"
       ],
       "lv": "hard"
      },
      {
       "q": "The noise that whales make travels ___ under the sea.",
       "o": [
        "hundreds of kilometres",
        "a few metres",
        "thousands of hours"
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "We say ‘I’m knowing’ in English.",
       "why": "know من أفعال الحالة ولا تأتي في المستمر: نقول I know.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "4": {
   "title": "ابقَ على اتصال",
   "titleEn": "Keep in touch!",
   "lessons": [
    {
     "id": "4-1",
     "title": "Keep in touch!",
     "titleAr": "ابقَ على اتصال",
     "vocab": [
      {
       "en": "chat",
       "ar": "يدردش",
       "em": "💬",
       "ex": "She loves to chat with her friends.",
       "exAr": "تحبّ أن تدردش مع صديقاتها."
      },
      {
       "en": "come over",
       "ar": "يأتي للزيارة",
       "em": "🚪",
       "ex": "Please come over to see me on my birthday.",
       "exAr": "من فضلك تعال لزيارتي في عيد ميلادي."
      },
      {
       "en": "double",
       "ar": "مضاعف / مكرّر",
       "em": "2️⃣",
       "ex": "My phone number is double six.",
       "exAr": "رقم هاتفي فيه ستّة مكرّرة."
      },
      {
       "en": "half",
       "ar": "نصف",
       "em": "½",
       "ex": "I’ll be there in half an hour.",
       "exAr": "سأكون هناك بعد نصف ساعة."
      },
      {
       "en": "message",
       "ar": "رسالة",
       "em": "✉️",
       "ex": "There’s a message for you from Sara.",
       "exAr": "هناك رسالة لك من سارة."
      },
      {
       "en": "moment",
       "ar": "لحظة",
       "em": "⏳",
       "ex": "Wait a moment, please.",
       "exAr": "انتظر لحظة من فضلك."
      },
      {
       "en": "postcard",
       "ar": "بطاقة بريدية",
       "em": "📮",
       "ex": "She’s sending me a postcard from France!",
       "exAr": "هي ترسل لي بطاقة بريدية من فرنسا!"
      },
      {
       "en": "wrong",
       "ar": "خاطئ",
       "em": "❌",
       "ex": "The woman says Rania has the wrong number.",
       "exAr": "تقول المرأة إنّ رانيا اتّصلت برقم خاطئ."
      },
      {
       "en": "address",
       "ar": "عنوان",
       "em": "🏠",
       "ex": "I don’t have her address so I can’t send her a postcard.",
       "exAr": "ليس لديّ عنوانها فلا أستطيع أن أرسل لها بطاقة."
      },
      {
       "en": "contacts",
       "ar": "جهات الاتصال",
       "em": "📒",
       "ex": "Please save it in the contacts on your phone.",
       "exAr": "من فضلك احفظه في جهات الاتصال في هاتفك."
      },
      {
       "en": "save",
       "ar": "يحفظ",
       "em": "💾",
       "ex": "Both girls save Iqbal’s number on their phones.",
       "exAr": "تحفظ الفتاتان رقم إقبال في هاتفيهما."
      },
      {
       "en": "call",
       "ar": "يتّصل / مكالمة",
       "em": "📞",
       "ex": "Talk to her and then give me a call.",
       "exAr": "تحدّثي معها ثمّ اتّصلي بي."
      }
     ],
     "reading": {
      "title": "A postcard from Iqbal",
      "paras": [
       {
        "en": "Rania is visiting Huda at her home. They are reading a postcard from their friend Iqbal to Huda. Rania wants to know why Iqbal didn’t send her a postcard.",
        "ar": "رانيا تزور هدى في بيتها. وهما تقرآن بطاقة بريدية من صديقتهما إقبال إلى هدى. تريد رانيا أن تعرف لماذا لم يرسل لها إقبال بطاقة."
       },
       {
        "en": "Dear Huda, How are things? I hope your family is well. We’re in our new house now so I’m sending you my new phone number. Please save it in the contacts on your phone. This way you don’t lose it.",
        "ar": "عزيزتي هدى، كيف الأحوال؟ آمل أن تكون عائلتك بخير. نحن في بيتنا الجديد الآن لذلك أرسل لك رقم هاتفي الجديد. من فضلك احفظيه في جهات الاتصال في هاتفك. بهذه الطريقة لا تضيّعينه."
       },
       {
        "en": "Please give my number to Rania too. I don’t have her address so I can’t send her a postcard. Why don’t you and Rania come over here to see me? How about next Saturday? Talk to her and then give me a call. See you soon. Love, Iqbal",
        "ar": "من فضلك أعطي رقمي لرانيا أيضاً. ليس لديّ عنوانها فلا أستطيع أن أرسل لها بطاقة. لماذا لا تأتيان أنتِ ورانيا لزيارتي؟ ما رأيكما بيوم السبت القادم؟ تحدّثي معها ثمّ اتّصلي بي. أراكما قريباً. مع الحبّ، إقبال"
       },
       {
        "en": "Now Rania understands – Iqbal didn’t have her address! Both girls save Iqbal’s number in the contacts on their mobile phones. When Rania gets home she will send her address to Iqbal in a text message. Now they are going to phone Iqbal together so they can talk about next Saturday.",
        "ar": "الآن فهمت رانيا: لم يكن لدى إقبال عنوانها! تحفظ الفتاتان رقم إقبال في جهات الاتصال في هاتفيهما. وحين تصل رانيا إلى البيت سترسل عنوانها إلى إقبال برسالة نصّية. والآن ستتّصلان بإقبال معاً لتتحدّثا عن يوم السبت القادم."
       }
      ],
      "questions": [
       {
        "q": "Why didn’t Iqbal send Rania a postcard?",
        "o": [
         "He forgot her name.",
         "He didn’t have her address.",
         "He lost the postcard."
        ],
        "a": 1
       },
       {
        "q": "Who is the postcard to?",
        "o": [
         "Huda",
         "Rania",
         "Aunt Alia"
        ],
        "a": 0
       },
       {
        "q": "Where should Huda save Iqbal’s number?",
        "o": [
         "On a postcard",
         "In a book",
         "In the contacts on her phone"
        ],
        "a": 2
       },
       {
        "q": "What does Iqbal want the girls to do next Saturday?",
        "o": [
         "Send him a message",
         "Visit his school",
         "Come over to see him"
        ],
        "a": 2
       },
       {
        "q": "How will Rania send her address to Iqbal?",
        "o": [
         "In a text message",
         "In a postcard",
         "On the telephone only"
        ],
        "a": 0
       },
       {
        "tf": true,
        "q": "Iqbal and his family are in a new house."
       },
       {
        "tf": false,
        "q": "Rania gives Iqbal her address in the postcard."
       }
      ]
     },
     "rules": [
      {
       "title": "Intentions with going to",
       "titleAr": "التعبير عن النيّة بـ going to",
       "explain": "نستعمل <b>am / is / are + going to + verb</b> للتعبير عمّا <b>ننوي</b> أن نفعله قريباً.",
       "form": "Subject + am / is / are + going to + verb",
       "examples": [
        {
         "en": "They are **going to** phone Iqbal together.",
         "ar": "سوف تتّصلان بإقبال معاً."
        },
        {
         "en": "I am **going to** save his number.",
         "ar": "سأحفظ رقمه."
        },
        {
         "en": "She is **going to** send a message.",
         "ar": "ستُرسل رسالة."
        },
        {
         "en": "We are **going to** visit him on Saturday.",
         "ar": "سنزوره يوم السبت."
        }
       ],
       "questions": [
        {
         "q": "They ___ going to phone Iqbal.",
         "o": [
          "is",
          "are",
          "am"
         ],
         "a": 1
        },
        {
         "q": "She is going to ___ a postcard.",
         "o": [
          "sends",
          "send",
          "sending"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "I am going ___ call him tonight. (to)",
         "a": [
          "to"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "We",
          "are",
          "going",
          "to",
          "visit",
          "Iqbal",
          "on",
          "Saturday."
         ]
        },
        {
         "q": "Which sentence shows an intention?",
         "o": [
          "I chat with Sara yesterday.",
          "I chatted going Sara.",
          "I’m going to chat with Sara."
         ],
         "a": 2
        }
       ]
      },
      {
       "title": "Saying phone numbers",
       "titleAr": "قراءة أرقام الهاتف",
       "explain": "نقرأ كلّ رقم وحده. نقرأ <b>0</b> بـ <b>oh</b> أو <b>zero</b>، ونقول <b>double</b> حين يتكرّر الرقم مرّتين.",
       "form": "66 → double six  |  0 → oh / zero",
       "examples": [
        {
         "en": "2265094 → **two two six five zero nine four**",
         "ar": "2265094 تُقرأ: two two six five zero nine four"
        },
        {
         "en": "0066924 → **oh oh double six nine two four**",
         "ar": "0066924 تُقرأ: oh oh double six nine two four"
        },
        {
         "en": "9003453 → **nine double oh three four five three**",
         "ar": "9003453 تُقرأ: nine double oh three four five three"
        }
       ],
       "questions": [
        {
         "q": "66 is read ___.",
         "o": [
          "double six",
          "six one",
          "six six two"
         ],
         "a": 0
        },
        {
         "q": "How do we read 00?",
         "o": [
          "oh one",
          "double oh",
          "zero two"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "77 → ___ seven",
         "a": [
          "double"
         ]
        },
        {
         "q": "How do we read 9003453?",
         "o": [
          "nine double oh three four five three",
          "nine zero three four five three",
          "nine oh oh three four five"
         ],
         "a": 0
        },
        {
         "tf": true,
         "q": "We can say ‘oh’ for the number 0."
        }
       ]
      },
      {
       "title": "Punctuation in messages",
       "titleAr": "علامات الترقيم في الرسائل",
       "explain": "نبدأ الجملة <b>بحرف كبير</b> ونكتب أسماء الأشخاص بحرف كبير، ونضع <b>الفاصلة ,</b> بعد التحيّة ونستعمل <b>علامة الاستفهام ؟</b> في السؤال و<b>علامة التعجّب !</b> للدهشة.",
       "form": "Capital letter … , ? !",
       "examples": [
        {
         "en": "Good morning, Mrs Kamal. Can I speak to Ali, please?",
         "ar": "صباح الخير يا سيّدة كمال. هل أستطيع التحدّث إلى عليّ من فضلك؟"
        },
        {
         "en": "Great idea! We will go to Ahmed’s house.",
         "ar": "فكرة رائعة! سنذهب إلى بيت أحمد."
        },
        {
         "en": "Dear Huda, How are things?",
         "ar": "عزيزتي هدى، كيف الأحوال؟"
        }
       ],
       "questions": [
        {
         "q": "Which sentence is written correctly?",
         "o": [
          "Great idea! We will go on Ahmed’s house.",
          "Great idea! We Ahmed’s will house go to.",
          "Great idea! We will go to Ahmed’s house."
         ],
         "a": 2
        },
        {
         "q": "Names of people begin with a ___ letter.",
         "o": [
          "small",
          "double",
          "capital"
         ],
         "a": 2
        },
        {
         "type": "type",
         "q": "Can I speak to Ali, please___",
         "a": [
          "?"
         ]
        },
        {
         "tf": true,
         "q": "We put a question mark at the end of a question."
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Good",
          "morning,",
          "Mrs",
          "Kamal."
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
         "postcard",
         "بطاقة بريدية"
        ],
        [
         "address",
         "عنوان"
        ],
        [
         "message",
         "رسالة"
        ],
        [
         "save",
         "يحفظ"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة wrong؟",
       "o": [
        "خاطئ",
        "مضاعف",
        "نصف"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Iqbal sent Huda a postcard.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Huda’s phone number is half two.",
       "why": "الرقم في النصّ double two.",
       "lv": "easy"
      },
      {
       "q": "I’ll be there in ___ an hour. (½)",
       "o": [
        "double",
        "half",
        "wrong"
       ],
       "a": 1,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "Please ___ over to see me on my birthday. (come)",
       "a": [
        "come"
       ],
       "lv": "medium"
      },
      {
       "q": "I don’t have her ___ so I can’t send her a postcard.",
       "o": [
        "moment",
        "address",
        "half"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Please",
        "save",
        "it",
        "in",
        "the",
        "contacts",
        "on",
        "your",
        "phone."
       ],
       "lv": "medium"
      },
      {
       "q": "Which is the correct way to read 77?",
       "o": [
        "seven one",
        "seven seven seven",
        "double seven"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "She loves to ___ with her friends. (chat)",
       "a": [
        "chat"
       ],
       "lv": "medium"
      },
      {
       "q": "Which sentence is about a plan?",
       "o": [
        "We are going to call Iqbal.",
        "We called Iqbal yesterday.",
        "We call Iqbal always."
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Huda",
        "sent",
        "this",
        "postcard",
        "to",
        "her",
        "friend."
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "When Rania gets home she ___ send her address. (will)",
       "a": [
        "will"
       ],
       "lv": "hard"
      },
      {
       "q": "What does ‘Wait a moment’ mean?",
       "o": [
        "اذهب الآن",
        "انتظر لحظة",
        "تعال غداً"
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "Rania will send her address in a postcard.",
       "why": "سترسل عنوانها برسالة نصّية.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "5": {
   "title": "هدف!",
   "titleEn": "Goal!",
   "lessons": [
    {
     "id": "5-1",
     "title": "Goal!",
     "titleAr": "هدف!",
     "vocab": [
      {
       "en": "already",
       "ar": "من قبل / بالفعل",
       "em": "✅",
       "ex": "He has already scored three goals.",
       "exAr": "لقد سجّل ثلاثة أهداف بالفعل."
      },
      {
       "en": "goal",
       "ar": "هدف",
       "em": "🥅",
       "ex": "What a great goal!",
       "exAr": "يا له من هدف رائع!"
      },
      {
       "en": "just",
       "ar": "للتوّ",
       "em": "⏱️",
       "ex": "The match has just finished.",
       "exAr": "لقد انتهت المباراة للتوّ."
      },
      {
       "en": "match",
       "ar": "مباراة",
       "em": "⚽",
       "ex": "Is it a good match?",
       "exAr": "هل هي مباراة جيّدة؟"
      },
      {
       "en": "score",
       "ar": "يسجّل / نتيجة",
       "em": "🔢",
       "ex": "The score is 3 : 1.",
       "exAr": "النتيجة ٣ : ١."
      },
      {
       "en": "team",
       "ar": "فريق",
       "em": "👥",
       "ex": "The Egyptian team are winning.",
       "exAr": "الفريق المصري يفوز."
      },
      {
       "en": "win",
       "ar": "يفوز",
       "em": "🏆",
       "ex": "My team are going to win!",
       "exAr": "فريقي سيفوز!"
      },
      {
       "en": "yet",
       "ar": "بعد",
       "em": "❓",
       "ex": "They haven’t scored yet.",
       "exAr": "لم يسجّلوا بعد."
      },
      {
       "en": "player",
       "ar": "لاعب",
       "em": "🏃",
       "ex": "Number seven is my favourite player.",
       "exAr": "الرقم سبعة هو لاعبي المفضّل."
      },
      {
       "en": "favourite",
       "ar": "مفضّل",
       "em": "❤️",
       "ex": "Football is my favourite sport.",
       "exAr": "كرة القدم رياضتي المفضّلة."
      },
      {
       "en": "finish",
       "ar": "ينهي",
       "em": "🏁",
       "ex": "We have just finished this book.",
       "exAr": "لقد أنهينا هذا الكتاب للتوّ."
      },
      {
       "en": "fall over",
       "ar": "يقع / يسقط",
       "em": "🤕",
       "ex": "Oh! He’s fallen over!",
       "exAr": "أوه! لقد وقع!"
      }
     ],
     "reading": {
      "title": "A football match",
      "paras": [
       {
        "en": "Kamal: What are you watching? Basem: Football. The second half has just started. It’s really good! Kamal: Really good? I don’t think so! Football’s boring. Lots of people and a ball … Basem: It’s two teams and a ball. You know that.",
        "ar": "كمال: ماذا تشاهد؟ باسم: كرة القدم. الشوط الثاني بدأ للتوّ. إنّها جيّدة حقّاً! كمال: جيّدة حقّاً؟ لا أظنّ ذلك! كرة القدم مملّة. ناس كثيرون وكرة … باسم: هما فريقان وكرة. أنت تعرف ذلك."
       },
       {
        "en": "Kamal: Sorry, two teams. Is it a good match? Basem: Yes, sit here and watch. The Egyptian team are winning. They have already scored three goals. They’re the team with red shirts. Kamal: Who’s the other team? The team in white. Have they scored? Basem: It’s the Jordanian team. No, they haven’t scored yet. But number seven is great. He’s my favourite player.",
        "ar": "كمال: آسف، فريقان. هل هي مباراة جيّدة؟ باسم: نعم، اجلس هنا وشاهد. الفريق المصري يفوز. لقد سجّلوا ثلاثة أهداف بالفعل. هم الفريق ذو القمصان الحمراء. كمال: من الفريق الآخر؟ الفريق بالأبيض. هل سجّلوا؟ باسم: إنّه الفريق الأردني. لا، لم يسجّلوا بعد. لكنّ الرقم سبعة رائع. إنّه لاعبي المفضّل."
       },
       {
        "en": "Kamal: Oh! He’s fallen over! Kamal: GOAL!! Wow! What a great goal! Basem: A really good goal! The Jordanian team have scored but they haven’t won. The match has just finished.",
        "ar": "كمال: أوه! لقد وقع! كمال: هدف!! رائع! يا له من هدف رائع! باسم: هدف جيّد حقّاً! لقد سجّل الفريق الأردني لكنّه لم يفز. المباراة انتهت للتوّ."
       },
       {
        "en": "Kamal: Never mind. Are there any other matches today? Basem: Yes, the Russian team are playing the United States team at eight o’clock. But you don’t like football! Kamal: I’ve changed my mind.",
        "ar": "كمال: لا يهمّ. هل هناك مباريات أخرى اليوم؟ باسم: نعم، الفريق الروسي يلعب ضدّ فريق الولايات المتّحدة في الساعة الثامنة. لكنّك لا تحبّ كرة القدم! كمال: لقد غيّرتُ رأيي."
       }
      ],
      "questions": [
       {
        "q": "What does Kamal think about football at first?",
        "o": [
         "It’s great.",
         "It’s boring.",
         "It’s too hard."
        ],
        "a": 1
       },
       {
        "q": "Who is winning at first?",
        "o": [
         "The Egyptian team",
         "The Jordanian team",
         "The Russian team"
        ],
        "a": 0
       },
       {
        "q": "How many goals has the Egyptian team scored?",
        "o": [
         "One",
         "Seven",
         "Three"
        ],
        "a": 2
       },
       {
        "q": "What colour are the Egyptian team’s shirts?",
        "o": [
         "White",
         "Green",
         "Red"
        ],
        "a": 2
       },
       {
        "q": "When do the Russian team play the United States team?",
        "o": [
         "At eight o’clock",
         "At seven o’clock",
         "Tomorrow"
        ],
        "a": 0
       },
       {
        "tf": true,
        "q": "The Jordanian team have scored but they haven’t won."
       },
       {
        "tf": false,
        "q": "Kamal doesn’t change his mind about football."
       }
      ]
     },
     "rules": [
      {
       "title": "Present perfect",
       "titleAr": "المضارع التامّ",
       "explain": "نكوّن المضارع التامّ بـ <b>have / has + past participle</b> للحديث عن فعل <b>مضى</b> وله <b>أثر في الحاضر</b>. نضيف <b>-ed</b> للمنتظم (start → started) ونحفظ تصريف الشاذّ (fall → fallen, win → won).",
       "form": "Subject + have / has + past participle",
       "examples": [
        {
         "en": "They **have** just **finished** the match.",
         "ar": "لقد أنهوا المباراة للتوّ."
        },
        {
         "en": "He **has** already **scored** three goals.",
         "ar": "لقد سجّل ثلاثة أهداف بالفعل."
        },
        {
         "en": "The Brazilian team **have won** five times.",
         "ar": "فاز الفريق البرازيلي خمس مرّات."
        },
        {
         "en": "He’s **fallen** over!",
         "ar": "لقد وقع!"
        }
       ],
       "questions": [
        {
         "q": "The past participle of ‘win’ is ___.",
         "o": [
          "winned",
          "won",
          "wins"
         ],
         "a": 1
        },
        {
         "q": "The past participle of ‘fall’ is ___.",
         "o": [
          "fell",
          "fallen",
          "falled"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "My favourite team has ___ a lot of matches this year. (win)",
         "a": [
          "won"
         ]
        },
        {
         "q": "We ___ just finished this book.",
         "o": [
          "has",
          "are",
          "have"
         ],
         "a": 2
        },
        {
         "q": "She ___ changed her mind.",
         "o": [
          "has",
          "have",
          "is"
         ],
         "a": 0
        }
       ]
      },
      {
       "title": "just, already and yet",
       "titleAr": "just وalready وyet",
       "explain": "<b>just</b> = للتوّ و<b>already</b> = بالفعل (في الإثبات) و<b>yet</b> = بعد (في النفي والسؤال، وتأتي في آخر الجملة).",
       "form": "have / has + just / already + past participle  |  haven’t … yet",
       "examples": [
        {
         "en": "They have **just** finished the match.",
         "ar": "لقد أنهوا المباراة للتوّ."
        },
        {
         "en": "He has **already** scored three goals.",
         "ar": "لقد سجّل ثلاثة أهداف بالفعل."
        },
        {
         "en": "They haven’t scored **yet**.",
         "ar": "لم يسجّلوا بعد."
        },
        {
         "en": "I have **already** visited Jerusalem.",
         "ar": "لقد زرتُ القدس من قبل."
        }
       ],
       "questions": [
        {
         "q": "The match has ___ started. (a short time ago)",
         "o": [
          "yet",
          "just",
          "ever"
         ],
         "a": 1
        },
        {
         "q": "They haven’t arrived ___.",
         "o": [
          "yet",
          "already",
          "just"
         ],
         "a": 0
        },
        {
         "type": "type",
         "q": "He has ___ scored three goals. (already)",
         "a": [
          "already"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "I",
          "have",
          "just",
          "finished",
          "this",
          "book."
         ]
        },
        {
         "tf": true,
         "q": "We usually put ‘yet’ at the end of the sentence."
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
         "goal",
         "هدف"
        ],
        [
         "team",
         "فريق"
        ],
        [
         "player",
         "لاعب"
        ],
        [
         "match",
         "مباراة"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة favourite؟",
       "o": [
        "هدف",
        "مباراة",
        "مفضّل"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "The second half of the match has just started.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "The Jordanian team haven’t scored at all by the end.",
       "why": "سجّل الفريق الأردني هدفاً.",
       "lv": "easy"
      },
      {
       "q": "Number seven is Basem’s ___ player.",
       "o": [
        "already",
        "yet",
        "favourite"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "They haven’t scored ___. (yet)",
       "a": [
        "yet"
       ],
       "lv": "medium"
      },
      {
       "q": "The past participle of ‘score’ is ___.",
       "o": [
        "scored",
        "scores",
        "scoring"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "The",
        "match",
        "has",
        "just",
        "finished."
       ],
       "lv": "medium"
      },
      {
       "q": "He has ___ scored three goals.",
       "o": [
        "yet",
        "already",
        "finish"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "I’ve ___ my mind. (change)",
       "a": [
        "changed"
       ],
       "lv": "medium"
      },
      {
       "q": "Which sentence about the red team is right?",
       "o": [
        "The red team has scoring three goals.",
        "The red team have scored three goals.",
        "The red team scored have three goals."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Have",
        "they",
        "scored",
        "yet?"
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Football is a ___ sport for many people. (favourite)",
       "a": [
        "favourite"
       ],
       "lv": "hard"
      },
      {
       "q": "‘Oh! He’s fallen over!’ means ___.",
       "o": [
        "He is winning.",
        "He is going to play.",
        "He is on the ground now."
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "We say ‘I have saw a match’.",
       "why": "الصحيح: I have seen a match.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "6": {
   "title": "معرض الحِرَف",
   "titleEn": "The craft show",
   "lessons": [
    {
     "id": "6-1",
     "title": "The craft show",
     "titleAr": "معرض الحِرَف",
     "vocab": [
      {
       "en": "crafts",
       "ar": "حِرَف يدويّة",
       "em": "🧶",
       "ex": "I like making traditional crafts.",
       "exAr": "أحبّ صنع الحِرَف التقليدية."
      },
      {
       "en": "cut up",
       "ar": "يقطّع",
       "em": "✂️",
       "ex": "Noor has already cut up the cardboard box.",
       "exAr": "لقد قطّعت نور صندوق الكرتون بالفعل."
      },
      {
       "en": "excited",
       "ar": "متحمّس",
       "em": "🤩",
       "ex": "We’re going to Cairo tomorrow! I’m so excited!",
       "exAr": "سنذهب إلى القاهرة غداً! أنا متحمّس جدّاً!"
      },
      {
       "en": "put away",
       "ar": "يرتّب في مكانه",
       "em": "🗄️",
       "ex": "Could you put away the plates, please?",
       "exAr": "هل تضع الصحون في مكانها من فضلك؟"
      },
      {
       "en": "sweep up",
       "ar": "يكنس",
       "em": "🧹",
       "ex": "I’m going to sweep up the dirt now.",
       "exAr": "سأكنس الأوساخ الآن."
      },
      {
       "en": "throw away",
       "ar": "يرمي",
       "em": "🗑️",
       "ex": "Mum! Please, no, don’t throw away my T-shirt!",
       "exAr": "أمّي! من فضلك لا ترمي قميصي!"
      },
      {
       "en": "tidy up",
       "ar": "يرتّب",
       "em": "🧺",
       "ex": "I think I need to tidy up my bedroom.",
       "exAr": "أظنّ أنّي بحاجة إلى ترتيب غرفتي."
      },
      {
       "en": "traditional",
       "ar": "تقليدي",
       "em": "🏺",
       "ex": "The class have made traditional crafts.",
       "exAr": "صنع الصفّ حِرَفاً تقليدية."
      },
      {
       "en": "amazing",
       "ar": "مذهل",
       "em": "🌟",
       "ex": "The traditional craft show was amazing!",
       "exAr": "كان معرض الحِرَف التقليدية مذهلاً!"
      },
      {
       "en": "ceramic",
       "ar": "خزفي / سيراميك",
       "em": "🍶",
       "ex": "Jerusalem is famous for making ceramic things.",
       "exAr": "القدس مشهورة بصنع الأدوات الخزفية."
      },
      {
       "en": "clay",
       "ar": "طين",
       "em": "🟤",
       "ex": "She made some amazing bowls from clay.",
       "exAr": "صنعت أوعية مذهلة من الطين."
      },
      {
       "en": "fascinating",
       "ar": "آسر / رائع",
       "em": "😍",
       "ex": "The bowls were fascinating to look at.",
       "exAr": "كانت الأوعية آسرة للنظر."
      },
      {
       "en": "loads of",
       "ar": "كثير من",
       "em": "📦",
       "ex": "We also had loads of fun doing it!",
       "exAr": "استمتعنا كثيراً ونحن نصنعها!"
      },
      {
       "en": "report",
       "ar": "تقرير",
       "em": "📝",
       "ex": "I wrote a good report about the show.",
       "exAr": "كتبتُ تقريراً جيّداً عن المعرض."
      },
      {
       "en": "shape",
       "ar": "شكل",
       "em": "🔷",
       "ex": "The bowls had lovely shapes.",
       "exAr": "كان للأوعية أشكال جميلة."
      },
      {
       "en": "sure",
       "ar": "متأكّد",
       "em": "✔️",
       "ex": "We are sure they all went home very pleased.",
       "exAr": "نحن متأكّدون أنّهم جميعاً عادوا إلى بيوتهم مسرورين جدّاً."
      }
     ],
     "reading": {
      "title": "The Class 7A Traditional Crafts show",
      "paras": [
       {
        "en": "The Class 7A Traditional Crafts show. A report by Noor and Ghada. The traditional craft show has just finished. It was amazing!",
        "ar": "معرض الحِرَف التقليدية للصفّ ٧أ. تقرير من نور وغادة. لقد انتهى معرض الحِرَف التقليدية للتوّ. كان مذهلاً!"
       },
       {
        "en": "All of the pupils in 7A worked hard over the last few weeks and we all made something. We also had loads of fun doing it! We got everything ready last night. We made a sign and tidied up.",
        "ar": "عمل كلّ تلاميذ ٧أ بجدّ خلال الأسابيع القليلة الماضية وصنعنا جميعاً شيئاً. واستمتعنا كثيراً ونحن نصنعه! جهّزنا كلّ شيء ليلة أمس. صنعنا لافتة ورتّبنا المكان."
       },
       {
        "en": "Many parents came to the school today to see the crafts. We are sure they all went home very pleased with what they saw.",
        "ar": "جاء كثير من الأهالي إلى المدرسة اليوم ليروا الحِرَف. نحن متأكّدون أنّهم جميعاً عادوا إلى بيوتهم مسرورين جدّاً بما رأوا."
       },
       {
        "en": "We all think that Amani made the best ceramics. She made some amazing bowls from clay. They had lovely shapes and she painted loads of little flowers on the bowls. She used beautiful colours. They were fascinating to look at and all the parents wanted to buy one.",
        "ar": "نظنّ جميعاً أنّ أماني صنعت أجمل الخزفيّات. صنعت أوعية مذهلة من الطين. كانت لها أشكال جميلة ورسمت عليها أزهاراً صغيرة كثيرة. استعملت ألواناً جميلة. كانت آسرة للنظر وأراد كلّ الأهالي أن يشتروا واحدة."
       },
       {
        "en": "We all think Amani is going to be a great artist. She has been to Jerusalem to look at the ceramics they make there. One of the artists is going to teach her more.",
        "ar": "نظنّ جميعاً أنّ أماني ستكون فنّانة عظيمة. لقد زارت القدس لتنظر إلى الخزفيّات التي يصنعونها هناك. وسيعلّمها أحد الفنّانين المزيد."
       }
      ],
      "questions": [
       {
        "q": "Who wrote the report?",
        "o": [
         "Amani and Noor",
         "Noor and Ghada",
         "The parents"
        ],
        "a": 1
       },
       {
        "q": "Did the craft show go well?",
        "o": [
         "Yes, it was amazing.",
         "No, nobody came.",
         "No, it was cancelled."
        ],
        "a": 0
       },
       {
        "q": "Who made the best ceramics?",
        "o": [
         "Noor",
         "Ghada",
         "Amani"
        ],
        "a": 2
       },
       {
        "q": "What did Amani make her bowls from?",
        "o": [
         "Wood",
         "Paper",
         "Clay"
        ],
        "a": 2
       },
       {
        "q": "Where has Amani been?",
        "o": [
         "To Jerusalem",
         "To Cairo",
         "To London"
        ],
        "a": 0
       },
       {
        "tf": true,
        "q": "Many parents came to see the crafts."
       },
       {
        "tf": false,
        "q": "The pupils in 7B worked hard on the show."
       }
      ]
     },
     "rules": [
      {
       "title": "Phrasal verbs: tidy up, cut up, throw away",
       "titleAr": "الأفعال المركّبة",
       "explain": "<b>tidy up</b> و<b>cut up</b> و<b>throw away</b> و<b>put away</b> و<b>sweep up</b> أفعال مركّبة (فعل + حرف). نستعملها مع المضارع التامّ: <b>has already cut up</b>.",
       "form": "verb + particle  (cut up, throw away)",
       "examples": [
        {
         "en": "Noor has already **cut up** the cardboard box.",
         "ar": "لقد قطّعت نور صندوق الكرتون بالفعل."
        },
        {
         "en": "Noor has just **thrown away** Ghada’s bag.",
         "ar": "لقد رمت نور حقيبة غادة للتوّ."
        },
        {
         "en": "I’ve already **thrown away** the things from that table.",
         "ar": "لقد رميتُ الأشياء التي على تلك الطاولة بالفعل."
        },
        {
         "en": "Has he **tidied up** the kitchen yet?",
         "ar": "هل رتّب المطبخ بعد؟"
        }
       ],
       "questions": [
        {
         "q": "She has already ___ the cake.",
         "o": [
          "cuts up",
          "cut up",
          "cutting up"
         ],
         "a": 1
        },
        {
         "q": "We have just ___ the classroom.",
         "o": [
          "tidy up",
          "tidied up",
          "tidying up"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "I have ___ away the plates already. (put)",
         "a": [
          "put"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Noor",
          "has",
          "just",
          "thrown",
          "away",
          "the",
          "bag."
         ]
        },
        {
         "q": "The past participle of ‘throw away’ is ___.",
         "o": [
          "threw away",
          "throwed away",
          "thrown away"
         ],
         "a": 2
        }
       ]
      },
      {
       "title": "Questions with yet and been",
       "titleAr": "الأسئلة مع yet وbeen",
       "explain": "نسأل <b>Have you …… yet?</b> لنعرف هل حدث الفعل. و<b>been to</b> تعني «زار وعاد» مثل <b>Noor hasn’t been to Jerusalem yet</b>.",
       "form": "Have / Has + subject + past participle + yet?",
       "examples": [
        {
         "en": "**Have** you finished **yet**?",
         "ar": "هل انتهيتَ بعد؟"
        },
        {
         "en": "**Has** he tidied up the kitchen **yet**?",
         "ar": "هل رتّب المطبخ بعد؟"
        },
        {
         "en": "Noor **hasn’t been** to Jerusalem **yet**.",
         "ar": "لم تزر نور القدس بعد."
        },
        {
         "en": "I **haven’t seen** them **yet**.",
         "ar": "لم أرَهم بعد."
        }
       ],
       "questions": [
        {
         "q": "___ you washed the car yet?",
         "o": [
          "Have",
          "Has",
          "Are"
         ],
         "a": 0
        },
        {
         "q": "Noor ___ been to Jerusalem yet.",
         "o": [
          "haven’t",
          "hasn’t",
          "isn’t"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Have you read my new book ___? (yet)",
         "a": [
          "yet"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Have",
          "you",
          "washed",
          "the",
          "car",
          "yet?"
         ]
        },
        {
         "tf": true,
         "q": "‘Have you finished yet?’ is a question about the present perfect."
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
         "clay",
         "طين"
        ],
        [
         "shape",
         "شكل"
        ],
        [
         "report",
         "تقرير"
        ],
        [
         "crafts",
         "حِرَف"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة amazing؟",
       "o": [
        "مذهل",
        "متأكّد",
        "تقليدي"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Amani made some bowls from clay.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Noor made the best ceramics.",
       "why": "أماني هي التي صنعت أجمل الخزفيّات.",
       "lv": "easy"
      },
      {
       "q": "‘Tidy up’ means ___.",
       "o": [
        "يرمي",
        "يكتب",
        "يرتّب"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "The craft show has ___ finished. (just)",
       "a": [
        "just"
       ],
       "lv": "medium"
      },
      {
       "q": "They had lovely ___.",
       "o": [
        "reports",
        "clay",
        "shapes"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "We",
        "got",
        "everything",
        "ready",
        "last",
        "night."
       ],
       "lv": "medium"
      },
      {
       "q": "I’m ___ they all went home pleased.",
       "o": [
        "sure",
        "excited",
        "away"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Have you ___ up the kitchen yet? (tidy)",
       "a": [
        "tidied"
       ],
       "lv": "medium"
      },
      {
       "q": "Which sentence about Noor is right?",
       "o": [
        "Noor hasn’t be to Jerusalem yet.",
        "Noor hasn’t been to Jerusalem yet.",
        "Noor haven’t been Jerusalem yet."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "She",
        "has",
        "already",
        "cut",
        "up",
        "the",
        "cake."
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Jerusalem is famous for making ___ things. (ceramic)",
       "a": [
        "ceramic"
       ],
       "lv": "hard"
      },
      {
       "q": "‘Loads of fun’ means ___.",
       "o": [
        "no fun",
        "a lot of fun",
        "a little fun"
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "Amani is going to teach an artist.",
       "why": "سيعلّمها أحد الفنّانين.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "7": {
   "title": "الرحلة",
   "titleEn": "The hike",
   "lessons": [
    {
     "id": "7-1",
     "title": "The hike",
     "titleAr": "الرحلة",
     "vocab": [
      {
       "en": "differences",
       "ar": "فروق",
       "em": "↔️",
       "ex": "There are some big differences on the hike.",
       "exAr": "هناك فروق كبيرة في الرحلة."
      },
      {
       "en": "group",
       "ar": "مجموعة",
       "em": "👥",
       "ex": "Tell the group leader if someone hurts himself.",
       "exAr": "أخبر قائد المجموعة إن أصاب أحدٌ نفسه."
      },
      {
       "en": "instructions",
       "ar": "تعليمات",
       "em": "📋",
       "ex": "I think we need to read the instructions first.",
       "exAr": "أظنّ أنّنا بحاجة إلى قراءة التعليمات أوّلاً."
      },
      {
       "en": "part",
       "ar": "جزء",
       "em": "🧩",
       "ex": "Some parts of the hike have lots of rocks.",
       "exAr": "بعض أجزاء الرحلة فيها صخور كثيرة."
      },
      {
       "en": "put on",
       "ar": "يرتدي",
       "em": "🧢",
       "ex": "You should put on clean shoes.",
       "exAr": "يجب أن ترتدي حذاءً نظيفاً."
      },
      {
       "en": "remember",
       "ar": "يتذكّر",
       "em": "🧠",
       "ex": "Dad, dad! Remember to take your book!",
       "exAr": "يا أبي! تذكّر أن تأخذ كتابك!"
      },
      {
       "en": "shade",
       "ar": "ظلّ",
       "em": "🌳",
       "ex": "We should sit in the shade. It’s too hot.",
       "exAr": "يجب أن نجلس في الظلّ. الجوّ حارّ جدّاً."
      },
      {
       "en": "strange",
       "ar": "غريب",
       "em": "🕵️",
       "ex": "Don’t look now, but there’s a strange man behind us!",
       "exAr": "لا تنظر الآن لكن هناك رجلاً غريباً خلفنا!"
      },
      {
       "en": "carry on",
       "ar": "يستمرّ",
       "em": "➡️",
       "ex": "We were soon hot and tired but we carried on.",
       "exAr": "سرعان ما أصابنا الحرّ والتعب لكنّنا واصلنا."
      },
      {
       "en": "dark",
       "ar": "مظلم",
       "em": "🌑",
       "ex": "It is getting dark.",
       "exAr": "الجوّ يصبح مظلماً."
      },
      {
       "en": "each other",
       "ar": "بعضنا بعضاً",
       "em": "🤝",
       "ex": "We plan to see each other again.",
       "exAr": "نخطّط لنرى بعضنا بعضاً مجدّداً."
      },
      {
       "en": "excellent",
       "ar": "ممتاز",
       "em": "🥇",
       "ex": "It was an excellent hike.",
       "exAr": "كانت رحلة ممتازة."
      },
      {
       "en": "go on",
       "ar": "يذهب / يستمرّ",
       "em": "🥾",
       "ex": "Do you like going on hikes?",
       "exAr": "هل تحبّ الذهاب في رحلات مشي؟"
      },
      {
       "en": "plan",
       "ar": "يخطّط",
       "em": "🗓️",
       "ex": "The parents plan to start looking for the boys soon.",
       "exAr": "يخطّط الأهالي لبدء البحث عن الأولاد قريباً."
      },
      {
       "en": "return",
       "ar": "يعود",
       "em": "🔙",
       "ex": "The boys haven’t returned from their hike yet.",
       "exAr": "لم يعد الأولاد من رحلتهم بعد."
      },
      {
       "en": "soon",
       "ar": "قريباً",
       "em": "⏰",
       "ex": "It will be sunset soon.",
       "exAr": "سيحلّ الغروب قريباً."
      }
     ],
     "reading": {
      "title": "The boys’ hike",
      "paras": [
       {
        "en": "The boys haven’t returned from their hike yet. It is late and it will be sunset soon. It is getting dark. Mr Carter is waiting with some parents. They don’t know where the boys are.",
        "ar": "لم يعد الأولاد من رحلتهم بعد. الوقت متأخّر وسيحلّ الغروب قريباً. الجوّ يصبح مظلماً. السيّد كارتر ينتظر مع بعض الأهالي. لا يعرفون أين الأولاد."
       },
       {
        "en": "Mr Carter has tried to phone them but there is no answer. The parents plan to start looking for the boys soon. Just then the boys run in smiling and laughing. They are very tired and dirty but also very happy.",
        "ar": "حاول السيّد كارتر الاتّصال بهم لكن لا إجابة. يخطّط الأهالي لبدء البحث عن الأولاد قريباً. وفي تلك اللحظة يدخل الأولاد راكضين مبتسمين وضاحكين. هم متعبون جدّاً ومتّسخون لكنّهم سعداء جدّاً."
       },
       {
        "en": "Omar tells their story: “It was an excellent hike. We walked many kilometres in the morning then we rested in the shade for lunch. After lunch we hiked up into the mountains. We were soon hot and tired but we carried on.",
        "ar": "يروي عمر قصّتهم: «كانت رحلة ممتازة. مشينا كيلومترات كثيرة في الصباح ثمّ استرحنا في الظلّ لتناول الغداء. بعد الغداء صعدنا إلى الجبال. سرعان ما أصابنا الحرّ والتعب لكنّنا واصلنا."
       },
       {
        "en": "Then we found a great place to swim. We all learnt to dive. It was fantastic! It was cool in the water so we stayed a long time. That’s why we are late. Now we’re all friends so we plan to see each other to go on a hike together again.”",
        "ar": "ثمّ وجدنا مكاناً رائعاً للسباحة. تعلّمنا جميعاً الغوص. كان رائعاً! كان الماء بارداً فبقينا وقتاً طويلاً. لهذا تأخّرنا. الآن نحن جميعاً أصدقاء ونخطّط لنرى بعضنا ونذهب في رحلة معاً مرّة أخرى.»"
       }
      ],
      "questions": [
       {
        "q": "What did the boys do after lunch?",
        "o": [
         "They went home.",
         "They hiked up into the mountains.",
         "They played football."
        ],
        "a": 1
       },
       {
        "q": "Why are the boys late?",
        "o": [
         "They stayed a long time at the swimming place.",
         "They lost the road.",
         "They slept in the shade."
        ],
        "a": 0
       },
       {
        "q": "What do the boys want to do soon?",
        "o": [
         "Stay at home",
         "Phone Mr Carter",
         "Go on a hike together again"
        ],
        "a": 2
       },
       {
        "q": "Who is waiting with some parents?",
        "o": [
         "Omar",
         "The group leader",
         "Mr Carter"
        ],
        "a": 2
       },
       {
        "q": "Where did the boys have lunch?",
        "o": [
         "In the shade",
         "On the bus",
         "At school"
        ],
        "a": 0
       },
       {
        "tf": true,
        "q": "The boys learnt to dive."
       },
       {
        "tf": false,
        "q": "It will soon be sunrise at the start of the story."
       }
      ]
     },
     "rules": [
      {
       "title": "Instructions and advice",
       "titleAr": "التعليمات والنصائح",
       "explain": "نعطي <b>التعليمات</b> بفعل الأمر <b>Put on a hat.</b> وننفيها بـ <b>Don’t + verb</b>. ونعطي <b>النصيحة</b> بـ <b>should + verb</b>: <b>You should take water.</b>",
       "form": "Verb … / Don’t + verb … / You should + verb",
       "examples": [
        {
         "en": "**Put on** a hat.",
         "ar": "ارتدِ قبّعة."
        },
        {
         "en": "**Don’t be** late!",
         "ar": "لا تتأخّر!"
        },
        {
         "en": "You **should take** water with you.",
         "ar": "يجب أن تأخذ معك ماءً."
        },
        {
         "en": "You **should return** before sunset.",
         "ar": "يجب أن تعود قبل الغروب."
        }
       ],
       "questions": [
        {
         "q": "You ___ take water and something to eat.",
         "o": [
          "must be",
          "should",
          "is"
         ],
         "a": 1
        },
        {
         "q": "___ be late!",
         "o": [
          "Not",
          "Don’t",
          "Doesn’t"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Read the instructions ___. (first)",
         "a": [
          "first"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "You",
          "should",
          "take",
          "a",
          "mobile",
          "phone."
         ]
        },
        {
         "q": "Which sentence gives advice?",
         "o": [
          "Put on a hat.",
          "Don’t hurt your feet.",
          "You should wear boots for the hike."
         ],
         "a": 2
        }
       ]
      },
      {
       "title": "-self / -selves and each other",
       "titleAr": "-self و-selves وeach other",
       "explain": "نستعمل <b>myself, yourself, himself, herself, itself</b> للمفرد و<b>ourselves, yourselves, themselves</b> للجمع حين يفعل الشخص الشيء <b>بنفسه</b>. ونستعمل <b>each other</b> حين يفعل الاثنان شيئاً <b>لبعضهما</b>.",
       "form": "hurt himself  |  help each other",
       "examples": [
        {
         "en": "He cut **himself**.",
         "ar": "جرح نفسه."
        },
        {
         "en": "We are helping **ourselves**.",
         "ar": "نحن نساعد أنفسنا."
        },
        {
         "en": "They are teaching **themselves**.",
         "ar": "إنّهم يعلّمون أنفسهم."
        },
        {
         "en": "We talked to **each other** on the phone.",
         "ar": "تحدّثنا إلى بعضنا بعضاً في الهاتف."
        }
       ],
       "questions": [
        {
         "q": "She taught ___ to dance.",
         "o": [
          "herself",
          "each other",
          "themselves"
         ],
         "a": 0
        },
        {
         "q": "We talked to ___ on the phone.",
         "o": [
          "ourselves",
          "each other",
          "himself"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Enjoy ___! (yourselves)",
         "a": [
          "yourselves"
         ]
        },
        {
         "q": "The dog hurt ___.",
         "o": [
          "itself",
          "himself",
          "themselves"
         ],
         "a": 0
        },
        {
         "q": "Tell the group leader if someone hurts ___.",
         "o": [
          "yourself",
          "ourselves",
          "himself"
         ],
         "a": 2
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
         "shade",
         "ظلّ"
        ],
        [
         "dark",
         "مظلم"
        ],
        [
         "return",
         "يعود"
        ],
        [
         "excellent",
         "ممتاز"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة strange؟",
       "o": [
        "ممتاز",
        "قريباً",
        "غريب"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "The boys are very tired and dirty but happy.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "The boys had lunch at home.",
       "why": "استراحوا في الظلّ لتناول الغداء.",
       "lv": "easy"
      },
      {
       "q": "‘Put on’ means ___.",
       "o": [
        "يرتدي",
        "يعود",
        "يستمرّ"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "We should sit in the ___. It’s too hot. (shade)",
       "a": [
        "shade"
       ],
       "lv": "medium"
      },
      {
       "q": "Remember ___ take your book!",
       "o": [
        "at",
        "to",
        "of"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "You",
        "should",
        "return",
        "before",
        "sunset."
       ],
       "lv": "medium"
      },
      {
       "q": "They ___ to see each other again.",
       "o": [
        "planning to",
        "plan",
        "are plan"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "We talked to each ___ on the phone. (other)",
       "a": [
        "other"
       ],
       "lv": "medium"
      },
      {
       "q": "Which sentence is about advice?",
       "o": [
        "Take your boots.",
        "Don’t be late!",
        "You should take a mobile phone."
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "He",
        "cut",
        "himself."
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "The boys haven’t ___ from their hike yet. (return)",
       "a": [
        "returned"
       ],
       "lv": "hard"
      },
      {
       "q": "Choose the correct word: ‘We looked at ___ in the photo.’",
       "o": [
        "ourselves",
        "us",
        "yourself"
       ],
       "a": 0,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "We use ‘himself’ for a group of people.",
       "why": "للجمع نستعمل themselves.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "8": {
   "title": "التكنولوجيا",
   "titleEn": "Technology",
   "lessons": [
    {
     "id": "8-1",
     "title": "Technology",
     "titleAr": "التكنولوجيا",
     "vocab": [
      {
       "en": "century",
       "ar": "قرن",
       "em": "📅",
       "ex": "This century will end in the year 2099.",
       "exAr": "سينتهي هذا القرن في السنة ٢٠٩٩."
      },
      {
       "en": "children",
       "ar": "أطفال",
       "em": "🧒",
       "ex": "How will technology change the life of children?",
       "exAr": "كيف ستغيّر التكنولوجيا حياة الأطفال؟"
      },
      {
       "en": "decade",
       "ar": "عقد (١٠ سنوات)",
       "em": "🔟",
       "ex": "In the next decades they will use computers more and more.",
       "exAr": "في العقود القادمة سيستعملون الحواسيب أكثر فأكثر."
      },
      {
       "en": "hang",
       "ar": "يعلّق",
       "em": "🖼️",
       "ex": "Today large thin TVs hang on walls.",
       "exAr": "اليوم تُعلَّق أجهزة التلفاز الكبيرة الرفيعة على الجدران."
      },
      {
       "en": "large",
       "ar": "كبير",
       "em": "🔲",
       "ex": "Large thin TVs hang on walls.",
       "exAr": "أجهزة التلفاز الكبيرة الرفيعة تُعلَّق على الجدران."
      },
      {
       "en": "life",
       "ar": "حياة",
       "em": "🌱",
       "ex": "Technology has changed our life.",
       "exAr": "غيّرت التكنولوجيا حياتنا."
      },
      {
       "en": "program",
       "ar": "يبرمج",
       "em": "⌨️",
       "ex": "Teachers will only program the computers.",
       "exAr": "سيقتصر عمل المعلّمين على برمجة الحواسيب."
      },
      {
       "en": "laptop",
       "ar": "حاسوب محمول",
       "em": "💻",
       "ex": "They will take a small laptop with them all day.",
       "exAr": "سيأخذون معهم حاسوباً محمولاً صغيراً طوال اليوم."
      },
      {
       "en": "pump",
       "ar": "مضخّة",
       "em": "⛽",
       "ex": "We used a pump to move water.",
       "exAr": "استعملنا مضخّة لنقل الماء."
      },
      {
       "en": "machine",
       "ar": "آلة",
       "em": "⚙️",
       "ex": "We use this machine to make ice cream.",
       "exAr": "نستعمل هذه الآلة لصنع المثلّجات."
      },
      {
       "en": "radio",
       "ar": "مذياع",
       "em": "📻",
       "ex": "The radio is a machine that brings us news.",
       "exAr": "المذياع آلة تنقل لنا الأخبار."
      },
      {
       "en": "find out",
       "ar": "يكتشف / يعرف",
       "em": "🔍",
       "ex": "The teacher wants the children to find out what they knew.",
       "exAr": "يريد المعلّم أن يكتشف الأطفال ما كانوا يعرفونه."
      }
     ],
     "reading": {
      "title": "Technology: today and tomorrow",
      "paras": [
       {
        "en": "Technology has changed how we live. Today large thin TVs hang on walls. Computers sit on desks at home, school and work and in many other places. In cars, a box can speak to the driver to tell him where to go.",
        "ar": "غيّرت التكنولوجيا طريقة عيشنا. اليوم تُعلَّق أجهزة تلفاز كبيرة رفيعة على الجدران. وتوضع الحواسيب على المكاتب في البيت والمدرسة والعمل وأماكن أخرى كثيرة. وفي السيّارات يستطيع صندوق أن يكلّم السائق ليخبره أين يذهب."
       },
       {
        "en": "We can use our mobile phones to listen to music, take photos, watch TV or films, use the internet and to send text messages to each other – oh, yes, and talk to people! So what about the future? How will technology change the life of children?",
        "ar": "نستطيع استعمال هواتفنا المحمولة للاستماع إلى الموسيقى والتقاط الصور ومشاهدة التلفاز أو الأفلام واستعمال الإنترنت وإرسال الرسائل النصّية لبعضنا، ونعم، وللتحدّث إلى الناس! فماذا عن المستقبل؟ كيف ستغيّر التكنولوجيا حياة الأطفال؟"
       },
       {
        "en": "One thing we can be sure about – there will be many more computers. Schools use computers now but in the next decades they will use them more and more. Some people say all children will have one on their desk. Or perhaps they will take a small laptop with them all day.",
        "ar": "هناك أمر يمكننا أن نكون متأكّدين منه: ستكون هناك حواسيب أكثر بكثير. تستعمل المدارس الحواسيب الآن لكنّها في العقود القادمة ستستعملها أكثر فأكثر. يقول بعض الناس إنّ كلّ طفل سيكون له حاسوب على مكتبه. أو ربّما سيأخذون معهم حاسوباً محمولاً صغيراً طوال اليوم."
       },
       {
        "en": "And what about next century? Some scientists say there will be no schools. Children will stay at home and have their lessons on computers. Teachers will not teach – they will only program the computers.",
        "ar": "وماذا عن القرن القادم؟ يقول بعض العلماء إنّه لن تكون هناك مدارس. سيبقى الأطفال في البيت ويتلقّون دروسهم على الحواسيب. ولن يعلّم المعلّمون، بل سيبرمجون الحواسيب فقط."
       }
      ],
      "questions": [
       {
        "q": "Where can we find computers?",
        "o": [
         "Only at home",
         "In many different places",
         "Only in schools"
        ],
        "a": 1
       },
       {
        "q": "What can a box in a car do?",
        "o": [
         "Speak to the driver",
         "Drive the car",
         "Make music only"
        ],
        "a": 0
       },
       {
        "q": "How will children learn when there are no schools?",
        "o": [
         "In the street",
         "From TV only",
         "On computers at home"
        ],
        "a": 2
       },
       {
        "q": "What will teachers do when there are no schools?",
        "o": [
         "Teach in the park",
         "Stay at home",
         "Program the computers"
        ],
        "a": 2
       },
       {
        "q": "Which sentence says what will happen in the next decades?",
        "o": [
         "There will be more computers in schools.",
         "There will be no computers.",
         "Children will stop learning."
        ],
        "a": 0
       },
       {
        "tf": false,
        "q": "Today people only use their mobile phones to talk to each other."
       },
       {
        "tf": true,
        "q": "Some scientists say there will be no schools next century."
       }
      ]
     },
     "rules": [
      {
       "title": "Reporting what people say",
       "titleAr": "نقل أقوال الناس",
       "explain": "نقول <b>Name says …</b> وننقل كلام الشخص: <b>I</b> تتحوّل إلى <b>he / she</b> و<b>we</b> تتحوّل إلى <b>they</b>. ونقول: <b>Scientists say they think …</b>",
       "form": "Name says + he / she / they + …",
       "examples": [
        {
         "en": "Hani says **he** has a new computer.",
         "ar": "يقول هاني إنّ لديه حاسوباً جديداً."
        },
        {
         "en": "Jana says **she** isn’t good at science.",
         "ar": "تقول جنى إنّها ليست جيّدة في العلوم."
        },
        {
         "en": "Some scientists say **they** think there will be no schools.",
         "ar": "يقول بعض العلماء إنّهم يظنّون أنّه لن تكون هناك مدارس."
        },
        {
         "en": "My uncle says **he** has a new phone.",
         "ar": "يقول عمّي إنّ لديه هاتفاً جديداً."
        }
       ],
       "questions": [
        {
         "q": "Huda: “I have a new laptop.” → Huda says ___ a new laptop.",
         "o": [
          "I have",
          "she has",
          "we have"
         ],
         "a": 1
        },
        {
         "q": "Omar: “I don’t feel tired.” → Omar says ___ doesn’t feel tired.",
         "o": [
          "I",
          "he",
          "they"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Scientists: “We think …” → Scientists say ___ think … (they)",
         "a": [
          "they"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Hani",
          "says",
          "he",
          "has",
          "a",
          "new",
          "computer."
         ]
        },
        {
         "q": "Which report of my sister’s words is right?",
         "o": [
          "My sister says I am good at science.",
          "My sister say she good at science.",
          "My sister says she is good at science."
         ],
         "a": 2
        }
       ]
      },
      {
       "title": "Predictions with will",
       "titleAr": "التوقّعات بـ will",
       "explain": "نستعمل <b>will + verb</b> للحديث عمّا <b>سيحدث في المستقبل</b>، وننفي بـ <b>will not / won’t</b>.",
       "form": "Subject + will + verb",
       "examples": [
        {
         "en": "There **will be** many more computers.",
         "ar": "ستكون هناك حواسيب أكثر بكثير."
        },
        {
         "en": "Children **will stay** at home.",
         "ar": "سيبقى الأطفال في البيت."
        },
        {
         "en": "Teachers **will not teach**.",
         "ar": "لن يعلّم المعلّمون."
        },
        {
         "en": "Schools **will use** computers more and more.",
         "ar": "ستستعمل المدارس الحواسيب أكثر فأكثر."
        }
       ],
       "questions": [
        {
         "q": "In the next decades schools ___ computers more.",
         "o": [
          "will use",
          "uses",
          "used"
         ],
         "a": 0
        },
        {
         "q": "Teachers ___ teach – they will program the computers.",
         "o": [
          "not will",
          "will not",
          "won"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "There ___ be many more computers. (will)",
         "a": [
          "will"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Children",
          "will",
          "stay",
          "at",
          "home."
         ]
        },
        {
         "tf": true,
         "q": "‘Will’ is used for the future."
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
         "century",
         "قرن"
        ],
        [
         "decade",
         "عقد"
        ],
        [
         "laptop",
         "حاسوب محمول"
        ],
        [
         "machine",
         "آلة"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة hang؟",
       "o": [
        "يعلّق",
        "يبرمج",
        "يكتشف"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Computers sit on desks at home, school and work.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "In cars, a box tells the driver nothing.",
       "why": "في السيّارات يستطيع صندوق أن يكلّم السائق.",
       "lv": "easy"
      },
      {
       "q": "A pump is used to move ___.",
       "o": [
        "phones",
        "TVs",
        "water"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "Teachers will only ___ the computers. (program)",
       "a": [
        "program"
       ],
       "lv": "medium"
      },
      {
       "q": "This ___ will end in the year 2099.",
       "o": [
        "laptop",
        "radio",
        "century"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Today",
        "large",
        "thin",
        "TVs",
        "hang",
        "on",
        "walls."
       ],
       "lv": "medium"
      },
      {
       "q": "Hani says ___ has a new computer.",
       "o": [
        "he",
        "I",
        "we"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "Some people ___ all children will have a computer. (say)",
       "a": [
        "say"
       ],
       "lv": "medium"
      },
      {
       "q": "Choose the sentence about the future:",
       "o": [
        "There were no schools.",
        "There will be no schools.",
        "There are no schools."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Children",
        "will",
        "have",
        "their",
        "lessons",
        "on",
        "computers."
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Teachers ___ teach – they will only program. (will not)",
       "a": [
        "will not",
        "won’t"
       ],
       "lv": "hard"
      },
      {
       "q": "‘Find out’ means ___.",
       "o": [
        "يعلّق",
        "يكتشف",
        "يبرمج"
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "We use ‘I’ when we report what Jana says.",
       "why": "ننقل بـ she لا بـ I.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "9": {
   "title": "زيارة مدينة",
   "titleEn": "Visiting a city",
   "lessons": [
    {
     "id": "9-1",
     "title": "Visiting a city",
     "titleAr": "زيارة مدينة",
     "vocab": [
      {
       "en": "bridge",
       "ar": "جسر",
       "em": "🌉",
       "ex": "Look at this beautiful bridge over the river.",
       "exAr": "انظر إلى هذا الجسر الجميل فوق النهر."
      },
      {
       "en": "centre",
       "ar": "مركز",
       "em": "🏙️",
       "ex": "Interesting shopping centres are in the city.",
       "exAr": "توجد مراكز تسوّق مثيرة في المدينة."
      },
      {
       "en": "modern",
       "ar": "حديث",
       "em": "🏢",
       "ex": "That’s the problem with many modern cities.",
       "exAr": "تلك هي المشكلة في كثير من المدن الحديثة."
      },
      {
       "en": "spend",
       "ar": "يقضي (وقتاً) / ينفق",
       "em": "⌛",
       "ex": "My father spends a lot of time visiting big cities.",
       "exAr": "يقضي أبي وقتاً طويلاً في زيارة مدن كبيرة."
      },
      {
       "en": "stop",
       "ar": "يتوقّف",
       "em": "🛑",
       "ex": "He is in a taxi. It is going very slowly. Then it stops.",
       "exAr": "هو في سيّارة أجرة. تسير ببطء شديد. ثمّ تتوقّف."
      },
      {
       "en": "traffic",
       "ar": "ازدحام السير",
       "em": "🚦",
       "ex": "We’ll be late – there is a lot of traffic in the streets.",
       "exAr": "سنتأخّر؛ هناك ازدحام كبير في الشوارع."
      },
      {
       "en": "ugly",
       "ar": "قبيح",
       "em": "👎",
       "ex": "That old building is not beautiful – it is very ugly.",
       "exAr": "ذلك المبنى القديم ليس جميلاً؛ إنّه قبيح جدّاً."
      },
      {
       "en": "untidy",
       "ar": "غير مرتّب",
       "em": "🧦",
       "ex": "This classroom is untidy. Please tidy it up now.",
       "exAr": "هذا الصفّ غير مرتّب. من فضلك رتّبه الآن."
      },
      {
       "en": "visitor",
       "ar": "زائر",
       "em": "🧳",
       "ex": "There are a lot of visitors to this city.",
       "exAr": "هناك كثير من الزوّار في هذه المدينة."
      },
      {
       "en": "taxi",
       "ar": "سيّارة أجرة",
       "em": "🚕",
       "ex": "Peter is in a taxi and it is going very slowly.",
       "exAr": "بيتر في سيّارة أجرة وهي تسير ببطء شديد."
      },
      {
       "en": "plastic",
       "ar": "بلاستيك",
       "em": "🛍️",
       "ex": "Many things are made of plastic these days.",
       "exAr": "كثير من الأشياء تُصنع من البلاستيك هذه الأيّام."
      },
      {
       "en": "pollution",
       "ar": "تلوّث",
       "em": "🏭",
       "ex": "Traffic makes the air dirty.",
       "exAr": "يجعل ازدحام السير الهواء ملوّثاً."
      },
      {
       "en": "almost",
       "ar": "تقريباً",
       "em": "🕰️",
       "ex": "In a city you can almost always find a kind man to help you.",
       "exAr": "في المدينة تستطيع تقريباً دائماً أن تجد رجلاً طيّباً يساعدك."
      },
      {
       "en": "wait",
       "ar": "ينتظر",
       "em": "⏳",
       "ex": "Let’s wait here for a taxi.",
       "exAr": "لننتظر هنا سيّارة أجرة."
      }
     ],
     "reading": {
      "title": "A taxi in a big city",
      "paras": [
       {
        "en": "Peter is visiting a big city. He wants to see the city and find out more about it. He is in a taxi. It is going very slowly. Then it stops.",
        "ar": "بيتر يزور مدينة كبيرة. يريد أن يرى المدينة ويعرف المزيد عنها. هو في سيّارة أجرة. تسير ببطء شديد. ثمّ تتوقّف."
       },
       {
        "en": "Peter: I don’t think we’re moving at all. We can’t go any faster, can we? Taxi driver: I’m sorry but we can’t. There’s a lot of traffic today. Peter: Why is it busy today? It’s not always like this, is it? Taxi driver: It is in summer. There are a lot of visitors to this city.",
        "ar": "بيتر: لا أظنّنا نتحرّك أبداً. لا نستطيع أن نسير أسرع، أليس كذلك؟ سائق التاكسي: آسف لكنّنا لا نستطيع. هناك ازدحام كبير اليوم. بيتر: لماذا هو مزدحم اليوم؟ ليس دائماً هكذا، أليس كذلك؟ السائق: إنّه كذلك في الصيف. هناك كثير من الزوّار في هذه المدينة."
       },
       {
        "en": "Peter: That’s the problem with many modern cities. They are beautiful and interesting. They have beautiful buildings, nice restaurants, modern buildings and interesting shopping centres, but there are lots of visitors. Taxi driver: For us, that’s not a problem. We like to have visitors. We want people to enjoy our city.",
        "ar": "بيتر: هذه هي المشكلة في كثير من المدن الحديثة. إنّها جميلة ومثيرة للاهتمام. فيها مبانٍ جميلة ومطاعم لطيفة ومبانٍ حديثة ومراكز تسوّق مثيرة، لكنّ فيها زوّاراً كثيرين. السائق: بالنسبة إلينا هذه ليست مشكلة. نحبّ أن يزورنا الناس. نريد أن يستمتع الناس بمدينتنا."
       },
       {
        "en": "Peter: Yes, but when visitors spend time in a city there is always a lot of traffic. And the traffic makes the air dirty and the streets untidy. Taxi driver: I think this city is amazing. For example, look at this beautiful bridge over the river in front of us. That isn’t ugly, is it?",
        "ar": "بيتر: نعم، لكن حين يقضي الزوّار وقتاً في المدينة يكون هناك دائماً ازدحام كبير. والازدحام يجعل الهواء ملوّثاً والشوارع غير مرتّبة. السائق: أظنّ أنّ هذه المدينة مذهلة. مثلاً انظر إلى هذا الجسر الجميل فوق النهر أمامنا. هذا ليس قبيحاً، أليس كذلك؟"
       }
      ],
      "questions": [
       {
        "q": "Why has the taxi stopped?",
        "o": [
         "The driver is tired.",
         "There is a lot of traffic.",
         "There is a bridge."
        ],
        "a": 1
       },
       {
        "q": "Why are there many visitors in summer?",
        "o": [
         "Because many people visit the city in summer.",
         "Because the city is new.",
         "Because it is closed."
        ],
        "a": 0
       },
       {
        "q": "What does Peter like about modern cities?",
        "o": [
         "The traffic",
         "The dirty air",
         "Beautiful buildings and shopping centres"
        ],
        "a": 2
       },
       {
        "q": "What does traffic do to a city?",
        "o": [
         "It makes the streets clean.",
         "It stops visitors.",
         "It makes the air dirty and the streets untidy."
        ],
        "a": 2
       },
       {
        "q": "What does the driver say is not ugly?",
        "o": [
         "The bridge over the river",
         "The traffic",
         "The taxi"
        ],
        "a": 0
       },
       {
        "tf": true,
        "q": "The driver likes to have visitors in the city."
       },
       {
        "tf": false,
        "q": "Peter thinks traffic is not a problem."
       }
      ]
     },
     "rules": [
      {
       "title": "Question tags",
       "titleAr": "أسئلة الذيل (Question tags)",
       "explain": "نضيف <b>question tag</b> في آخر الجملة حين نظنّ أنّنا نعرف الجواب. <b>جملة مثبتة + tag منفي</b> و<b>جملة منفية + tag مثبت</b>.",
       "form": "Positive sentence, negative tag?  |  Negative sentence, positive tag?",
       "examples": [
        {
         "en": "Some people are awful, **aren’t they**?",
         "ar": "بعض الناس سيّئون، أليس كذلك؟"
        },
        {
         "en": "That isn’t ugly, **is it**?",
         "ar": "هذا ليس قبيحاً، أليس كذلك؟"
        },
        {
         "en": "It’s not always like this, **is it**?",
         "ar": "ليس دائماً هكذا، أليس كذلك؟"
        },
        {
         "en": "You can wait for me, **can’t you**?",
         "ar": "تستطيع أن تنتظرني، أليس كذلك؟"
        }
       ],
       "questions": [
        {
         "q": "You’re not well, ___?",
         "o": [
          "aren’t you",
          "are you",
          "is it"
         ],
         "a": 1
        },
        {
         "q": "She’s your mother, ___?",
         "o": [
          "is she",
          "isn’t she",
          "aren’t she"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "They aren’t here yet, ___ they? (are)",
         "a": [
          "are"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "That",
          "isn’t",
          "ugly,",
          "is",
          "it?"
         ]
        },
        {
         "q": "After a positive sentence the tag is ___.",
         "o": [
          "positive",
          "a number",
          "negative"
         ],
         "a": 2
        }
       ]
      },
      {
       "title": "Choosing the tag",
       "titleAr": "اختيار الـ tag المناسب",
       "explain": "نكرّر في الـ tag فعل <b>be</b> إن وُجد في الجملة (am, is, are, was, were)، وإن وُجد فعل مساعد أو ناقص (have, do, can, must, will) نكرّره هو في الـ tag.",
       "form": "be / have / do / can / must / will → same verb in the tag",
       "examples": [
        {
         "en": "They were here yesterday, **weren’t they**?",
         "ar": "كانوا هنا بالأمس، أليس كذلك؟"
        },
        {
         "en": "She won’t be long, **will she**?",
         "ar": "لن تتأخّر، أليس كذلك؟"
        },
        {
         "en": "I must come back tomorrow, **mustn’t I**?",
         "ar": "يجب أن أعود غداً، أليس كذلك؟"
        },
        {
         "en": "It wasn’t always like this, **was it**?",
         "ar": "لم يكن دائماً هكذا، أليس كذلك؟"
        }
       ],
       "questions": [
        {
         "q": "You will help me, ___?",
         "o": [
          "won’t you",
          "will you",
          "aren’t you"
         ],
         "a": 0
        },
        {
         "q": "Sawsan can’t find the bridge, ___?",
         "o": [
          "can’t she",
          "can she",
          "is she"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "We must take a taxi, ___ we? (mustn’t)",
         "a": [
          "mustn’t"
         ]
        },
        {
         "q": "There are too many plastic bags, ___?",
         "o": [
          "aren’t there",
          "are there",
          "isn’t there"
         ],
         "a": 0
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "She",
          "won’t",
          "be",
          "long,",
          "will",
          "she?"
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
         "bridge",
         "جسر"
        ],
        [
         "traffic",
         "ازدحام السير"
        ],
        [
         "visitor",
         "زائر"
        ],
        [
         "pollution",
         "تلوّث"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة ugly؟",
       "o": [
        "حديث",
        "جميل",
        "قبيح"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Peter is visiting a big city.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "The taxi is going very fast.",
       "why": "السيّارة تسير ببطء شديد ثمّ تتوقّف.",
       "lv": "easy"
      },
      {
       "q": "The opposite of ‘tidy’ is ___.",
       "o": [
        "modern",
        "ugly",
        "untidy"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "Many things are made of ___ these days. (plastic)",
       "a": [
        "plastic"
       ],
       "lv": "medium"
      },
      {
       "q": "Let’s ___ here for a taxi.",
       "o": [
        "wait",
        "spend",
        "stop"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "The",
        "traffic",
        "makes",
        "the",
        "air",
        "dirty."
       ],
       "lv": "medium"
      },
      {
       "q": "There is a lot of ___ in the streets.",
       "o": [
        "bridge",
        "traffic",
        "visitor"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "My father ___ a lot of time visiting big cities. (spend)",
       "a": [
        "spends"
       ],
       "lv": "medium"
      },
      {
       "q": "We can’t go any faster, ___?",
       "o": [
        "can’t we",
        "can we",
        "are we"
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "There",
        "are",
        "a",
        "lot",
        "of",
        "visitors",
        "to",
        "this",
        "city."
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "It’s not always like this, ___ it? (is)",
       "a": [
        "is"
       ],
       "lv": "hard"
      },
      {
       "q": "‘That’s not a problem’ means ___.",
       "o": [
        "هذه مشكلة كبيرة",
        "لا أفهم",
        "هذه ليست مشكلة"
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "After a negative sentence the tag is negative.",
       "why": "بعد الجملة المنفية يكون الـ tag مثبتاً.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "10": {
   "title": "فنون فلسطين وحِرَفها",
   "titleEn": "The arts and crafts of Palestine",
   "lessons": [
    {
     "id": "10-1",
     "title": "The arts and crafts of Palestine",
     "titleAr": "فنون فلسطين وحِرَفها",
     "vocab": [
      {
       "en": "along",
       "ar": "على طول",
       "em": "↔️",
       "ex": "Go along this road and then turn left.",
       "exAr": "سِرْ على طول هذا الطريق ثمّ انعطف يساراً."
      },
      {
       "en": "corner",
       "ar": "زاوية / ناصية",
       "em": "📐",
       "ex": "The mosque is on the corner.",
       "exAr": "المسجد عند الناصية."
      },
      {
       "en": "finally",
       "ar": "وأخيراً",
       "em": "🏁",
       "ex": "Finally, you’ll find the gift shop on the right.",
       "exAr": "وأخيراً ستجد متجر الهدايا على اليمين."
      },
      {
       "en": "gift",
       "ar": "هدية",
       "em": "🎁",
       "ex": "I want a gift to take home to my family.",
       "exAr": "أريد هدية آخذها إلى أهلي."
      },
      {
       "en": "sell",
       "ar": "يبيع",
       "em": "🛒",
       "ex": "They sell nice things there.",
       "exAr": "يبيعون أشياء جميلة هناك."
      },
      {
       "en": "straight ahead",
       "ar": "إلى الأمام مباشرةً",
       "em": "⬆️",
       "ex": "There’s a market straight ahead on this road.",
       "exAr": "هناك سوق أمامك مباشرةً على هذا الطريق."
      },
      {
       "en": "turn",
       "ar": "ينعطف",
       "em": "↩️",
       "ex": "Turn left at the mosque.",
       "exAr": "انعطف يساراً عند المسجد."
      },
      {
       "en": "map",
       "ar": "خريطة",
       "em": "🗺️",
       "ex": "Do you have a map?",
       "exAr": "هل معك خريطة؟"
      },
      {
       "en": "mosque",
       "ar": "مسجد",
       "em": "🕌",
       "ex": "Where is the mosque?",
       "exAr": "أين المسجد؟"
      },
      {
       "en": "craftsmen",
       "ar": "حِرَفيّون",
       "em": "👷",
       "ex": "The craftsmen sell their beautiful ceramics in the old city.",
       "exAr": "يبيع الحِرَفيّون خزفيّاتهم الجميلة في البلدة القديمة."
      },
      {
       "en": "opposite",
       "ar": "مقابل",
       "em": "↔️",
       "ex": "The shop is opposite the hospital.",
       "exAr": "المتجر مقابل المستشفى."
      },
      {
       "en": "next to",
       "ar": "بجانب",
       "em": "🔜",
       "ex": "It’s next to the cinema.",
       "exAr": "إنّه بجانب السينما."
      },
      {
       "en": "soap",
       "ar": "صابون",
       "em": "🧼",
       "ex": "Soap made from olive oil comes from Nablus.",
       "exAr": "صابون زيت الزيتون يأتي من نابلس."
      },
      {
       "en": "wood",
       "ar": "خشب",
       "em": "🪵",
       "ex": "They use wood from the olive tree.",
       "exAr": "يستعملون خشب شجرة الزيتون."
      }
     ],
     "reading": {
      "title": "Where is the gift shop?",
      "paras": [
       {
        "en": "Jade: Excuse me, is there a shop or market near here? Nisreen: Yes, there’s a market straight ahead on this road. But what do you want to buy? Jade: I want a gift to take home to my family.",
        "ar": "جايد: عذراً، هل هناك متجر أو سوق قريب من هنا؟ نسرين: نعم، هناك سوق أمامك مباشرةً على هذا الطريق. لكن ماذا تريدين أن تشتري؟ جايد: أريد هديّة آخذها إلى أهلي."
       },
       {
        "en": "Nisreen: Oh! There’s a very good gift shop near the mosque. Jade: That sounds good but where is the mosque? I’m a visitor here. Nisreen: I’d like to show you the way but I’m going to school now. Do you have a map? Jade: Yes, I do.",
        "ar": "نسرين: آه! هناك متجر هدايا جيّد جدّاً قرب المسجد. جايد: هذا جيّد لكن أين المسجد؟ أنا زائرة هنا. نسرين: أودّ أن أدلّكِ على الطريق لكنّي ذاهبة إلى المدرسة الآن. هل معكِ خريطة؟ جايد: نعم."
       },
       {
        "en": "Nisreen: Then I can show you the way on the map. Let me have a look at it. OK. We’re here. Go along this road and then turn left. The mosque is on the corner. Jade: I’m sure I’ll see that. Nisreen: You will. You should stop and take a look at it. It’s very beautiful.",
        "ar": "نسرين: إذاً أستطيع أن أدلّكِ على الطريق على الخريطة. دعيني ألقِ نظرة عليها. حسناً. نحن هنا. سيري على طول هذا الطريق ثمّ انعطفي يساراً. المسجد عند الناصية. جايد: أنا متأكّدة أنّي سأراه. نسرين: ستَرَينه. يجب أن تتوقّفي وتنظري إليه. إنّه جميل جدّاً."
       },
       {
        "en": "Jade: That’s a great idea. I’ll do that. Nisreen: OK. Turn left at the mosque. Finally, you’ll find the gift shop on the right. They sell nice things there. You’ll find what you want. Jade: Thank you very much. You’ve been a great help. Nisreen: You’re welcome. Goodbye. Jade: Goodbye.",
        "ar": "جايد: هذه فكرة رائعة. سأفعل ذلك. نسرين: حسناً. انعطفي يساراً عند المسجد. وأخيراً ستجدين متجر الهدايا على اليمين. يبيعون أشياء جميلة هناك. ستجدين ما تريدين. جايد: شكراً جزيلاً. لقد ساعدتِني كثيراً. نسرين: عفواً. إلى اللقاء. جايد: إلى اللقاء."
       }
      ],
      "questions": [
       {
        "q": "Where is the market?",
        "o": [
         "Behind the mosque",
         "Straight ahead on the road",
         "Next to the school"
        ],
        "a": 1
       },
       {
        "q": "What does Nisreen ask Jade?",
        "o": [
         "Do you have a map?",
         "Do you have a gift?",
         "Do you have a pen?"
        ],
        "a": 0
       },
       {
        "q": "Where does Nisreen send Jade to buy her gifts?",
        "o": [
         "To the market only",
         "To the school",
         "To a gift shop near the mosque"
        ],
        "a": 2
       },
       {
        "q": "Why doesn’t Jade know where the mosque is?",
        "o": [
         "She is tired.",
         "She has no map.",
         "She is a visitor."
        ],
        "a": 2
       },
       {
        "q": "What does Nisreen want Jade to look at?",
        "o": [
         "The mosque",
         "The school",
         "The market"
        ],
        "a": 0
       },
       {
        "tf": true,
        "q": "The gift shop is on the right."
       },
       {
        "tf": false,
        "q": "Nisreen takes Jade to the shop."
       }
      ]
     },
     "rules": [
      {
       "title": "Asking for and giving directions",
       "titleAr": "طلب الاتّجاهات وإعطاؤها",
       "explain": "نسأل <b>Can you tell me the way to …, please?</b> ونجيب بأفعال الأمر: <b>Go along this road. Turn left. It’s on the right.</b>",
       "form": "Can you tell me the way to …? → Go along … Turn left/right …",
       "examples": [
        {
         "en": "**Can you tell me the way to** the book shop, please?",
         "ar": "هل تدلّني على الطريق إلى مكتبة الكتب من فضلك؟"
        },
        {
         "en": "**Go along** this road.",
         "ar": "سِرْ على طول هذا الطريق."
        },
        {
         "en": "**Turn left** at the mosque.",
         "ar": "انعطف يساراً عند المسجد."
        },
        {
         "en": "It’s **on the right**.",
         "ar": "إنّه على اليمين."
        }
       ],
       "questions": [
        {
         "q": "‘Can you tell me the ___ to the market?’",
         "o": [
          "wood",
          "way",
          "soap"
         ],
         "a": 1
        },
        {
         "q": "Go ___ this road and then turn left.",
         "o": [
          "after",
          "along",
          "across a"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "___ left at the mosque. (turn)",
         "a": [
          "Turn"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "Go",
          "along",
          "this",
          "road",
          "and",
          "turn",
          "left."
         ]
        },
        {
         "q": "When you ask for directions you say ___.",
         "o": [
          "Can you tell me the way shoe shop, the to?",
          "Tell me please way the shop.",
          "Can you tell me the way to the shoe shop, please?"
         ],
         "a": 2
        }
       ]
      },
      {
       "title": "Describing where places are",
       "titleAr": "وصف مكان الأماكن",
       "explain": "نستعمل <b>next to</b> (بجانب) و<b>opposite</b> (مقابل) و<b>after</b> (بعد) و<b>on the corner</b> (عند الناصية) و<b>on the left / right</b> لوصف مكان المبنى.",
       "form": "It’s next to … / opposite … / after …",
       "examples": [
        {
         "en": "It’s **next to** the cinema.",
         "ar": "إنّه بجانب السينما."
        },
        {
         "en": "It’s **opposite** the hospital.",
         "ar": "إنّه مقابل المستشفى."
        },
        {
         "en": "It’s **after** the hospital.",
         "ar": "إنّه بعد المستشفى."
        },
        {
         "en": "It’s **on the corner**.",
         "ar": "إنّه عند الناصية."
        }
       ],
       "questions": [
        {
         "q": "The shop is ___ the hospital. (on the other side of the road)",
         "o": [
          "opposite",
          "along",
          "finally"
         ],
         "a": 0
        },
        {
         "q": "The shoe shop is ___ the cinema. (beside)",
         "o": [
          "turn",
          "next to",
          "sell"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "It’s on the ___. (the place where two roads meet)",
         "a": [
          "corner"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "The",
          "food",
          "shop",
          "is",
          "opposite",
          "the",
          "hospital."
         ]
        },
        {
         "tf": true,
         "q": "‘On the left’ and ‘on the right’ tell us the side of the road."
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
         "gift",
         "هدية"
        ],
        [
         "map",
         "خريطة"
        ],
        [
         "mosque",
         "مسجد"
        ],
        [
         "sell",
         "يبيع"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة finally؟",
       "o": [
        "وأخيراً",
        "بجانب",
        "هدية"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Jade wants a gift to take home to her family.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Nisreen goes to the gift shop with Jade.",
       "why": "هي ذاهبة إلى المدرسة.",
       "lv": "easy"
      },
      {
       "q": "‘Turn left’ means ___.",
       "o": [
        "انعطف يميناً",
        "سِرْ إلى الخلف",
        "انعطف يساراً"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "Soap made from ___ oil comes from Nablus. (olive)",
       "a": [
        "olive"
       ],
       "lv": "medium"
      },
      {
       "q": "The craftsmen ___ their ceramics in the old city.",
       "o": [
        "turn",
        "hang",
        "sell"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "The",
        "mosque",
        "is",
        "on",
        "the",
        "corner."
       ],
       "lv": "medium"
      },
      {
       "q": "Please walk ___ this road to reach the market.",
       "o": [
        "along",
        "opposite",
        "finally"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "It’s ___ to the cinema. (next)",
       "a": [
        "next"
       ],
       "lv": "medium"
      },
      {
       "q": "‘You’ve been a great help’ means ___.",
       "o": [
        "لن أساعدك",
        "لقد ساعدتَني كثيراً",
        "أنا لا أحتاج مساعدة"
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Can",
        "you",
        "tell",
        "me",
        "the",
        "way",
        "to",
        "the",
        "book",
        "shop?"
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "They use ___ from the olive tree. (wood)",
       "a": [
        "wood"
       ],
       "lv": "hard"
      },
      {
       "q": "What does ‘You’re welcome’ answer?",
       "o": [
        "Goodbye.",
        "Thank you very much.",
        "Excuse me."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "‘Opposite’ means beside.",
       "why": "opposite تعني مقابل لا بجانب.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "13": {
   "title": "العالم المتحدّث",
   "titleEn": "The talking world",
   "lessons": [
    {
     "id": "13-1",
     "title": "The talking world",
     "titleAr": "العالم المتحدّث",
     "vocab": [
      {
       "en": "communications",
       "ar": "الاتّصالات",
       "em": "📡",
       "ex": "Modern communications allow us to keep in contact.",
       "exAr": "تتيح لنا الاتّصالات الحديثة أن نبقى على تواصل."
      },
      {
       "en": "contact",
       "ar": "تواصل / اتّصال",
       "em": "🤝",
       "ex": "Palestinian people live all over the world but they keep in contact.",
       "exAr": "يعيش الفلسطينيون في أنحاء العالم لكنّهم يبقون على تواصل."
      },
      {
       "en": "revolution",
       "ar": "ثورة / تحوّل كبير",
       "em": "🔄",
       "ex": "The mobile phone allowed a second revolution in communications.",
       "exAr": "أتاح الهاتف المحمول تحوّلاً ثانياً في الاتّصالات."
      },
      {
       "en": "network",
       "ar": "شبكة",
       "em": "🕸️",
       "ex": "Millions of people are now on the world’s telephone network.",
       "exAr": "ملايين الناس الآن على شبكة الهاتف العالمية."
      },
      {
       "en": "satellite",
       "ar": "قمر اصطناعي",
       "em": "🛰️",
       "ex": "Satellite phones use satellites in outer space.",
       "exAr": "تستعمل الهواتف الفضائية أقماراً اصطناعية في الفضاء."
      },
      {
       "en": "outer space",
       "ar": "الفضاء الخارجي",
       "em": "🚀",
       "ex": "Satellites in outer space help the phones work anywhere.",
       "exAr": "تساعد الأقمار الاصطناعية في الفضاء الهواتف على العمل في أيّ مكان."
      },
      {
       "en": "video call",
       "ar": "مكالمة فيديو",
       "em": "📹",
       "ex": "I must make a video call to my father.",
       "exAr": "يجب أن أُجري مكالمة فيديو مع أبي."
      },
      {
       "en": "camera",
       "ar": "كاميرا",
       "em": "📷",
       "ex": "We only need to put a small camera on a computer.",
       "exAr": "نحتاج فقط إلى وضع كاميرا صغيرة على الحاسوب."
      },
      {
       "en": "microphone",
       "ar": "ميكروفون",
       "em": "🎤",
       "ex": "We need a camera and a microphone for a video call.",
       "exAr": "نحتاج كاميرا وميكروفوناً لمكالمة الفيديو."
      },
      {
       "en": "receive",
       "ar": "يستلم",
       "em": "📥",
       "ex": "It took weeks to send a letter and then weeks to receive an answer.",
       "exAr": "استغرق إرسال الرسالة أسابيع ثمّ أسابيع لاستلام الردّ."
      },
      {
       "en": "email",
       "ar": "بريد إلكتروني",
       "em": "📧",
       "ex": "With a modern mobile phone they can send or receive emails.",
       "exAr": "بالهاتف المحمول الحديث يمكنهم إرسال الرسائل الإلكترونية أو استلامها."
      },
      {
       "en": "several",
       "ar": "عدّة",
       "em": "🔢",
       "ex": "It took several weeks to receive an answer.",
       "exAr": "استغرق استلام الردّ عدّة أسابيع."
      }
     ],
     "reading": {
      "title": "Keeping in contact",
      "paras": [
       {
        "en": "Palestinian people live all over the world. However, modern communications allow us to keep in contact. A hundred and fifty years ago, there were no phones and no email. It took weeks to send a letter to another country. And then it took several weeks to receive an answer. The telephone changed that.",
        "ar": "يعيش الفلسطينيون في أنحاء العالم. لكنّ الاتّصالات الحديثة تتيح لنا أن نبقى على تواصل. قبل مئة وخمسين سنة لم تكن هناك هواتف ولا بريد إلكتروني. كان إرسال رسالة إلى بلد آخر يستغرق أسابيع. ثمّ يستغرق استلام الردّ عدّة أسابيع. ثمّ غيّر الهاتف ذلك."
       },
       {
        "en": "The mobile phone allowed a second revolution in communications. Millions of people are now on the world’s telephone network. With a modern mobile phone they can talk, send text messages, send or receive emails or use the Internet.",
        "ar": "أتاح الهاتف المحمول تحوّلاً ثانياً في الاتّصالات. ملايين الناس الآن على شبكة الهاتف العالمية. وبالهاتف المحمول الحديث يستطيعون التحدّث وإرسال الرسائل النصّية وإرسال الرسائل الإلكترونية أو استلامها أو استعمال الإنترنت."
       },
       {
        "en": "However, the mobile phone network does not work at the top of mountains or out at sea. Sometimes it won’t work outside of towns and cities. Satellite phones use satellites in outer space so they will work anywhere. Video calls bring people’s faces into our home. These use the Internet so all we need to do is put a small camera and a microphone on a computer.",
        "ar": "لكنّ شبكة الهاتف المحمول لا تعمل على قمم الجبال ولا في عرض البحر. وأحياناً لا تعمل خارج البلدات والمدن. تستعمل الهواتف الفضائية أقماراً اصطناعية في الفضاء فتعمل في أيّ مكان. وتُدخل مكالمات الفيديو وجوه الناس إلى بيوتنا. وهي تستعمل الإنترنت فكلّ ما نحتاجه هو وضع كاميرا صغيرة وميكروفون على حاسوب."
       }
      ],
      "questions": [
       {
        "q": "How long did it take to send a letter to another country 150 years ago?",
        "o": [
         "Minutes",
         "Weeks",
         "Seconds"
        ],
        "a": 1
       },
       {
        "q": "What changed this?",
        "o": [
         "The telephone",
         "The radio",
         "The camera"
        ],
        "a": 0
       },
       {
        "q": "Where does the mobile phone network not work?",
        "o": [
         "In cities",
         "At school",
         "At the top of mountains or out at sea"
        ],
        "a": 2
       },
       {
        "q": "Why will satellite phones work anywhere?",
        "o": [
         "They use the Internet.",
         "They are very big.",
         "They use satellites in outer space."
        ],
        "a": 2
       },
       {
        "q": "What do we need for a video call?",
        "o": [
         "A small camera and a microphone",
         "Only a pen",
         "A postcard"
        ],
        "a": 0
       },
       {
        "tf": false,
        "q": "The first revolution in communications was the mobile phone."
       },
       {
        "tf": false,
        "q": "Mobile phones will work anywhere."
       }
      ]
     },
     "rules": [
      {
       "title": "have to / must",
       "titleAr": "have to وmust",
       "explain": "<b>have to</b> و<b>must</b> لهما المعنى نفسه: ما هو <b>واجب أو مهمّ جدّاً</b>. و<b>don’t / doesn’t have to</b> عكسهما: <b>ليس ضرورياً</b>.",
       "form": "I / You / We / They have to  |  He / She / It has to",
       "examples": [
        {
         "en": "I **must** make a video call to my father.",
         "ar": "يجب أن أُجري مكالمة فيديو مع أبي."
        },
        {
         "en": "He **has to** go to school.",
         "ar": "عليه أن يذهب إلى المدرسة."
        },
        {
         "en": "I **have to** do my homework.",
         "ar": "عليّ أن أحلّ واجبي."
        },
        {
         "en": "He **doesn’t have to** go home yet.",
         "ar": "ليس عليه أن يذهب إلى البيت بعد."
        }
       ],
       "questions": [
        {
         "q": "He ___ go to school.",
         "o": [
          "have to",
          "has to",
          "haves to"
         ],
         "a": 1
        },
        {
         "q": "You ___ run. You’re going to be late.",
         "o": [
          "don’t have to",
          "have to",
          "doesn’t have to"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "We ___ make the video call now. We can do it tomorrow. (don’t have to)",
         "a": [
          "don’t have to"
         ]
        },
        {
         "q": "Nawal ___ phone her father. He wants to speak to her.",
         "o": [
          "have to",
          "don’t have to",
          "has to"
         ],
         "a": 2
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "I",
          "have",
          "to",
          "do",
          "my",
          "homework."
         ]
        }
       ]
      },
      {
       "title": "because, although and so",
       "titleAr": "because وalthough وso",
       "explain": "<b>because</b> (لأنّ) تعطي السبب. <b>so</b> (لذلك) تعطي النتيجة. <b>although</b> (رغم أنّ) تربط فكرتين متعاكستين.",
       "form": "reason: because | result: so | contrast: although",
       "examples": [
        {
         "en": "I didn’t visit you **because** I was ill.",
         "ar": "لم أزرك لأنّي كنت مريضاً."
        },
        {
         "en": "I want a new laptop **so** I have to save my money.",
         "ar": "أريد حاسوباً محمولاً جديداً لذلك عليّ أن أوفّر مالي."
        },
        {
         "en": "**Although** my computer is working, I can’t receive emails.",
         "ar": "رغم أنّ حاسوبي يعمل لا أستطيع استلام الرسائل."
        }
       ],
       "questions": [
        {
         "q": "I didn’t visit you yesterday ___ I was ill.",
         "o": [
          "because",
          "although",
          "so"
         ],
         "a": 0
        },
        {
         "q": "I can’t receive emails ___ my computer is working.",
         "o": [
          "because",
          "although",
          "so"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "I want to buy a laptop ___ I have to save money. (so)",
         "a": [
          "so"
         ]
        },
        {
         "q": "I was tired ___ I went to bed early.",
         "o": [
          "so",
          "although",
          "but also"
         ],
         "a": 0
        },
        {
         "tf": true,
         "q": "We use ‘because’ to give a reason."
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
         "network",
         "شبكة"
        ],
        [
         "satellite",
         "قمر اصطناعي"
        ],
        [
         "camera",
         "كاميرا"
        ],
        [
         "receive",
         "يستلم"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة revolution؟",
       "o": [
        "شبكة",
        "ميكروفون",
        "ثورة / تحوّل كبير"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "The telephone changed how people communicate.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "A hundred and fifty years ago there were phones and email.",
       "why": "لم تكن هناك هواتف ولا بريد إلكتروني.",
       "lv": "easy"
      },
      {
       "q": "A video call needs a camera and a ___.",
       "o": [
        "satellite",
        "revolution",
        "microphone"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "He ___ to go to school. (has)",
       "a": [
        "has"
       ],
       "lv": "medium"
      },
      {
       "q": "The mobile network does not work at the top of ___.",
       "o": [
        "mountains",
        "phones",
        "video calls"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Satellite",
        "phones",
        "will",
        "work",
        "anywhere."
       ],
       "lv": "medium"
      },
      {
       "q": "You ___ run. You are not late.",
       "o": [
        "have to",
        "don’t have to",
        "must"
       ],
       "a": 1,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "It took ___ weeks to receive an answer. (several)",
       "a": [
        "several"
       ],
       "lv": "medium"
      },
      {
       "q": "Which sentence means ‘it is not necessary’?",
       "o": [
        "He must go home.",
        "He doesn’t have to go home.",
        "He has to go home."
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "Video",
        "calls",
        "bring",
        "people’s",
        "faces",
        "into",
        "our",
        "home."
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "I was ill, ___ I didn’t visit you. (so)",
       "a": [
        "so"
       ],
       "lv": "hard"
      },
      {
       "q": "‘Keep in contact’ means ___.",
       "o": [
        "يرسل رسالة",
        "يشتري هاتفاً",
        "يبقى على تواصل"
       ],
       "a": 2,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "‘Must’ and ‘have to’ have opposite meanings.",
       "why": "لهما المعنى نفسه تقريباً.",
       "lv": "hard"
      }
     ]
    }
   ]
  },
  "14": {
   "title": "هيّا نذهب في نزهة",
   "titleEn": "Let’s go for a picnic!",
   "lessons": [
    {
     "id": "14-1",
     "title": "Let’s go for a picnic!",
     "titleAr": "هيّا نذهب في نزهة",
     "vocab": [
      {
       "en": "carry",
       "ar": "يحمل",
       "em": "🎒",
       "ex": "This picnic bag is very heavy – I can’t carry it.",
       "exAr": "حقيبة النزهة هذه ثقيلة جدّاً؛ لا أستطيع حملها."
      },
      {
       "en": "catch",
       "ar": "يستقلّ / يلحق",
       "em": "🚌",
       "ex": "We can go by taxi or catch a bus.",
       "exAr": "نستطيع الذهاب بسيّارة أجرة أو استقلال حافلة."
      },
      {
       "en": "decide",
       "ar": "يقرّر",
       "em": "🤔",
       "ex": "I can’t decide what I want to do this weekend.",
       "exAr": "لا أستطيع أن أقرّر ماذا أريد أن أفعل في عطلة هذا الأسبوع."
      },
      {
       "en": "forget",
       "ar": "ينسى",
       "em": "🙈",
       "ex": "Please don’t forget your homework tomorrow.",
       "exAr": "من فضلك لا تنسَ واجبك غداً."
      },
      {
       "en": "same",
       "ar": "نفسه",
       "em": "🟰",
       "ex": "Majed’s family always go to the same picnic place.",
       "exAr": "تذهب عائلة ماجد دائماً إلى مكان النزهة نفسه."
      },
      {
       "en": "sandwich",
       "ar": "شطيرة",
       "em": "🥪",
       "ex": "We have lots of bread so I will make some sandwiches.",
       "exAr": "لدينا خبز كثير لذلك سأصنع بعض الشطائر."
      },
      {
       "en": "suggestion",
       "ar": "اقتراح",
       "em": "💡",
       "ex": "Can you give me a suggestion for what we can do?",
       "exAr": "هل تعطيني اقتراحاً لما نستطيع فعله؟"
      },
      {
       "en": "weekend",
       "ar": "عطلة نهاية الأسبوع",
       "em": "📆",
       "ex": "People often ask me what I like to do at weekends.",
       "exAr": "كثيراً ما يسألني الناس ماذا أحبّ أن أفعل في عطلة نهاية الأسبوع."
      },
      {
       "en": "bring",
       "ar": "يُحضر",
       "em": "🧺",
       "ex": "Nature brings you great happiness.",
       "exAr": "تجلب لك الطبيعة سعادة عظيمة."
      },
      {
       "en": "huge",
       "ar": "ضخم",
       "em": "🌲",
       "ex": "At the end there are some woods with huge old trees.",
       "exAr": "في النهاية هناك غابة فيها أشجار قديمة ضخمة."
      },
      {
       "en": "narrow",
       "ar": "ضيّق",
       "em": "🚶",
       "ex": "The narrow path takes you along a valley.",
       "exAr": "يأخذك الممرّ الضيّق على امتداد وادٍ."
      },
      {
       "en": "nature",
       "ar": "الطبيعة",
       "em": "🌿",
       "ex": "You enjoy nature with your family.",
       "exAr": "تستمتع بالطبيعة مع عائلتك."
      },
      {
       "en": "path",
       "ar": "ممرّ",
       "em": "🥾",
       "ex": "You leave the car and walk along a small path.",
       "exAr": "تترك السيّارة وتمشي على ممرّ صغير."
      },
      {
       "en": "protect",
       "ar": "يحمي",
       "em": "🛡️",
       "ex": "The huge old trees protect you from the wind and the sun.",
       "exAr": "تحميك الأشجار القديمة الضخمة من الريح والشمس."
      },
      {
       "en": "route",
       "ar": "طريق / مسار",
       "em": "🛣️",
       "ex": "I tell them about the route that takes you between two mountains.",
       "exAr": "أخبرهم عن الطريق الذي يأخذك بين جبلين."
      },
      {
       "en": "woods",
       "ar": "غابة صغيرة",
       "em": "🌳",
       "ex": "At the end there are some woods.",
       "exAr": "في النهاية هناك غابة صغيرة."
      }
     ],
     "reading": {
      "title": "Majed’s favourite picnic place",
      "paras": [
       {
        "en": "People often ask me what I like to do at weekends. My answer is always the same: I like to go for a picnic with my family. ‘Oh, do you have a favourite place?’ they ask.",
        "ar": "كثيراً ما يسألني الناس ماذا أحبّ أن أفعل في عطلة نهاية الأسبوع. جوابي دائماً هو نفسه: أحبّ أن أذهب في نزهة مع عائلتي. «آه، هل لديك مكان مفضّل؟» يسألون."
       },
       {
        "en": "So I tell them about a beautiful quiet place we know. I tell them about the route that takes you between two mountains. You leave the car and walk along a small path.",
        "ar": "فأخبرهم عن مكان جميل هادئ نعرفه. أخبرهم عن الطريق الذي يأخذك بين جبلين. تترك السيّارة وتمشي على ممرّ صغير."
       },
       {
        "en": "The narrow path takes you along a valley where there are always lots of flowers. At the end there are some woods with huge old trees. They protect you from the wind and the sun. There you eat your picnic. You listen to the birds singing and smell the flowers. You enjoy nature with your family. It brings you great happiness.",
        "ar": "يأخذك الممرّ الضيّق على امتداد وادٍ فيه دائماً أزهار كثيرة. وفي النهاية توجد غابة فيها أشجار قديمة ضخمة. إنّها تحميك من الريح والشمس. هناك تأكل نزهتك. تستمع إلى غناء العصافير وتشمّ الأزهار. تستمتع بالطبيعة مع عائلتك. إنّها تجلب لك سعادة عظيمة."
       },
       {
        "en": "‘Oh,’ they say. ‘It sounds wonderful. Where is it?’ But I don’t tell them. I don’t want it to be popular. It is my place. So no, I won’t tell you where it is.",
        "ar": "«آه،» يقولون. «يبدو رائعاً. أين هو؟» لكنّي لا أخبرهم. لا أريده أن يصبح مشهوراً. إنّه مكاني. لذلك لا، لن أخبرك أين هو."
       }
      ],
      "questions": [
       {
        "q": "Where does the path from the car park take you?",
        "o": [
         "To a big city",
         "Along a valley with lots of flowers",
         "To the sea"
        ],
        "a": 1
       },
       {
        "q": "What protects you from the wind and the sun?",
        "o": [
         "The woods with huge old trees",
         "A hat",
         "A tent"
        ],
        "a": 0
       },
       {
        "q": "Why doesn’t Majed tell people about the picnic place?",
        "o": [
         "He forgot where it is.",
         "It is very far.",
         "He doesn’t want it to be popular."
        ],
        "a": 2
       },
       {
        "q": "Who does Majed go for a picnic with?",
        "o": [
         "His friends",
         "His teacher",
         "His family"
        ],
        "a": 2
       },
       {
        "q": "What do you listen to at the picnic place?",
        "o": [
         "Birds singing",
         "Cars",
         "Music"
        ],
        "a": 0
       },
       {
        "tf": false,
        "q": "The picnic place is usually windy."
       },
       {
        "tf": true,
        "q": "Majed likes nature."
       }
      ]
     },
     "rules": [
      {
       "title": "may and might",
       "titleAr": "may وmight",
       "explain": "نستعمل <b>may</b> و<b>might</b> لنقول إنّ شيئاً <b>ممكن</b> الحدوث وليس مؤكّداً. لهما المعنى نفسه، ونضعهما <b>قبل الفعل</b>. وننفي بـ <b>may not / might not</b>.",
       "form": "Subject + may / might (not) + verb",
       "examples": [
        {
         "en": "It **may** rain.",
         "ar": "قد تمطر."
        },
        {
         "en": "It **might** rain but it might not.",
         "ar": "قد تمطر وقد لا تمطر."
        },
        {
         "en": "Fatima **may not** be feeling well.",
         "ar": "قد لا تكون فاطمة بخير."
        },
        {
         "en": "We **might** have a picnic.",
         "ar": "قد نذهب في نزهة."
        }
       ],
       "questions": [
        {
         "q": "It ___ be sunny tomorrow.",
         "o": [
          "may is",
          "may",
          "maying"
         ],
         "a": 1
        },
        {
         "q": "I ___ not want to eat tonight.",
         "o": [
          "might is",
          "might",
          "mights"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "Maybe Fatima isn’t feeling well. → Fatima ___ not be feeling well. (may)",
         "a": [
          "may"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "It",
          "may",
          "be",
          "windy",
          "tomorrow."
         ]
        },
        {
         "q": "Which sentence uses might correctly?",
         "o": [
          "You miss might the lesson.",
          "You might to miss the lesson.",
          "You might miss the lesson."
         ],
         "a": 2
        }
       ]
      },
      {
       "title": "before and after",
       "titleAr": "before وafter",
       "explain": "<b>before</b> = قبل و<b>after</b> = بعد. نستعملهما مع الأيّام والأحداث: <b>Tomorrow is the day after today.</b>",
       "form": "before = قبل  |  after = بعد",
       "examples": [
        {
         "en": "Yesterday is the day **before** today.",
         "ar": "أمس هو اليوم الذي قبل اليوم."
        },
        {
         "en": "Tomorrow is the day **after** today.",
         "ar": "غداً هو اليوم الذي بعد اليوم."
        },
        {
         "en": "Father will take us to school **before** he starts work.",
         "ar": "سيوصلنا أبي إلى المدرسة قبل أن يبدأ عمله."
        },
        {
         "en": "He will pick us up **after** he finishes.",
         "ar": "سيأخذنا بعد أن ينتهي."
        }
       ],
       "questions": [
        {
         "q": "Tomorrow is the day ___ today.",
         "o": [
          "after",
          "before",
          "along"
         ],
         "a": 0
        },
        {
         "q": "Yesterday is the day ___ today.",
         "o": [
          "after",
          "before",
          "same"
         ],
         "a": 1
        },
        {
         "type": "type",
         "q": "I eat breakfast ___ I go to school. (before)",
         "a": [
          "before"
         ]
        },
        {
         "type": "order",
         "q": "رتّب الكلمات لتكوّن جملة صحيحة",
         "words": [
          "I",
          "do",
          "my",
          "homework",
          "after",
          "school."
         ]
        },
        {
         "tf": true,
         "q": "‘After’ means ‘بعد’."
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
         "path",
         "ممرّ"
        ],
        [
         "nature",
         "الطبيعة"
        ],
        [
         "protect",
         "يحمي"
        ],
        [
         "sandwich",
         "شطيرة"
        ]
       ],
       "lv": "easy"
      },
      {
       "q": "ما معنى كلمة weekend؟",
       "o": [
        "عطلة نهاية الأسبوع",
        "اقتراح",
        "ممرّ"
       ],
       "a": 0,
       "lv": "easy"
      },
      {
       "tf": true,
       "q": "Majed likes to go for a picnic with his family.",
       "lv": "easy"
      },
      {
       "tf": false,
       "q": "Majed’s family go to a different place every weekend.",
       "why": "يذهبون دائماً إلى المكان نفسه.",
       "lv": "easy"
      },
      {
       "q": "‘Huge’ means ___.",
       "o": [
        "ضيّق",
        "هادئ",
        "ضخم"
       ],
       "a": 2,
       "lv": "easy"
      },
      {
       "type": "type",
       "q": "Please don’t ___ your homework tomorrow. (forget)",
       "a": [
        "forget"
       ],
       "lv": "medium"
      },
      {
       "q": "The ___ path takes you along a valley.",
       "o": [
        "huge",
        "same",
        "narrow"
       ],
       "a": 2,
       "lv": "medium"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "I",
        "tell",
        "them",
        "about",
        "the",
        "route."
       ],
       "lv": "medium"
      },
      {
       "q": "It ___ rain but it might not.",
       "o": [
        "may",
        "is may",
        "might to"
       ],
       "a": 0,
       "lv": "medium"
      },
      {
       "type": "type",
       "q": "It’s a long distance. We can go by taxi or ___ a bus. (catch)",
       "a": [
        "catch"
       ],
       "lv": "medium"
      },
      {
       "q": "‘It might rain’ means ___.",
       "o": [
        "it will certainly rain",
        "it is possible that it rains",
        "it can never rain"
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "type": "order",
       "q": "رتّب الكلمات لتكوّن جملة صحيحة",
       "words": [
        "It",
        "might",
        "rain",
        "but",
        "it",
        "might",
        "not."
       ],
       "lv": "hard"
      },
      {
       "type": "type",
       "q": "Perhaps she’ll feel better. → She ___ feel better. (might)",
       "a": [
        "might"
       ],
       "lv": "hard"
      },
      {
       "q": "What do you do ‘after’ breakfast?",
       "o": [
        "Something earlier",
        "Something later",
        "Nothing"
       ],
       "a": 1,
       "lv": "hard"
      },
      {
       "tf": false,
       "q": "We put may and might after the verb.",
       "why": "نضعهما قبل الفعل.",
       "lv": "hard"
      }
     ]
    }
   ]
  }
 }
};
