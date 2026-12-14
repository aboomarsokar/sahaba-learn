/* بطاقات شرح القواعد: لكلّ قاعدة سلسلة بطاقات (تعريف ← تكوين ← نفي ← سؤال ← ملاحظة).
   المفتاح: <رقم الدرس>#<رقم القاعدة>.   وسوم التلوين: {s|فاعل} {v|فعل} {t|أداة تكوين} {n|أداة نفي} */
window.LEXORA_RULECARDS = {
 "1-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|adverbs of frequency} to say how often something happens.",
   "useAr": "نستعمل {t|ظروف التكرار} لنقول كم مرّة يحدث الشيء.",
   "signals": [
    "always",
    "usually",
    "often",
    "sometimes",
    "never"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|adverb} + {v|verb}",
   "examples": [
    {
     "en": "I {t|usually} {v|smile} at new people.",
     "ar": "أبتسم عادةً لأشخاص جدد."
    },
    {
     "en": "She {t|sometimes} {v|hugs} her friends.",
     "ar": "تعانق صديقاتها أحياناً."
    }
   ],
   "tip": "الظرف قبل الفعل العادي."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {v|be} + {t|adverb}",
   "examples": [
    {
     "en": "I am {t|often} quiet.",
     "ar": "أنا هادئ غالباً."
    },
    {
     "en": "They aren’t {t|usually} happy.",
     "ar": "ليسوا سعداء عادةً."
    }
   ],
   "tip": "بعد am / is / are نضع الظرف بعدها."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|How often} + do + {s|you} + {v|verb}?",
   "examples": [
    {
     "en": "{t|How often} do you see your cousin?",
     "ar": "كم مرّة ترى ابن عمّك؟"
    },
    {
     "en": "Do you {t|often} go to the beach?",
     "ar": "هل تذهب إلى الشاطئ غالباً؟"
    }
   ],
   "tip": "Yes, I always do. / No, I never do."
  },
  {
   "k": "note",
   "label": "Word formation",
   "labelAr": "تكوين الجمع",
   "body": "الجمع الشاذّ: <b>man → men</b> و<b>woman → women</b>.",
   "examples": [
    {
     "en": "Men often shake hands.",
     "ar": "غالباً يتصافح الرجال."
    },
    {
     "en": "Women sometimes do too.",
     "ar": "والنساء أحياناً كذلك."
    }
   ]
  }
 ],
 "1-1#1": [
  {
   "k": "intro",
   "useEn": "We end a {t|question} with ? and a {t|sentence} with a full stop.",
   "useAr": "ننهي {t|السؤال} بعلامة ? و{t|الجملة} بنقطة.",
   "signals": [
    "?",
    "."
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Statement} + {t|.}",
   "examples": [
    {
     "en": "I usually go by bus{t|.}",
     "ar": "أذهب عادةً بالحافلة."
    }
   ],
   "tip": "ابدأ بحرف كبير وانتهِ بنقطة."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{s|Question} + {t|?}",
   "examples": [
    {
     "en": "Do you often go to the beach{t|?}",
     "ar": "هل تذهب إلى الشاطئ غالباً؟"
    }
   ],
   "tip": "السؤال ينتهي بعلامة استفهام."
  }
 ],
 "2-1#0": [
  {
   "k": "intro",
   "useEn": "We use the {t|present continuous} for actions happening now and for change.",
   "useAr": "نستعمل {t|المضارع المستمر} لأفعال تحدث الآن ولما يتغيّر.",
   "signals": [
    "now",
    "these days",
    "every year"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|am / is / are} + {v|verb-ing}",
   "examples": [
    {
     "en": "I’m {v|learning} standard Arabic.",
     "ar": "أتعلّم الفصحى."
    },
    {
     "en": "The world is {v|changing}.",
     "ar": "العالم يتغيّر."
    }
   ],
   "tip": "نضيف ing إلى الفعل."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {t|am / is / are} + {n|not} + {v|verb-ing}",
   "examples": [
    {
     "en": "The number is {n|not} {v|falling}.",
     "ar": "العدد لا يتناقص."
    }
   ],
   "tip": "النفي بإضافة not بعد am / is / are."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Am / Is / Are} + {s|subject} + {v|verb-ing}?",
   "examples": [
    {
     "en": "{t|Are} you {v|learning} Palestinian Arabic?",
     "ar": "هل تتعلّم العربية الفلسطينية؟"
    },
    {
     "en": "{t|Is} he {v|visiting} more countries?",
     "ar": "هل يزور بلداناً أكثر؟"
    }
   ],
   "tip": "Yes, I am. / No, he isn’t."
  }
 ],
 "2-1#1": [
  {
   "k": "intro",
   "useEn": "We write {t|contractions} such as I’m and they’re when we speak.",
   "useAr": "نكتب {t|الاختصارات} مثل I’m وthey’re في الكلام.",
   "signals": [
    "I’m",
    "you’re",
    "we’re",
    "they’re"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Pronoun} + {t|’m / ’re / ’s}",
   "examples": [
    {
     "en": "{s|They}{t|’re} learning English.",
     "ar": "إنّهم يتعلّمون الإنجليزية."
    },
    {
     "en": "{s|We}{t|’re} speaking more languages.",
     "ar": "نتكلّم لغات أكثر."
    }
   ],
   "tip": "الفاصلة العليا مكان الحرف المحذوف."
  }
 ],
 "3-1#0": [
  {
   "k": "intro",
   "useEn": "We use the {t|present simple} with verbs of thinking, feeling and liking.",
   "useAr": "نستعمل {t|المضارع البسيط} مع أفعال التفكير والشعور والحبّ.",
   "signals": [
    "think",
    "know",
    "like",
    "love",
    "want"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {v|think / know / like / want}",
   "examples": [
    {
     "en": "I {v|think} it’s angry.",
     "ar": "أظنّ أنّه غاضب."
    },
    {
     "en": "It {v|wants} food.",
     "ar": "هو يريد طعاماً."
    }
   ],
   "tip": "لا نقول I’m knowing ولا I’m liking."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|don’t / doesn’t} + {v|verb}",
   "examples": [
    {
     "en": "I {n|don’t} {v|like} dogs very much.",
     "ar": "لا أحبّ الكلاب كثيراً."
    }
   ],
   "tip": "للمفرد الغائب نستعمل doesn’t."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Do / Does} + {s|subject} + {v|verb}?",
   "examples": [
    {
     "en": "{t|Do} you {v|understand} dogs?",
     "ar": "هل تفهم الكلاب؟"
    },
    {
     "en": "{t|Do} you {v|hear} that noise?",
     "ar": "هل تسمع ذلك الصوت؟"
    }
   ],
   "tip": "Yes, I do. / No, I don’t."
  }
 ],
 "3-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|I think} to give an opinion.",
   "useAr": "نستعمل {t|I think} لإبداء الرأي.",
   "signals": [
    "I think",
    "I don’t think so",
    "What do you mean?"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|I think} + {s|sentence}",
   "examples": [
    {
     "en": "{t|I think} it’s {v|interesting}.",
     "ar": "أظنّه مثيراً للاهتمام."
    },
    {
     "en": "{t|I think} he {v|likes} it.",
     "ar": "أظنّه يحبّه."
    }
   ],
   "tip": "نضيف so في الجواب القصير."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|What do you think of} + {s|this}?",
   "examples": [
    {
     "en": "{t|What do you think of} this?",
     "ar": "ما رأيك بهذا؟"
    }
   ],
   "tip": "I like it. / I don’t think so."
  }
 ],
 "4-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|going to} to say what we intend to do.",
   "useAr": "نستعمل {t|going to} لنقول ما ننوي فعله.",
   "signals": [
    "tonight",
    "tomorrow",
    "next Saturday",
    "soon"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|am / is / are going to} + {v|verb}",
   "examples": [
    {
     "en": "They are {t|going to} {v|phone} Iqbal.",
     "ar": "سوف تتّصلان بإقبال."
    },
    {
     "en": "I am {t|going to} {v|save} his number.",
     "ar": "سأحفظ رقمه."
    }
   ],
   "tip": "بعد going to نضع الفعل الأصلي."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {t|am / is / are} + {n|not} + {t|going to} + {v|verb}",
   "examples": [
    {
     "en": "I am {n|not} {t|going to} {v|call} now.",
     "ar": "لن أتّصل الآن."
    }
   ],
   "tip": "نضع not بعد am / is / are."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Is / Are} + {s|subject} + {t|going to} + {v|verb}?",
   "examples": [
    {
     "en": "{t|Are} you {t|going to} {v|come} over?",
     "ar": "هل ستأتي للزيارة؟"
    }
   ],
   "tip": "Yes, I am. / No, I’m not."
  }
 ],
 "4-1#1": [
  {
   "k": "intro",
   "useEn": "We read phone numbers {t|one number at a time}.",
   "useAr": "نقرأ أرقام الهاتف {t|رقماً رقماً}.",
   "signals": [
    "oh",
    "zero",
    "double"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|double} + {s|number}",
   "examples": [
    {
     "en": "66 → {t|double} {s|six}",
     "ar": "66 تُقرأ double six"
    },
    {
     "en": "00 → {t|double} {s|oh}",
     "ar": "00 تُقرأ double oh"
    }
   ],
   "tip": "double للرقم المكرّر مرّتين."
  },
  {
   "k": "note",
   "label": "Remember",
   "labelAr": "تذكّر",
   "body": "نقرأ 0 بـ oh أو zero.",
   "examples": [
    {
     "en": "0 → oh",
     "ar": "الصفر تُقرأ oh"
    }
   ]
  }
 ],
 "4-1#2": [
  {
   "k": "intro",
   "useEn": "We use {t|capital letters} and {t|punctuation} in messages.",
   "useAr": "نستعمل {t|الحروف الكبيرة} و{t|علامات الترقيم} في الرسائل.",
   "signals": [
    "Dear",
    "?",
    "!"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|Capital} {s|letter} … {t|.}",
   "examples": [
    {
     "en": "{t|G}ood morning, Mrs Kamal{t|.}",
     "ar": "صباح الخير يا سيّدة كمال."
    }
   ],
   "tip": "ابدأ بحرف كبير وانتهِ بعلامة."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{s|Question} {t|?}",
   "examples": [
    {
     "en": "Can I speak to Ali, please{t|?}",
     "ar": "هل أستطيع التحدّث إلى عليّ؟"
    }
   ],
   "tip": "السؤال بعلامة استفهام."
  }
 ],
 "5-1#0": [
  {
   "k": "intro",
   "useEn": "We use the {t|present perfect} for a past action with an effect on the present.",
   "useAr": "نستعمل {t|المضارع التامّ} لفعل مضى وله أثر في الحاضر.",
   "signals": [
    "just",
    "already",
    "yet"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|have / has} + {v|past participle}",
   "examples": [
    {
     "en": "They {t|have} {v|finished} the match.",
     "ar": "لقد أنهوا المباراة."
    },
    {
     "en": "He {t|has} {v|fallen} over.",
     "ar": "لقد وقع."
    }
   ],
   "tip": "المنتظم + ed، والشاذّ نحفظه."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {t|haven’t / hasn’t} + {v|past participle}",
   "examples": [
    {
     "en": "They {n|haven’t} {v|scored} yet.",
     "ar": "لم يسجّلوا بعد."
    }
   ],
   "tip": "النفي بـ haven’t / hasn’t."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Have / Has} + {s|subject} + {v|past participle}?",
   "examples": [
    {
     "en": "{t|Have} they {v|scored}?",
     "ar": "هل سجّلوا؟"
    }
   ],
   "tip": "Yes, they have. / No, they haven’t."
  },
  {
   "k": "note",
   "label": "Past participles",
   "labelAr": "تصريفات مهمّة",
   "body": "start → started · score → scored · fall → fallen · win → won · see → seen · have → had · do → done.",
   "examples": [
    {
     "en": "He has won.",
     "ar": "لقد فاز."
    },
    {
     "en": "She has seen it.",
     "ar": "لقد رأته."
    }
   ]
  }
 ],
 "5-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|just}, {t|already} and {t|yet} with the present perfect.",
   "useAr": "نستعمل {t|just} و{t|already} و{t|yet} مع المضارع التامّ.",
   "signals": [
    "just",
    "already",
    "yet"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|have / has} + {t|just / already} + {v|past participle}",
   "examples": [
    {
     "en": "They have {t|just} {v|finished}.",
     "ar": "لقد انتهوا للتوّ."
    },
    {
     "en": "He has {t|already} {v|scored}.",
     "ar": "لقد سجّل بالفعل."
    }
   ],
   "tip": "just وalready قبل التصريف الثالث."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|haven’t / hasn’t} + {v|past participle} + {t|yet}",
   "examples": [
    {
     "en": "They haven’t {v|scored} {t|yet}.",
     "ar": "لم يسجّلوا بعد."
    }
   ],
   "tip": "yet في آخر الجملة."
  }
 ],
 "6-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|phrasal verbs} like {v|tidy up} and {v|throw away} in everyday English.",
   "useAr": "نستعمل {t|الأفعال المركّبة} مثل {v|tidy up} و{v|throw away} في الكلام اليومي.",
   "signals": [
    "already",
    "just",
    "yet"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|has / have} + {v|participle} + {t|particle}",
   "examples": [
    {
     "en": "Noor has {t|already} {v|cut up} the box.",
     "ar": "قطّعت نور الصندوق بالفعل."
    },
    {
     "en": "I’ve {t|just} {v|tidied up}.",
     "ar": "لقد رتّبتُ للتوّ."
    }
   ],
   "tip": "الحرف up/away يبقى مع الفعل."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|hasn’t / haven’t} + {v|participle} + {t|yet}",
   "examples": [
    {
     "en": "I {n|haven’t} {v|swept up} {t|yet}.",
     "ar": "لم أكنس بعد."
    }
   ],
   "tip": "yet في النهاية."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Have / Has} + {s|subject} + {v|participle} + {t|yet}?",
   "examples": [
    {
     "en": "{t|Has} he {v|tidied up} the kitchen {t|yet}?",
     "ar": "هل رتّب المطبخ بعد؟"
    }
   ],
   "tip": "Yes, he has. / No, he hasn’t."
  }
 ],
 "6-1#1": [
  {
   "k": "intro",
   "useEn": "We ask {t|Have you … yet?} to find out if something has happened.",
   "useAr": "نسأل {t|Have you … yet?} لنعرف هل حدث شيء.",
   "signals": [
    "yet",
    "been to"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|Have / Has} + {s|subject} + {v|participle} + {t|yet}?",
   "examples": [
    {
     "en": "{t|Have} you {v|finished} {t|yet}?",
     "ar": "هل انتهيتَ بعد؟"
    }
   ],
   "tip": "سؤال عمّا مضى."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|hasn’t} + {v|been} + {t|yet}",
   "examples": [
    {
     "en": "Noor {n|hasn’t} {v|been} to Jerusalem {t|yet}.",
     "ar": "لم تزر نور القدس بعد."
    }
   ],
   "tip": "been to = زار وعاد."
  }
 ],
 "7-1#0": [
  {
   "k": "intro",
   "useEn": "We give {t|instructions} with the verb and {t|advice} with should.",
   "useAr": "نعطي {t|التعليمات} بفعل الأمر و{t|النصيحة} بـ should.",
   "signals": [
    "should",
    "don’t",
    "first"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{v|Verb} … .  |  {s|You} {t|should} {v|verb}",
   "examples": [
    {
     "en": "{v|Put on} a hat.",
     "ar": "ارتدِ قبّعة."
    },
    {
     "en": "You {t|should} {v|take} water.",
     "ar": "يجب أن تأخذ ماءً."
    }
   ],
   "tip": "فعل الأمر بلا فاعل."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{n|Don’t} + {v|verb}",
   "examples": [
    {
     "en": "{n|Don’t} {v|be} late!",
     "ar": "لا تتأخّر!"
    }
   ],
   "tip": "النهي بـ Don’t."
  }
 ],
 "7-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|-self / -selves} when the action goes back to the doer.",
   "useAr": "نستعمل {t|-self / -selves} حين يعود الفعل على الفاعل.",
   "signals": [
    "hurt",
    "help",
    "teach"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {v|verb} + {t|himself / herself / themselves}",
   "examples": [
    {
     "en": "He cut {t|himself}.",
     "ar": "جرح نفسه."
    },
    {
     "en": "We are helping {t|ourselves}.",
     "ar": "نحن نساعد أنفسنا."
    }
   ],
   "tip": "I → myself · you → yourself · we → ourselves."
  },
  {
   "k": "note",
   "label": "each other",
   "labelAr": "each other",
   "body": "نستعمل each other حين يفعل اثنان شيئاً لبعضهما.",
   "examples": [
    {
     "en": "We plan to see {t|each other}.",
     "ar": "نخطّط لنرى بعضنا بعضاً."
    }
   ]
  }
 ],
 "8-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|says} to report what someone says.",
   "useAr": "نستعمل {t|says} لننقل ما يقوله شخص.",
   "signals": [
    "says",
    "say"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Name} + {t|says} + {v|he / she / they}",
   "examples": [
    {
     "en": "Jana {t|says} {v|she} isn’t good at science.",
     "ar": "تقول جنى إنّها ليست جيّدة في العلوم."
    }
   ],
   "tip": "I → he / she، we → they."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|People} + {t|say} + {v|they}",
   "examples": [
    {
     "en": "Some people {t|say} {v|they} will have a laptop.",
     "ar": "يقول بعض الناس إنّهم سيحصلون على حاسوب."
    }
   ],
   "tip": "مع الجمع نستعمل say."
  }
 ],
 "8-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|will} for predictions about the future.",
   "useAr": "نستعمل {t|will} لتوقّعات المستقبل.",
   "signals": [
    "next century",
    "in the next decades",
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
     "en": "There {t|will} {v|be} more computers.",
     "ar": "ستكون هناك حواسيب أكثر."
    },
    {
     "en": "Children {t|will} {v|stay} at home.",
     "ar": "سيبقى الأطفال في البيت."
    }
   ],
   "tip": "الفعل بعد will في أصله."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|will not / won’t} + {v|verb}",
   "examples": [
    {
     "en": "Teachers {n|will not} {v|teach}.",
     "ar": "لن يعلّم المعلّمون."
    }
   ],
   "tip": "won’t = will not."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Will} + {s|subject} + {v|verb}?",
   "examples": [
    {
     "en": "{t|Will} children {v|stay} at home?",
     "ar": "هل سيبقى الأطفال في البيت؟"
    }
   ],
   "tip": "Yes, they will. / No, they won’t."
  }
 ],
 "9-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|question tags} when we think we know the answer.",
   "useAr": "نستعمل {t|question tags} حين نظنّ أنّنا نعرف الجواب.",
   "signals": [
    "isn’t it?",
    "aren’t they?",
    "is it?"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Positive sentence}, {t|negative tag}?",
   "examples": [
    {
     "en": "Some people are awful, {t|aren’t they}?",
     "ar": "بعض الناس سيّئون، أليس كذلك؟"
    }
   ],
   "tip": "نتوقّع الجواب نعم."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Negative sentence}, {t|positive tag}?",
   "examples": [
    {
     "en": "That isn’t ugly, {t|is it}?",
     "ar": "هذا ليس قبيحاً، أليس كذلك؟"
    }
   ],
   "tip": "نتوقّع الجواب لا."
  },
  {
   "k": "note",
   "label": "Punctuation",
   "labelAr": "علامات الترقيم",
   "body": "نضع فاصلة قبل الـ tag وعلامة استفهام بعده.",
   "examples": [
    {
     "en": "It’s great, {t|isn’t it}?",
     "ar": "إنّه رائع، أليس كذلك؟"
    }
   ]
  }
 ],
 "9-1#1": [
  {
   "k": "intro",
   "useEn": "The tag repeats the {t|helping verb} or the verb {t|be}.",
   "useAr": "يكرّر الـ tag {t|الفعل المساعد} أو الفعل {t|be}.",
   "signals": [
    "can’t you?",
    "won’t she?",
    "mustn’t I?"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Sentence with be} → {t|be} in the tag",
   "examples": [
    {
     "en": "They were here, {t|weren’t they}?",
     "ar": "كانوا هنا، أليس كذلك؟"
    }
   ],
   "tip": "was → wasn’t، were → weren’t."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Modal verb} → {t|same verb} in the tag",
   "examples": [
    {
     "en": "You can wait, {t|can’t you}?",
     "ar": "تستطيع الانتظار، أليس كذلك؟"
    },
    {
     "en": "She won’t be long, {t|will she}?",
     "ar": "لن تتأخّر، أليس كذلك؟"
    }
   ],
   "tip": "can / will / must تتكرّر."
  }
 ],
 "10-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|directions} to help people find places.",
   "useAr": "نستعمل {t|الاتّجاهات} لنساعد الناس على إيجاد الأماكن.",
   "signals": [
    "go along",
    "turn left",
    "turn right",
    "straight ahead"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|Can you tell me the way to} + {s|place}, please?",
   "examples": [
    {
     "en": "{t|Can you tell me the way to} the book shop, please?",
     "ar": "هل تدلّني على الطريق إلى المكتبة؟"
    }
   ],
   "tip": "سؤال مهذّب."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{v|Go along} … {v|Turn left / right} … It’s {t|on the right}.",
   "examples": [
    {
     "en": "{v|Go along} this road.",
     "ar": "سِرْ على طول الطريق."
    },
    {
     "en": "{v|Turn left} at the mosque.",
     "ar": "انعطف يساراً عند المسجد."
    }
   ],
   "tip": "نعطي الاتّجاهات بفعل الأمر."
  }
 ],
 "10-1#1": [
  {
   "k": "intro",
   "useEn": "We say where a place is with {t|next to}, {t|opposite} and {t|after}.",
   "useAr": "نقول أين المكان بـ {t|next to} و{t|opposite} و{t|after}.",
   "signals": [
    "next to",
    "opposite",
    "after",
    "on the corner"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|It’s} + {t|next to / opposite / after} + {s|place}",
   "examples": [
    {
     "en": "It’s {t|next to} the cinema.",
     "ar": "إنّه بجانب السينما."
    },
    {
     "en": "It’s {t|opposite} the hospital.",
     "ar": "إنّه مقابل المستشفى."
    }
   ],
   "tip": "نذكر معلماً قريباً."
  }
 ],
 "13-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|have to} or {t|must} for rules and important things.",
   "useAr": "نستعمل {t|have to} أو {t|must} للقواعد والأمور المهمّة.",
   "signals": [
    "must",
    "have to",
    "has to"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|I / You / We / They} + {t|have to} + {v|verb}",
   "examples": [
    {
     "en": "I {t|have to} {v|do} my homework.",
     "ar": "عليّ أن أحلّ واجبي."
    }
   ],
   "tip": "المفرد الغائب: has to."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|don’t / doesn’t have to} + {v|verb}",
   "examples": [
    {
     "en": "He {n|doesn’t have to} {v|go} home yet.",
     "ar": "ليس عليه الذهاب إلى البيت بعد."
    }
   ],
   "tip": "عكس have to: ليس ضرورياً."
  }
 ],
 "13-1#1": [
  {
   "k": "intro",
   "useEn": "We join ideas with {t|because}, {t|so} and {t|although}.",
   "useAr": "نربط الأفكار بـ {t|because} و{t|so} و{t|although}.",
   "signals": [
    "because",
    "so",
    "although"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Result} + {t|because} + {s|reason}",
   "examples": [
    {
     "en": "I didn’t visit you {t|because} I was ill.",
     "ar": "لم أزرك لأنّي كنت مريضاً."
    }
   ],
   "tip": "because قبل السبب."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Reason}, {t|so} + {s|result}",
   "examples": [
    {
     "en": "I want a laptop, {t|so} I save my money.",
     "ar": "أريد حاسوباً لذلك أوفّر مالي."
    }
   ],
   "tip": "so قبل النتيجة."
  },
  {
   "k": "note",
   "label": "although",
   "labelAr": "although",
   "body": "تربط although فكرتين متعاكستين.",
   "examples": [
    {
     "en": "{t|Although} it works, I can’t see the email.",
     "ar": "رغم أنّه يعمل لا أرى الرسالة."
    }
   ]
  }
 ],
 "14-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|may} and {t|might} for things that are possible.",
   "useAr": "نستعمل {t|may} و{t|might} لما هو ممكن.",
   "signals": [
    "maybe",
    "perhaps",
    "tomorrow"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|may / might} + {v|verb}",
   "examples": [
    {
     "en": "It {t|may} {v|rain}.",
     "ar": "قد تمطر."
    },
    {
     "en": "We {t|might} {v|have} a picnic.",
     "ar": "قد نذهب في نزهة."
    }
   ],
   "tip": "may وmight بالمعنى نفسه."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {t|may / might} + {n|not} + {v|verb}",
   "examples": [
    {
     "en": "Fatima {t|may} {n|not} {v|be} well.",
     "ar": "قد لا تكون فاطمة بخير."
    }
   ],
   "tip": "النفي بإضافة not بعدهما."
  }
 ],
 "14-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|before} and {t|after} to put things in time order.",
   "useAr": "نستعمل {t|before} و{t|after} لترتيب الأحداث زمنياً.",
   "signals": [
    "before",
    "after"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Event 1} + {t|before} + {s|event 2}",
   "examples": [
    {
     "en": "Father takes us to school {t|before} he starts work.",
     "ar": "يوصلنا أبي إلى المدرسة قبل أن يبدأ عمله."
    }
   ],
   "tip": "before = قبل."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Event 1} + {t|after} + {s|event 2}",
   "examples": [
    {
     "en": "He picks us up {t|after} he finishes.",
     "ar": "يأخذنا بعد أن ينتهي."
    }
   ],
   "tip": "after = بعد."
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
