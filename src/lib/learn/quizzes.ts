import type { L10n } from "./types";

export interface QuizQuestion {
  id: string;
  q: L10n;
  options: L10n[];
  /** index of the correct option */
  answer: number;
  explain: L10n;
}

export interface Quiz {
  id: string;
  title: L10n;
  intro: L10n;
  questions: QuizQuestion[];
}

const o = (ar: string, en: string): L10n => ({ ar, en });

export const QUIZZES: Quiz[] = [
  {
    id: "quiz-wudu",
    title: o("اختبار الوضوء", "Wudu Quiz"),
    intro: o("ست أسئلة على ما تعلمته في درس الوضوء.", "Six questions on what you learned in the wudu lesson."),
    questions: [
      {
        id: "w1",
        q: o("كم مرة يُسنّ غسل الوجه في الوضوء؟", "How many times is it Sunnah to wash the face in wudu?"),
        options: [o("مرة واحدة", "Once"), o("ثلاث مرات", "Three times"), o("خمس مرات", "Five times"), o("سبع مرات", "Seven times")],
        answer: 1,
        explain: o("الواجب مرة واحدة، والسنة ثلاث مرات كما في وضوء النبي ﷺ.", "Once is obligatory and three is the Sunnah, as in the Prophet's ﷺ wudu."),
      },
      {
        id: "w2",
        q: o("أي عضو يُمسح ولا يُغسل في الوضوء؟", "Which part is wiped, not washed, in wudu?"),
        options: [o("الوجه", "The face"), o("اليدان", "The hands"), o("الرأس", "The head"), o("القدمان", "The feet")],
        answer: 2,
        explain: o("الرأس يُمسح، أما الوجه واليدان والقدمان فتُغسل.", "The head is wiped, while the face, arms and feet are washed."),
      },
      {
        id: "w3",
        q: o("أيّ مما يلي ينقض الوضوء؟", "Which of these breaks wudu?"),
        options: [o("المشي", "Walking"), o("الكلام", "Speaking"), o("خروج الريح", "Passing wind"), o("أكل التفاح", "Eating an apple")],
        answer: 2,
        explain: o("خروج البول أو الغائط أو الريح من نواقض الوضوء.", "Urine, stool or wind leaving the body breaks wudu."),
      },
      {
        id: "w4",
        q: o("في أي سورة وردت آية الوضوء؟", "In which surah is the verse of wudu?"),
        options: [o("البقرة", "Al-Baqarah"), o("النساء", "An-Nisa"), o("المائدة", "Al-Ma'idah"), o("الأنعام", "Al-An'am")],
        answer: 2,
        explain: o("آية الوضوء هي الآية السادسة من سورة المائدة.", "The verse of wudu is verse 6 of Surat al-Ma'idah."),
      },
      {
        id: "w5",
        q: o("ماذا نقول بعد الانتهاء من الوضوء؟", "What do we say after finishing wudu?"),
        options: [o("الشهادتان", "The two testimonies of faith"), o("آية الكرسي", "Ayat al-Kursi"), o("سورة الإخلاص", "Surat al-Ikhlas"), o("لا شيء", "Nothing")],
        answer: 0,
        explain: o("يُسنّ أن يقول: أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمداً عبده ورسوله.", "It is Sunnah to say the two testimonies of faith."),
      },
      {
        id: "w6",
        q: o("بعد غسل الكفين، ما الخطوة التالية؟", "After washing the hands, what comes next?"),
        options: [o("غسل القدمين", "Washing the feet"), o("مسح الرأس", "Wiping the head"), o("المضمضة والاستنشاق", "Rinsing mouth and nose"), o("غسل الذراعين", "Washing the arms")],
        answer: 2,
        explain: o("الترتيب: الكفان ثم المضمضة والاستنشاق ثم الوجه.", "The order is: hands, then mouth and nose, then the face."),
      },
    ],
  },
  {
    id: "quiz-prayer",
    title: o("اختبار الصلاة", "Prayer Quiz"),
    intro: o("ثمانية أسئلة عن أساسيات الصلاة.", "Eight questions on the basics of prayer."),
    questions: [
      {
        id: "p1",
        q: o("كم عدد الصلوات المفروضة في اليوم والليلة؟", "How many obligatory prayers are there each day and night?"),
        options: [o("3", "3"), o("4", "4"), o("5", "5"), o("6", "6")],
        answer: 2,
        explain: o("خمس صلوات: الفجر والظهر والعصر والمغرب والعشاء.", "Five: Fajr, Dhuhr, Asr, Maghrib and Isha."),
      },
      {
        id: "p2",
        q: o("كم ركعة في صلاة المغرب؟", "How many rak'ahs are in Maghrib?"),
        options: [o("2", "2"), o("3", "3"), o("4", "4"), o("5", "5")],
        answer: 1,
        explain: o("المغرب ثلاث ركعات.", "Maghrib is three rak'ahs."),
      },
      {
        id: "p3",
        q: o("كم ركعة في صلاة الفجر؟", "How many rak'ahs are in Fajr?"),
        options: [o("2", "2"), o("3", "3"), o("4", "4"), o("1", "1")],
        answer: 0,
        explain: o("الفجر ركعتان.", "Fajr is two rak'ahs."),
      },
      {
        id: "p4",
        q: o("ماذا نقول في الركوع؟", "What do we say in ruku'?"),
        options: [o("سبحان ربي الأعلى", "Subhana Rabbiyal-A'la"), o("سبحان ربي العظيم", "Subhana Rabbiyal-'Azim"), o("ربي اغفر لي", "Rabbi ighfir li"), o("الله أكبر فقط", "Only Allahu Akbar")],
        answer: 1,
        explain: o("في الركوع: سبحان ربي العظيم، وفي السجود: سبحان ربي الأعلى.", "In ruku': Subhana Rabbiyal-'Azim; in sujood: Subhana Rabbiyal-A'la."),
      },
      {
        id: "p5",
        q: o("ماذا نقول في السجود؟", "What do we say in sujood?"),
        options: [o("سبحان ربي العظيم", "Subhana Rabbiyal-'Azim"), o("سبحان ربي الأعلى", "Subhana Rabbiyal-A'la"), o("سمع الله لمن حمده", "Sami'a Allahu liman hamidah"), o("السلام عليكم", "As-salamu 'alaykum")],
        answer: 1,
        explain: o("سبحان ربي الأعلى.", "Subhana Rabbiyal-A'la."),
      },
      {
        id: "p6",
        q: o("على كم عضواً يكون السجود؟", "On how many body parts is the prostration performed?"),
        options: [o("3", "3"), o("5", "5"), o("7", "7"), o("9", "9")],
        answer: 2,
        explain: o("على سبعة أعضاء: الجبهة مع الأنف، والكفين، والركبتين، وأطراف القدمين.", "On seven parts: forehead with nose, both palms, both knees and the tips of both feet."),
      },
      {
        id: "p7",
        q: o("بأي كلمة تبدأ الصلاة؟", "With which words does the prayer begin?"),
        options: [o("الله أكبر", "Allahu Akbar"), o("بسم الله", "Bismillah"), o("السلام عليكم", "As-salamu 'alaykum"), o("الحمد لله", "Alhamdulillah")],
        answer: 0,
        explain: o("تبدأ بتكبيرة الإحرام: الله أكبر.", "It begins with the opening takbir: Allahu Akbar."),
      },
      {
        id: "p8",
        q: o("بأي شيء تنتهي الصلاة؟", "How does the prayer end?"),
        options: [o("بالتكبير", "With takbir"), o("بالتسليم", "With the salam"), o("بالسجود", "With prostration"), o("بالركوع", "With ruku'")],
        answer: 1,
        explain: o("تنتهي بالتسليم عن اليمين ثم عن اليسار.", "It ends with the salam to the right and then to the left."),
      },
    ],
  },
  {
    id: "quiz-pillars",
    title: o("اختبار أركان الإسلام", "Pillars of Islam Quiz"),
    intro: o("خمسة أسئلة عن أركان الإسلام (حديث ابن عمر في الصحيحين).", "Five questions on the pillars of Islam (the hadith of Ibn 'Umar in the Two Sahihs)."),
    questions: [
      {
        id: "k1",
        q: o("كم عدد أركان الإسلام؟", "How many pillars of Islam are there?"),
        options: [o("3", "3"), o("4", "4"), o("5", "5"), o("6", "6")],
        answer: 2,
        explain: o("خمسة: الشهادتان، والصلاة، والزكاة، وصوم رمضان، وحج البيت.", "Five: the two testimonies, prayer, zakah, fasting Ramadan and Hajj."),
      },
      {
        id: "k2",
        q: o("ما هو أول أركان الإسلام؟", "What is the first pillar of Islam?"),
        options: [o("الصلاة", "Prayer"), o("الشهادتان", "The two testimonies"), o("الزكاة", "Zakah"), o("الحج", "Hajj")],
        answer: 1,
        explain: o("الشهادة بأن لا إله إلا الله وأن محمداً رسول الله.", "Testifying that there is no god but Allah and that Muhammad is His Messenger."),
      },
      {
        id: "k3",
        q: o("أي شهر يصومه المسلمون فريضةً؟", "Which month do Muslims fast as an obligation?"),
        options: [o("رجب", "Rajab"), o("شعبان", "Sha'ban"), o("رمضان", "Ramadan"), o("محرم", "Muharram")],
        answer: 2,
        explain: o("صيام رمضان ركن من أركان الإسلام.", "Fasting Ramadan is a pillar of Islam."),
      },
      {
        id: "k4",
        q: o("أي ركن يجب على المستطيع مرة في العمر؟", "Which pillar is obligatory once in a lifetime for those able?"),
        options: [o("الصلاة", "Prayer"), o("الزكاة", "Zakah"), o("الصيام", "Fasting"), o("الحج", "Hajj")],
        answer: 3,
        explain: o("الحج فريضة على المستطيع مرة في العمر.", "Hajj is obligatory once in a lifetime for those who are able."),
      },
      {
        id: "k5",
        q: o("الزكاة تُعطى لـ:", "Zakah is given to:"),
        options: [o("المستحقين لها", "Those entitled to it"), o("أي أحد", "Anyone"), o("الأغنياء فقط", "Only the rich"), o("لا تُعطى", "No one")],
        answer: 0,
        explain: o("تُصرف الزكاة للأصناف الثمانية المذكورة في سورة التوبة آية 60.", "Zakah goes to the eight categories mentioned in Surat at-Tawbah, verse 60."),
      },
    ],
  },
  {
    id: "quiz-aqeedah",
    title: o("اختبار أساسيات العقيدة", "Foundations of Belief Quiz"),
    intro: o("سبعة أسئلة عن أركان الإيمان الستة.", "Seven questions on the six pillars of faith."),
    questions: [
      {
        id: "a1",
        q: o("كم عدد أركان الإيمان؟", "How many pillars of faith are there?"),
        options: [o("4", "4"), o("5", "5"), o("6", "6"), o("7", "7")],
        answer: 2,
        explain: o("ستة: الإيمان بالله وملائكته وكتبه ورسله واليوم الآخر والقدر.", "Six: belief in Allah, His angels, books, messengers, the Last Day and divine decree."),
      },
      {
        id: "a2",
        q: o("أي مما يلي ليس من أركان الإيمان؟", "Which of these is not one of the pillars of faith?"),
        options: [o("الإيمان بالملائكة", "Belief in the angels"), o("الإيمان بالقدر", "Belief in divine decree"), o("الحج", "Hajj"), o("الإيمان باليوم الآخر", "Belief in the Last Day")],
        answer: 2,
        explain: o("الحج من أركان الإسلام الخمسة، لا من أركان الإيمان.", "Hajj is one of the five pillars of Islam, not of faith."),
      },
      {
        id: "a3",
        q: o("من الملك الموكّل بالوحي؟", "Which angel is entrusted with revelation?"),
        options: [o("جبريل", "Jibril"), o("مالك", "Malik"), o("رضوان", "Ridwan"), o("منكر", "Munkar")],
        answer: 0,
        explain: o("جبريل عليه السلام هو الذي نزل بالوحي على الأنبياء.", "Jibril (peace be upon him) brought revelation to the prophets."),
      },
      {
        id: "a4",
        q: o("مما خُلقت الملائكة؟", "What were the angels created from?"),
        options: [o("طين", "Clay"), o("نار", "Fire"), o("نور", "Light"), o("ماء", "Water")],
        answer: 2,
        explain: o("جاء في صحيح مسلم: «خُلقت الملائكة من نور».", "Sahih Muslim reports: “The angels were created from light.”"),
      },
      {
        id: "a5",
        q: o("على أي نبي أُنزل الإنجيل؟", "To which prophet was the Injil revealed?"),
        options: [o("موسى", "Musa"), o("عيسى", "Isa"), o("داود", "Dawud"), o("إبراهيم", "Ibrahim")],
        answer: 1,
        explain: o("الإنجيل أُنزل على عيسى عليه السلام، والتوراة على موسى، والزبور على داود.", "The Injil was sent to Isa, the Torah to Musa and the Zabur to Dawud."),
      },
      {
        id: "a6",
        q: o("من هو خاتم الأنبياء والمرسلين؟", "Who is the seal of the prophets and messengers?"),
        options: [o("عيسى عليه السلام", "Isa (peace be upon him)"), o("محمد ﷺ", "Muhammad ﷺ"), o("إبراهيم عليه السلام", "Ibrahim (peace be upon him)"), o("نوح عليه السلام", "Nuh (peace be upon him)")],
        answer: 1,
        explain: o("قال تعالى: ﴿وَلَكِنْ رَسُولَ اللَّهِ وَخَاتَمَ النَّبِيِّينَ﴾ [الأحزاب: 40].", "Allah says: “…but he is the Messenger of Allah and the seal of the prophets.” [33:40]"),
      },
      {
        id: "a7",
        q: o("ما ترتيب مراتب الإيمان بالقدر؟", "What is the order of the levels of belief in divine decree?"),
        options: [
          o("العلم ثم الكتابة ثم المشيئة ثم الخلق", "Knowledge, writing, will, creation"),
          o("الخلق ثم العلم ثم الكتابة ثم المشيئة", "Creation, knowledge, writing, will"),
          o("المشيئة ثم الخلق ثم العلم ثم الكتابة", "Will, creation, knowledge, writing"),
          o("الكتابة ثم العلم ثم الخلق ثم المشيئة", "Writing, knowledge, creation, will"),
        ],
        answer: 0,
        explain: o("العلم، ثم الكتابة، ثم المشيئة، ثم الخلق.", "Knowledge, then writing, then will, then creation."),
      },
    ],
  },
  {
    id: "quiz-tajweed",
    title: o("اختبار التجويد", "Tajweed Quiz"),
    intro: o("ثمانية أسئلة عن المخارج وأحكام النون الساكنة والمدود.", "Eight questions on articulation points, noon sakinah rules and madd."),
    questions: [
      {
        id: "t1",
        q: o("كم عدد حروف الإظهار الحلقي؟", "How many throat (izhar) letters are there?"),
        options: [o("4", "4"), o("6", "6"), o("15", "15"), o("5", "5")],
        answer: 1,
        explain: o("ستة: ء هـ ع ح غ خ.", "Six: ء هـ ع ح غ خ."),
      },
      {
        id: "t2",
        q: o("ما حكم النون الساكنة في ﴿مِنْ هَادٍ﴾؟", "What is the rule of the noon in «مِنْ هَادٍ»?"),
        options: [o("إظهار", "Izhar"), o("إدغام", "Idgham"), o("إقلاب", "Iqlab"), o("إخفاء", "Ikhfa")],
        answer: 0,
        explain: o("بعد النون حرف الهاء وهو من حروف الحلق، فتظهر النون.", "The letter ه is a throat letter, so the noon is pronounced clearly."),
      },
      {
        id: "t3",
        q: o("ما حكم النون الساكنة في ﴿مَنْ يَقُولُ﴾؟", "What is the rule of the noon in «مَنْ يَقُولُ»?"),
        options: [o("إظهار", "Izhar"), o("إدغام بغنة", "Idgham with ghunnah"), o("إدغام بغير غنة", "Idgham without ghunnah"), o("إخفاء", "Ikhfa")],
        answer: 1,
        explain: o("الياء من حروف «يرملون» وهي مع (ي ن م و) تُدغم بغنة.", "ي is among «يرملون» and, with (ي ن م و), is merged with ghunnah."),
      },
      {
        id: "t4",
        q: o("ما حكم النون الساكنة في ﴿مِنْ رَبِّهِمْ﴾؟", "What is the rule of the noon in «مِنْ رَبِّهِمْ»?"),
        options: [o("إدغام بغنة", "Idgham with ghunnah"), o("إدغام بغير غنة", "Idgham without ghunnah"), o("إقلاب", "Iqlab"), o("إظهار", "Izhar")],
        answer: 1,
        explain: o("الراء واللام تُدغم فيهما النون بغير غنة.", "The noon merges into ر and ل without ghunnah."),
      },
      {
        id: "t5",
        q: o("ما حكم النون الساكنة في ﴿مِنْ بَعْدِ﴾؟", "What is the rule of the noon in «مِنْ بَعْدِ»?"),
        options: [o("إخفاء", "Ikhfa"), o("إظهار", "Izhar"), o("إقلاب", "Iqlab"), o("إدغام", "Idgham")],
        answer: 2,
        explain: o("بعد النون حرف الباء، فتُقلب ميمًا مخفاة بغنة.", "The letter ب follows, so the noon changes to a hidden meem with ghunnah."),
      },
      {
        id: "t6",
        q: o("كم حركة يمدّ المد الطبيعي؟", "How many counts is the natural madd?"),
        options: [o("حركتان", "Two"), o("أربع حركات", "Four"), o("خمس حركات", "Five"), o("ست حركات", "Six")],
        answer: 0,
        explain: o("المد الطبيعي حركتان فقط.", "The natural madd is two counts only."),
      },
      {
        id: "t7",
        q: o("ما نوع المد في ﴿الضَّالِّينَ﴾؟", "What type of madd is in «الضَّالِّينَ»?"),
        options: [o("طبيعي", "Natural"), o("متصل", "Muttasil"), o("منفصل", "Munfasil"), o("لازم", "Lazim")],
        answer: 3,
        explain: o("بعد حرف المد سكون أصلي (اللام المشددة)، فهو مد لازم ست حركات.", "A permanent sukoon (the doubled ل) follows the madd letter: lazim, six counts."),
      },
      {
        id: "t8",
        q: o("كم عدد مواضع المخارج العامة للحروف؟", "How many general regions of articulation are there?"),
        options: [o("3", "3"), o("5", "5"), o("7", "7"), o("17", "17")],
        answer: 1,
        explain: o("الجوف والحلق واللسان والشفتان والخيشوم.", "The empty space, throat, tongue, lips and nasal cavity."),
      },
    ],
  },
];

export function getQuiz(id: string): Quiz | undefined {
  return QUIZZES.find((q) => q.id === id);
}
