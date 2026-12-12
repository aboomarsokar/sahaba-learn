/* بطاقات شرح القواعد: لكلّ قاعدة سلسلة بطاقات (تعريف ← تكوين ← نفي ← سؤال ← ملاحظة).
   المفتاح: <رقم الدرس>#<رقم القاعدة>.   وسوم التلوين: {s|فاعل} {v|فعل} {t|أداة تكوين} {n|أداة نفي} */
window.LEXORA_RULECARDS = {
 "1-1#0": [
  {
   "k": "intro",
   "useEn": "We use the {t|simple past} to talk about things that finished in the past.",
   "useAr": "نستعمل {t|الماضي البسيط} للكلام عن أشياء انتهت في الماضي.",
   "signals": [
    "last summer",
    "yesterday",
    "fell",
    "broke"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {v|verb (past)}",
   "examples": [
    {
     "en": "Amy {v|fell} down the stairs.",
     "ar": "سقطت إيمي على الدرج."
    },
    {
     "en": "She {v|called} a teacher.",
     "ar": "نادت معلّمة."
    }
   ],
   "tip": "الفعل المنتظم ينتهي بـ ed، والشاذّ يتغيّر: fall ← fell."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|didn’t} + verb",
   "examples": [
    {
     "en": "Amy {n|didn’t} {v|go} to school.",
     "ar": "لم تذهب إيمي إلى المدرسة."
    }
   ],
   "tip": "بعد didn’t نعود إلى الفعل الأصلي."
  },
  {
   "k": "note",
   "label": "Irregular verbs",
   "labelAr": "أفعال شاذّة",
   "body": "احفظ هذه الأفعال: go ← went، have ← had، come ← came، break ← broke، fall ← fell.",
   "examples": [
    {
     "en": "break → broke",
     "ar": "يكسر ← كسر"
    },
    {
     "en": "come → came",
     "ar": "يأتي ← جاء"
    }
   ]
  }
 ],
 "1-1#1": [
  {
   "k": "intro",
   "useEn": "We ask about the past with {t|did}: {t|Where / When / Who / What} + {t|did} + subject + verb.",
   "useAr": "نسأل عن الماضي بـ{t|did}: كلمة السؤال + {t|did} + الفاعل + الفعل.",
   "signals": [
    "Did you...?",
    "Where did...?",
    "When did...?"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|Where} {t|did} {s|you} {v|go}?",
   "examples": [
    {
     "en": "{t|Where} {t|did} you {v|go}?",
     "ar": "أين ذهبتَ؟"
    },
    {
     "en": "{t|Who} {t|did} you {v|go} with?",
     "ar": "مع من ذهبتَ؟"
    }
   ],
   "tip": "الجواب بالماضي: I went to the beach."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Did} + {s|subject} + {v|verb}?",
   "examples": [
    {
     "en": "{t|Did} you {v|have} fun?",
     "ar": "هل استمتعتَ؟"
    }
   ],
   "tip": "الجواب: Yes, I did. أو No, I didn’t."
  }
 ],
 "2-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|but} to join two different ideas.",
   "useAr": "نستعمل {t|but} لنربط فكرتين مختلفتين.",
   "signals": [
    "but",
    "however"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Idea 1}, {t|but} {s|idea 2}",
   "examples": [
    {
     "en": "I lent her my book, {t|but} she left it at home.",
     "ar": "أعرتها كتابي لكنّها تركته في البيت."
    },
    {
     "en": "I like sharing, {t|but} I want my things back.",
     "ar": "أحبّ المشاركة لكنّي أريد أشيائي."
    }
   ],
   "tip": "ضع فاصلة قبل but ثم أكمل الجملة."
  },
  {
   "k": "note",
   "label": "Capital letters",
   "labelAr": "الحروف الكبيرة",
   "body": "نبدأ كل جملة وكل اسم علم (Rania, Fatima) بحرف كبير.",
   "examples": [
    {
     "en": "Rania and Fatima are friends.",
     "ar": "رانيا وفاطمة صديقتان."
    }
   ]
  }
 ],
 "2-1#1": [
  {
   "k": "intro",
   "useEn": "We tell stories about friends with the {t|simple past}.",
   "useAr": "نحكي قصص الأصدقاء بـ{t|الماضي البسيط}.",
   "signals": [
    "lent",
    "gave",
    "said",
    "left"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {v|verb (past)}",
   "examples": [
    {
     "en": "Rania {v|lent} Fatima a book.",
     "ar": "أعارت رانيا فاطمة كتاباً."
    },
    {
     "en": "Omar {v|invited} Bilal.",
     "ar": "دعا عمر بلالاً."
    }
   ],
   "tip": "المنتظم + ed، والشاذّ يتغيّر شكله."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|didn’t} + verb",
   "examples": [
    {
     "en": "Fatima {n|didn’t} {v|give} back the book.",
     "ar": "لم تُرجع فاطمة الكتاب."
    }
   ],
   "tip": "بعد didn’t يعود الفعل إلى أصله."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Did} + {s|subject} + {v|verb}?",
   "examples": [
    {
     "en": "{t|Did} Omar {v|invite} Bilal?",
     "ar": "هل دعا عمر بلالاً؟"
    }
   ],
   "tip": "Yes, he did. / No, he didn’t."
  }
 ],
 "3-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|ordinal numbers} to say the date: {t|the} + number + {t|of} + month.",
   "useAr": "نستعمل {t|الأعداد الترتيبية} لنقول التاريخ: {t|the} + الرقم + {t|of} + الشهر.",
   "signals": [
    "13th",
    "21st",
    "30th",
    "of August"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|the} {v|thirteenth} {t|of} {s|August}",
   "examples": [
    {
     "en": "It was {t|the} {v|thirteenth} {t|of} August.",
     "ar": "كان الثالث عشر من آب."
    },
    {
     "en": "We left on {t|the} {v|twenty-first}.",
     "ar": "غادرنا في الحادي والعشرين."
    }
   ],
   "tip": "13th ← thirteenth، 21st ← twenty-first، 30th ← thirtieth."
  },
  {
   "k": "note",
   "label": "Two dates",
   "labelAr": "فترة بين تاريخين",
   "body": "نقول from the fifteenth to the eighteenth لنذكر البداية والنهاية.",
   "examples": [
    {
     "en": "from the 15th to the 18th",
     "ar": "من الخامس عشر إلى الثامن عشر"
    }
   ]
  }
 ],
 "3-1#1": [
  {
   "k": "intro",
   "useEn": "We use the {t|past continuous} for an action in progress, and {t|when} for the short action that interrupted it.",
   "useAr": "نستعمل {t|الماضي المستمر} لحدث كان جارياً، و{t|when} للحدث القصير الذي قاطعه.",
   "signals": [
    "was",
    "were",
    "when"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|was/were} + {v|verb-ing} + {t|when} + past simple",
   "examples": [
    {
     "en": "Amy {t|was} {v|playing} {t|when} the boat turned over.",
     "ar": "كانت إيمي تلعب عندما انقلب القارب."
    },
    {
     "en": "They {t|were} {v|riding} {t|when} they lost their way.",
     "ar": "كانوا يركبون عندما ضلّوا الطريق."
    }
   ],
   "tip": "was مع I / he / she / it، وwere مع we / you / they."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|wasn’t / weren’t} + {v|verb-ing}",
   "examples": [
    {
     "en": "Omar {n|wasn’t} {v|looking} at the road.",
     "ar": "لم يكن عمر ينظر إلى الطريق."
    }
   ],
   "tip": "النفي: wasn’t أو weren’t."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|What} + {t|were} + {s|subject} + {v|doing}?",
   "examples": [
    {
     "en": "{t|What} {t|were} they {v|doing}?",
     "ar": "ماذا كانوا يفعلون؟"
    }
   ],
   "tip": "الجواب: They were hiking."
  }
 ],
 "4-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|while} to join two actions happening at the same time in the past.",
   "useAr": "نستعمل {t|while} لنربط حدثين يجريان في الوقت نفسه بالماضي.",
   "signals": [
    "while",
    "at the same time"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + verb + {t|while} + {s|subject} + {t|was/were} + {v|verb-ing}",
   "examples": [
    {
     "en": "The cat chased the mouse {t|while} the dog {t|was} {v|chasing} it.",
     "ar": "طاردت القطّة الفأر بينما كان الكلب يطاردها."
    },
    {
     "en": "The tiger attacked {t|while} the ox {t|was} {v|eating}.",
     "ar": "هاجم النمر بينما كان الثور يأكل."
    }
   ],
   "tip": "الحدث بعد while يكون غالباً بالماضي المستمر."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|wasn’t / weren’t} + {v|verb-ing}",
   "examples": [
    {
     "en": "The mouse {n|wasn’t} {v|sleeping}.",
     "ar": "لم يكن الفأر نائماً."
    }
   ],
   "tip": "النفي: wasn’t وweren’t."
  }
 ],
 "4-1#1": [
  {
   "k": "intro",
   "useEn": "We ask {t|What were you doing?} to ask about an action in progress in the past.",
   "useAr": "نسأل {t|What were you doing?} لنعرف الفعل الذي كان جارياً في الماضي.",
   "signals": [
    "What were you...?",
    "Where were you...?"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|What} {t|were} {s|you} {v|doing}?",
   "examples": [
    {
     "en": "{t|What} {t|were} you {v|watching}?",
     "ar": "ماذا كنتَ تشاهد؟"
    },
    {
     "en": "{t|Where} {t|were} you {v|going}?",
     "ar": "إلى أين كنتَ ذاهباً؟"
    }
   ],
   "tip": "نجيب: I was watching a film."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Were} + {s|you} + {v|verb-ing}?",
   "examples": [
    {
     "en": "{t|Were} you {v|playing} a game?",
     "ar": "هل كنتَ تلعب لعبة؟"
    }
   ],
   "tip": "Yes, I was. / No, I wasn’t."
  }
 ],
 "5-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|should} and {t|shouldn’t} to give advice.",
   "useAr": "نستعمل {t|should} و{t|shouldn’t} لإعطاء النصيحة.",
   "signals": [
    "should",
    "shouldn’t",
    "good advice"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|should} + {v|verb}",
   "examples": [
    {
     "en": "You {t|should} {v|eat} lots of fruit.",
     "ar": "ينبغي أن تأكل الكثير من الفواكه."
    },
    {
     "en": "We {t|should} {v|take} water.",
     "ar": "ينبغي أن نأخذ ماءً."
    }
   ],
   "tip": "بعد should يأتي الفعل الأصلي."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|shouldn’t} + {v|verb}",
   "examples": [
    {
     "en": "You {n|shouldn’t} {v|drink} fizzy drinks.",
     "ar": "لا ينبغي أن تشرب المشروبات الغازية."
    }
   ],
   "tip": "shouldn’t = should not."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Should} + {s|subject} + {v|verb}?",
   "examples": [
    {
     "en": "{t|Should} I {v|eat} ice-cream?",
     "ar": "هل ينبغي أن آكل البوظة؟"
    }
   ],
   "tip": "Yes, you should. / No, you shouldn’t."
  }
 ],
 "5-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|because} to give a reason for our advice.",
   "useAr": "نستعمل {t|because} لنذكر سبب نصيحتنا.",
   "signals": [
    "because",
    "Why...?"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Advice} + {t|because} + {s|reason}",
   "examples": [
    {
     "en": "You should eat rice {t|because} it makes you strong.",
     "ar": "ينبغي أن تأكل الأرز لأنّه يقوّيك."
    },
    {
     "en": "We shouldn’t eat lots of fried food {t|because} it is not healthy.",
     "ar": "لا ينبغي أن نأكل الكثير من المقلي لأنّه غير صحّي."
    }
   ],
   "tip": "نسأل Why? ونجيب Because ..."
  },
  {
   "k": "note",
   "label": "Quantity",
   "labelAr": "الكمّية",
   "body": "a little = قليل من (غير معدود)، lots of = كثير من.",
   "examples": [
    {
     "en": "a little ice-cream",
     "ar": "قليل من البوظة"
    },
    {
     "en": "lots of water",
     "ar": "الكثير من الماء"
    }
   ]
  }
 ],
 "6-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|May I} + verb to ask for permission politely.",
   "useAr": "نستعمل {t|May I} + الفعل لنطلب الإذن بأدب.",
   "signals": [
    "May I...?",
    "Go ahead",
    "of course"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|May} {s|I} + {v|verb} + ...?",
   "examples": [
    {
     "en": "{t|May} I {v|try} one?",
     "ar": "هل يمكنني أن أجرّب واحدة؟"
    },
    {
     "en": "{t|May} I {v|come} in, please?",
     "ar": "هل يمكنني الدخول من فضلك؟"
    }
   ],
   "tip": "أجوبة: Yes, of course. / Yes, you may. / Go ahead."
  },
  {
   "k": "note",
   "label": "Polite words",
   "labelAr": "كلمات مهذّبة",
   "body": "نضيف please في النهاية لنكون أكثر أدباً.",
   "examples": [
    {
     "en": "May I sit here, please?",
     "ar": "هل يمكنني الجلوس هنا من فضلك؟"
    }
   ]
  }
 ],
 "6-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|Would you like to ...?} for an invitation and {t|May I help you?} to offer help.",
   "useAr": "نستعمل {t|Would you like to ...?} للدعوة و{t|May I help you?} لعرض المساعدة.",
   "signals": [
    "Would you like to...?",
    "I’d love to",
    "May I help?"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|Would you like to} + {v|verb}?",
   "examples": [
    {
     "en": "{t|Would you like to} {v|help} me?",
     "ar": "هل تودّ أن تساعدني؟"
    },
    {
     "en": "{t|Would you like to} {v|play} football?",
     "ar": "هل تودّ أن تلعب كرة القدم؟"
    }
   ],
   "tip": "نقبل: Yes, I’d love to. ونرفض بلطف: No, thank you."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|May} {s|I} {v|help} you?",
   "examples": [
    {
     "en": "{t|May} I {v|help} you?",
     "ar": "هل أستطيع مساعدتك؟"
    }
   ],
   "tip": "نجيب: Yes, sure. / Yes, please."
  }
 ],
 "7-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|must} for rules we have to follow, and {t|mustn’t} for things that are not allowed.",
   "useAr": "نستعمل {t|must} للقواعد الواجبة، و{t|mustn’t} للممنوعات.",
   "signals": [
    "must",
    "mustn’t",
    "sign",
    "rule"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|must} + {v|verb}",
   "examples": [
    {
     "en": "You {t|must} {v|wash} your hands.",
     "ar": "يجب أن تغسل يديك."
    },
    {
     "en": "You {t|must} {v|be} careful.",
     "ar": "يجب أن تكون حذراً."
    }
   ],
   "tip": "لا نضيف s لـ must ولا نستعمل to بعده."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|mustn’t} + {v|verb}",
   "examples": [
    {
     "en": "You {n|mustn’t} {v|walk} on the grass.",
     "ar": "ممنوع أن تمشي على العشب."
    },
    {
     "en": "You {n|mustn’t} {v|make} a fire.",
     "ar": "ممنوع إشعال النار."
    }
   ],
   "tip": "mustn’t = must not، والفاصلة العليا مكان o المحذوفة."
  },
  {
   "k": "note",
   "label": "Signs",
   "labelAr": "اللافتات",
   "body": "اللافتات تستعمل must وmustn’t: «You mustn’t ride your bike here.»",
   "examples": [
    {
     "en": "You mustn’t pick the flowers.",
     "ar": "ممنوع قطف الزهور."
    }
   ]
  }
 ],
 "7-1#1": [
  {
   "k": "intro",
   "useEn": "We say {t|Could you ...?} to ask someone politely to do something.",
   "useAr": "نقول {t|Could you ...?} لنطلب من أحد بأدب أن يفعل شيئاً.",
   "signals": [
    "Could you...?",
    "Could I...?",
    "please"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|Could} {s|you} + {v|verb} + ..., please?",
   "examples": [
    {
     "en": "{t|Could} you {v|help} me, please?",
     "ar": "هل يمكنك مساعدتي من فضلك؟"
    },
    {
     "en": "{t|Could} you {v|boil} some water, please?",
     "ar": "هل يمكنك أن تغلي بعض الماء من فضلك؟"
    }
   ],
   "tip": "نجيب: Yes, of course. / Sure."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Could} {s|I} {v|help}, please?",
   "examples": [
    {
     "en": "{t|Could} I {v|help}, please?",
     "ar": "هل يمكنني المساعدة من فضلك؟"
    }
   ],
   "tip": "عرض مساعدة مهذّب."
  }
 ],
 "8-1#0": [
  {
   "k": "intro",
   "useEn": "We use the {t|present simple} for facts that are always true, like the water cycle.",
   "useAr": "نستعمل {t|المضارع البسيط} للحقائق الثابتة مثل دورة الماء.",
   "signals": [
    "always",
    "every time",
    "facts"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|It/He/She} + {v|verb + s}",
   "examples": [
    {
     "en": "The sun {v|makes} the water hot.",
     "ar": "الشمس تجعل الماء ساخناً."
    },
    {
     "en": "Hot air {v|rises}.",
     "ar": "الهواء الساخن يرتفع."
    }
   ],
   "tip": "في المفرد الغائب نضيف s."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|It} + {n|doesn’t} + verb",
   "examples": [
    {
     "en": "Vapour {n|doesn’t} {v|fall}.",
     "ar": "البخار لا يسقط."
    }
   ],
   "tip": "doesn’t مع المفرد الغائب."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Does} + {s|it} + {v|verb}?",
   "examples": [
    {
     "en": "{t|Does} hot air {v|rise}?",
     "ar": "هل يرتفع الهواء الساخن؟"
    }
   ],
   "tip": "Yes, it does. / No, it doesn’t."
  }
 ],
 "8-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|First}, {t|Then}, {t|Next} and {t|In the end} to put steps in order.",
   "useAr": "نستعمل {t|First} و{t|Then} و{t|Next} و{t|In the end} لترتيب الخطوات.",
   "signals": [
    "First",
    "Then",
    "Next",
    "In the end"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|First}, {s|step 1}. {t|Then}, {s|step 2}.",
   "examples": [
    {
     "en": "{t|First} the sun makes the water hot.",
     "ar": "أوّلاً تسخّن الشمس الماء."
    },
    {
     "en": "{t|Then} the vapour rises.",
     "ar": "ثمّ يرتفع البخار."
    }
   ],
   "tip": "كلّ جملة تبدأ بحرف كبير."
  },
  {
   "k": "note",
   "label": "The water cycle",
   "labelAr": "دورة الماء",
   "body": "الشمس ← بخار ← غيوم ← مطر ← تبدأ الدورة من جديد.",
   "examples": [
    {
     "en": "sun → vapour → clouds → rain",
     "ar": "شمس ← بخار ← غيوم ← مطر"
    }
   ]
  }
 ],
 "9-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|Have you ever ...?} to ask about experiences in our life.",
   "useAr": "نستعمل {t|Have you ever ...?} لنسأل عن تجارب في حياتنا.",
   "signals": [
    "ever",
    "Have you...?",
    "Yes, I have",
    "No, I haven’t"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|I / You / We / They} + {t|have} + {v|past participle}",
   "examples": [
    {
     "en": "I {t|have} {v|been} to the Dead Sea.",
     "ar": "لقد ذهبتُ إلى البحر الميّت."
    },
    {
     "en": "She {t|has} {v|seen} a jerboa.",
     "ar": "لقد رأت يربوعاً."
    }
   ],
   "tip": "مع he / she / it نستعمل has."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|haven’t / hasn’t} + {v|past participle}",
   "examples": [
    {
     "en": "I {n|haven’t} {v|floated} in the sea.",
     "ar": "لم أطفُ في البحر من قبل."
    }
   ],
   "tip": "haven’t = have not وhasn’t = has not."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Have/Has} + {s|subject} + {t|ever} + {v|past participle}?",
   "examples": [
    {
     "en": "{t|Have} you {t|ever} {v|seen} a gazelle?",
     "ar": "هل رأيتَ غزالاً من قبل؟"
    }
   ],
   "tip": "Yes, I have. / No, I haven’t."
  }
 ],
 "9-1#1": [
  {
   "k": "intro",
   "useEn": "The {t|past participle} is the verb form we use after {t|have / has}.",
   "useAr": "الـ{t|past participle} هو شكل الفعل الذي نستعمله بعد {t|have / has}.",
   "signals": [
    "been",
    "seen",
    "eaten",
    "drunk"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|have/has} + {v|past participle}",
   "examples": [
    {
     "en": "He {t|has} {v|eaten} five ice-creams.",
     "ar": "لقد أكل خمس بوظات."
    },
    {
     "en": "We {t|have} {v|drunk} spring water.",
     "ar": "لقد شربنا ماء نبع."
    }
   ],
   "tip": "المنتظم + ed، والشاذّ نحفظه."
  },
  {
   "k": "note",
   "label": "Irregular verbs",
   "labelAr": "أفعال شاذّة",
   "body": "be ← been، see ← seen، eat ← eaten، drink ← drunk، fly ← flown، fall ← fallen، ride ← ridden.",
   "examples": [
    {
     "en": "see → seen",
     "ar": "يرى ← رأى"
    },
    {
     "en": "drink → drunk",
     "ar": "يشرب ← شرب"
    }
   ]
  }
 ],
 "10-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|never} with the present perfect for things we have not done in our life.",
   "useAr": "نستعمل {t|never} مع المضارع التامّ لأشياء لم نفعلها في حياتنا.",
   "signals": [
    "never",
    "I’ve never",
    "He’s never"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|have/has} + {n|never} + {v|past participle}",
   "examples": [
    {
     "en": "I’ve {n|never} {v|used} flippers.",
     "ar": "لم أستعمل الزعانف أبداً."
    },
    {
     "en": "Omar has {n|never} {v|ridden} a camel.",
     "ar": "لم يركب عمر جملاً أبداً."
    }
   ],
   "tip": "never تأتي بين have/has والفعل."
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|Have/Has} + {s|subject} + {t|ever} + {v|past participle}?",
   "examples": [
    {
     "en": "{t|Has} Ben {t|ever} {v|sailed} in a boat?",
     "ar": "هل أبحر بن يوماً في قارب؟"
    }
   ],
   "tip": "الجواب: Yes, he has. / No, he hasn’t."
  },
  {
   "k": "note",
   "label": "Contractions",
   "labelAr": "الاختصارات",
   "body": "I have = I’ve، he has = he’s، they have = they’ve.",
   "examples": [
    {
     "en": "I’ve never swum with dolphins.",
     "ar": "لم أسبح مع الدلافين قطّ."
    }
   ]
  }
 ],
 "10-1#1": [
  {
   "k": "intro",
   "useEn": "We answer {t|ever} questions with short answers: {t|Yes, I have.} or {t|No, I haven’t.}",
   "useAr": "نجيب عن أسئلة {t|ever} بإجابات قصيرة: {t|Yes, I have.} أو {t|No, I haven’t.}",
   "signals": [
    "Yes, I have",
    "No, I haven’t",
    "Yes, he has"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|Yes}, {s|subject} + {t|have/has}.",
   "examples": [
    {
     "en": "{t|Yes}, he {t|has}.",
     "ar": "نعم."
    },
    {
     "en": "{t|Yes}, they {t|have}.",
     "ar": "نعم."
    }
   ],
   "tip": "لا نكرّر الفعل الرئيسي في الجواب القصير."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{t|No}, {s|subject} + {n|haven’t / hasn’t}.",
   "examples": [
    {
     "en": "{t|No}, I {n|haven’t}.",
     "ar": "لا."
    },
    {
     "en": "{t|No}, she {n|hasn’t}.",
     "ar": "لا."
    }
   ],
   "tip": "ويمكن أن نضيف: I’ve never…"
  }
 ],
 "11-1#0": [
  {
   "k": "intro",
   "useEn": "We use {t|for} with a length of time and {t|since} with a starting point.",
   "useAr": "نستعمل {t|for} مع مدّة زمنية و{t|since} مع نقطة بداية.",
   "signals": [
    "for",
    "since",
    "all day"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|have/has} + {v|past participle} + {t|for / since} + time",
   "examples": [
    {
     "en": "Ben {t|has} {v|been} tired {t|for} a week.",
     "ar": "بن متعب منذ أسبوع."
    },
    {
     "en": "They {t|have} {v|been} sick {t|since} yesterday.",
     "ar": "هم مرضى منذ أمس."
    }
   ],
   "tip": "for a week / since Monday."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|haven’t / hasn’t} + {v|past participle} + {t|since}",
   "examples": [
    {
     "en": "Omar {n|hasn’t} {v|slept} well {t|since} last night.",
     "ar": "لم ينم عمر جيّداً منذ ليلة أمس."
    }
   ],
   "tip": "hasn’t مع المفرد الغائب."
  },
  {
   "k": "note",
   "label": "Until",
   "labelAr": "حتّى until",
   "body": "نستعمل until لنقول إلى متى: Stay in bed until you feel better.",
   "examples": [
    {
     "en": "Stay in bed until you feel better.",
     "ar": "ابقَ في السرير حتّى تتحسّن."
    }
   ]
  }
 ],
 "11-1#1": [
  {
   "k": "intro",
   "useEn": "We ask {t|How long} to find out the length of an illness or action up to now.",
   "useAr": "نسأل {t|How long} لنعرف مدّة المرض أو الفعل حتّى الآن.",
   "signals": [
    "How long...?",
    "for",
    "since"
   ]
  },
  {
   "k": "q",
   "label": "Question",
   "labelAr": "السؤال",
   "formula": "{t|How long} {t|have/has} + {s|subject} + {v|been}...?",
   "examples": [
    {
     "en": "{t|How long} {t|have} you {v|been} sick?",
     "ar": "منذ متى وأنتَ مريض؟"
    },
    {
     "en": "{t|How long} {t|has} Ben {v|been} tired?",
     "ar": "منذ متى بن متعب؟"
    }
   ],
   "tip": "نجيب: For + مدّة، أو Since + بداية."
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|have/has} + {v|been} + {t|for/since}",
   "examples": [
    {
     "en": "I {t|have} {v|been} sick {t|for} two days.",
     "ar": "أنا مريض منذ يومين."
    }
   ],
   "tip": "been هو التصريف الثالث لـ be."
  }
 ],
 "12-1#0": [
  {
   "k": "intro",
   "useEn": "We say {t|I think} for our opinion, {t|I agree} when we have the same opinion, and {t|I don’t agree} when we do not.",
   "useAr": "نقول {t|I think} لرأينا، و{t|I agree} حين نوافق، و{t|I don’t agree} حين نخالف.",
   "signals": [
    "I think",
    "I agree",
    "I don’t agree"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|I think} + {s|opinion}",
   "examples": [
    {
     "en": "{t|I think} it is beautiful.",
     "ar": "أظنّه جميلاً."
    },
    {
     "en": "{t|I agree} with you.",
     "ar": "أوافقك."
    }
   ],
   "tip": "agree تأتي مع with."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{t|I} {n|don’t agree} {t|with} + {s|person}",
   "examples": [
    {
     "en": "I {n|don’t agree} with you, Alia!",
     "ar": "لا أوافقك يا عاليا!"
    }
   ],
   "tip": "نضيف الدليل: I think it is more exciting."
  }
 ],
 "12-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|more ... than} to compare two things and {t|the most} for the highest.",
   "useAr": "نستعمل {t|more ... than} للمقارنة بين شيئين و{t|the most} للأعلى.",
   "signals": [
    "more",
    "than",
    "the most"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + is + {t|more} + {v|adjective} + {t|than} ...",
   "examples": [
    {
     "en": "Space is {t|more} {v|exciting} {t|than} the oceans.",
     "ar": "الفضاء أكثر إثارة من المحيطات."
    }
   ],
   "tip": "للصفات القصيرة: adj + er (bigger than)."
  },
  {
   "k": "note",
   "label": "The most",
   "labelAr": "الأكثر",
   "body": "للأعلى درجة: the most exciting، the oldest، the bravest.",
   "examples": [
    {
     "en": "the most exciting",
     "ar": "الأكثر إثارة"
    }
   ]
  }
 ],
 "13-1#0": [
  {
   "k": "intro",
   "useEn": "After {t|like, love, hate and enjoy} we often use a verb ending in {t|-ing}.",
   "useAr": "بعد {t|like وlove وhate وenjoy} نستعمل غالباً فعلاً بصيغة {t|ing}.",
   "signals": [
    "hate",
    "enjoy",
    "love",
    "like"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|enjoy/hate/love} + {v|verb-ing}",
   "examples": [
    {
     "en": "Reem {t|enjoys} {v|writing} stories.",
     "ar": "تستمتع ريم بكتابة القصص."
    },
    {
     "en": "I {t|hate} {v|shouting}.",
     "ar": "أكره الصراخ."
    }
   ],
   "tip": "نضيف ing إلى الفعل."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{s|Subject} + {n|don’t/doesn’t} + {t|like} + {v|verb-ing}",
   "examples": [
    {
     "en": "I {n|don’t} like {v|shouting}.",
     "ar": "لا أحبّ الصراخ."
    }
   ],
   "tip": "النفي بـ don’t / doesn’t."
  }
 ],
 "13-1#1": [
  {
   "k": "intro",
   "useEn": "After {t|hope, promise, want and agree} we use {t|to} + the base verb.",
   "useAr": "بعد {t|hope وpromise وwant وagree} نستعمل {t|to} + الفعل الأصلي.",
   "signals": [
    "hope to",
    "promise to",
    "want to",
    "agree to"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {t|hope/promise/want} + {t|to} + {v|verb}",
   "examples": [
    {
     "en": "Reem {t|hopes} {t|to} {v|be} a spacewoman.",
     "ar": "تأمل ريم أن تصبح رائدة فضاء."
    },
    {
     "en": "I {t|promise} {t|to} {v|give} it back.",
     "ar": "أعد بإرجاعه."
    }
   ],
   "tip": "لا تضف s إلى الفعل بعد to."
  },
  {
   "k": "note",
   "label": "Reasons",
   "labelAr": "الأسباب",
   "body": "نستعمل because لنقول لماذا نحبّ أصدقاءنا: I love him because he is honest.",
   "examples": [
    {
     "en": "I love Amy because she is generous.",
     "ar": "أحبّ إيمي لأنّها كريمة."
    }
   ]
  }
 ],
 "14-1#0": [
  {
   "k": "intro",
   "useEn": "An {t|adverb of manner} tells us {t|how} we do something. We often add {t|-ly} to an adjective.",
   "useAr": "يخبرنا {t|ظرف الكيفيّة} {t|كيف} نفعل شيئاً. غالباً نضيف {t|ly} إلى الصفة.",
   "signals": [
    "quietly",
    "clearly",
    "quickly",
    "rudely"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{s|Subject} + {v|verb} + {t|adjective + ly}",
   "examples": [
    {
     "en": "Please talk {t|quietly}.",
     "ar": "من فضلك تحدّث بهدوء."
    },
    {
     "en": "He pushed in {t|rudely}.",
     "ar": "تجاوز الطابور بوقاحة."
    }
   ],
   "tip": "الظرف يأتي بعد الفعل غالباً."
  },
  {
   "k": "note",
   "label": "Spelling",
   "labelAr": "الإملاء",
   "body": "careful ← carefully (نضيف ly فقط)، quick ← quickly، clear ← clearly.",
   "examples": [
    {
     "en": "quick → quickly",
     "ar": "سريع ← بسرعة"
    },
    {
     "en": "careful → carefully",
     "ar": "حذر ← بحذر"
    }
   ]
  }
 ],
 "14-1#1": [
  {
   "k": "intro",
   "useEn": "We use {t|Please} and {t|Excuse me} to be polite.",
   "useAr": "نستعمل {t|Please} و{t|Excuse me} لنكون مهذّبين.",
   "signals": [
    "Please",
    "Excuse me",
    "I’m sorry"
   ]
  },
  {
   "k": "pos",
   "label": "Positive",
   "labelAr": "المثبت",
   "formula": "{t|Please} + {v|verb}",
   "examples": [
    {
     "en": "{t|Please} {v|speak} clearly.",
     "ar": "من فضلك تكلّم بوضوح."
    },
    {
     "en": "{t|Please} {v|write} carefully.",
     "ar": "من فضلك اكتب بعناية."
    }
   ],
   "tip": "الجملة أكثر أدباً مع please."
  },
  {
   "k": "neg",
   "label": "Negative",
   "labelAr": "النفي",
   "formula": "{t|Please} + {n|don’t} + {v|verb}",
   "examples": [
    {
     "en": "{t|Please} {n|don’t} {v|push} in!",
     "ar": "من فضلك لا تتجاوز الطابور!"
    }
   ],
   "tip": "للنهي بأدب نقول Please don’t."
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
