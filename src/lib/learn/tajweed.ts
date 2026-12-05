import type { L10n } from "./types";

export type TajweedScene = "intro" | "makharij" | "throat" | "noon" | "madd1" | "madd2";
export type NoonRule = "izhar" | "idgham" | "iqlab" | "ikhfa";

export interface TajweedStep {
  id: string;
  scene: TajweedScene;
  title: L10n;
  body: L10n;
  say?: L10n;
  note?: L10n;
  /** noon scenes: which rule is animated, the letter after the noon, and the example word */
  rule?: NoonRule;
  next?: string;
  word?: string;
  /** letters that trigger the rule, shown as chips under the animation */
  letters?: string[];
}

// Following the riwayah of Hafs 'an 'Asim. The rules are the standard, agreed-upon ones taught
// in introductory tajweed books (e.g. Tuhfat al-Atfal, al-Jazariyyah). Counts of harakat for the
// different madd types follow Hafs through ash-Shatibiyyah.
export const TAJWEED_SOURCE: L10n = {
  ar: "المصادر: متن تحفة الأطفال ومتن الجزرية، برواية حفص عن عاصم. الأمثلة من القرآن الكريم. التجويد يُتعلَّم بالمشافهة، فاستعن بمعلّم متقن لتصحيح نطقك.",
  en: "Sources: Tuhfat al-Atfal and al-Jazariyyah, in the riwayah of Hafs from 'Asim, with examples from the Qur'an. Tajweed is learned by listening and repeating, so use a qualified teacher to correct your recitation.",
};

export const TAJWEED_STEPS: TajweedStep[] = [
  {
    id: "intro",
    scene: "intro",
    title: { ar: "ما هو التجويد؟", en: "What is Tajweed?" },
    body: {
      ar: "التجويد هو إعطاء كل حرف حقه ومستحقه عند تلاوة القرآن: مخرجه الصحيح، وصفته، وأحكامه. وهو يحفظ اللسان من اللحن في كتاب الله.",
      en: "Tajweed is giving every letter its due when reciting the Qur'an: its correct point of articulation, its attributes and its rules. It protects the tongue from errors in Allah's Book.",
    },
    say: {
      ar: "﴿وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا﴾ [المزمل: 4]",
      en: "“And recite the Qur'an with measured recitation.” [Al-Muzzammil: 4]",
    },
  },
  {
    id: "makharij",
    scene: "makharij",
    title: { ar: "مخارج الحروف: خمسة مواضع", en: "Articulation points: five regions" },
    body: {
      ar: "تخرج الحروف من خمسة مواضع عامة: الجوف (حروف المد: ا و ي)، والحلق، واللسان، والشفتين، والخيشوم (للغنة). وتتفرع منها سبعة عشر مخرجًا على الراجح.",
      en: "Letters come from five general regions: the empty space of the mouth and throat (the madd letters ا و ي), the throat, the tongue, the lips, and the nasal cavity (for ghunnah). These branch into seventeen specific points, according to the preferred view.",
    },
  },
  {
    id: "throat",
    scene: "throat",
    title: { ar: "حروف الحلق الستة", en: "The six throat letters" },
    body: {
      ar: "الحلق فيه ثلاثة مخارج: أقصاه (ء هـ)، ووسطه (ع ح)، وأدناه (غ خ). وهذه الحروف الستة هي حروف الإظهار التي ستأتي معنا.",
      en: "The throat has three points: the deepest (ء هـ), the middle (ع ح) and the nearest to the mouth (غ خ). These six letters are the izhar letters coming up next.",
    },
    letters: ["ء", "هـ", "ع", "ح", "غ", "خ"],
  },
  {
    id: "noon-intro",
    scene: "noon",
    title: { ar: "النون الساكنة والتنوين", en: "Noon sakinah and tanween" },
    body: {
      ar: "النون الساكنة (نْ) والتنوين (ـً ـٍ ـٌ) لهما أربعة أحكام بحسب الحرف الذي يأتي بعدهما: الإظهار، والإدغام، والإقلاب، والإخفاء. هيا نتعرف عليها واحدًا واحدًا.",
      en: "Noon sakinah (نْ) and tanween have four rules depending on the letter that follows: izhar, idgham, iqlab and ikhfa. Let's meet them one by one.",
    },
  },
  {
    id: "izhar",
    scene: "noon",
    title: { ar: "الإظهار", en: "Izhar (clear pronunciation)" },
    body: {
      ar: "إذا جاء بعد النون الساكنة أو التنوين حرف من حروف الحلق الستة، نُظهر النون واضحة من غير غنة زائدة.",
      en: "If a throat letter follows noon sakinah or tanween, pronounce the noon clearly, without added ghunnah.",
    },
    say: {
      ar: "﴿وَمَنْ يُضْلِلِ اللَّهُ فَمَا لَهُ مِنْ هَادٍ﴾ [الرعد: 33]",
      en: "“And whoever Allah leaves astray - for him there is no guide.” [Ar-Ra'd: 33]",
    },
    rule: "izhar",
    next: "هـ",
    word: "مِنْ هَادٍ",
    letters: ["ء", "هـ", "ع", "ح", "غ", "خ"],
  },
  {
    id: "idgham",
    scene: "noon",
    title: { ar: "الإدغام", en: "Idgham (merging)" },
    body: {
      ar: "إذا جاء بعد النون الساكنة أو التنوين حرف من حروف «يرملون» في كلمتين، أُدغمت النون في الحرف الذي بعدها. تكون الغنة مع (ي ن م و) وتُحذف مع (ل ر). وإن اجتمعا في كلمة واحدة مثل «دنيا» و«صنوان» فلا إدغام.",
      en: "If a letter of «يرملون» follows in the next word, the noon merges into it. Ghunnah is kept with (ي ن م و) and dropped with (ل ر). If both are in the same word, as in «دنيا» and «صنوان», there is no idgham.",
    },
    say: {
      ar: "﴿وَمِنَ النَّاسِ مَنْ يَقُولُ آمَنَّا بِاللَّهِ﴾ [البقرة: 8]  ·  ﴿أُولَٰئِكَ عَلَىٰ هُدًى مِنْ رَبِّهِمْ﴾ [البقرة: 5]",
      en: "Example with ghunnah: «مَنْ يَقُولُ» (Al-Baqarah 8). Example without ghunnah: «مِنْ رَبِّهِمْ» (Al-Baqarah 5).",
    },
    rule: "idgham",
    next: "ي",
    word: "مَنْ يَقُولُ",
    letters: ["ي", "ر", "م", "ل", "و", "ن"],
  },
  {
    id: "iqlab",
    scene: "noon",
    title: { ar: "الإقلاب", en: "Iqlab (conversion)" },
    body: {
      ar: "إذا جاء بعد النون الساكنة أو التنوين حرف الباء، نقلب النون ميمًا ساكنة ونخفيها مع الغنة، ونُطبق الشفتين برفق.",
      en: "If the letter ب follows noon sakinah or tanween, the noon changes into a silent meem, hidden with ghunnah, with the lips lightly closed.",
    },
    say: {
      ar: "﴿مِنْ بَعْدِ مِيثَاقِهِ﴾ [البقرة: 27]",
      en: "«مِنْ بَعْدِ مِيثَاقِهِ» [Al-Baqarah: 27]",
    },
    rule: "iqlab",
    next: "ب",
    word: "مِنْ بَعْدِ",
    letters: ["ب"],
  },
  {
    id: "ikhfa",
    scene: "noon",
    title: { ar: "الإخفاء", en: "Ikhfa (concealing)" },
    body: {
      ar: "إذا جاء بعد النون الساكنة أو التنوين أي حرف من الخمسة عشر الباقية، نُخفي النون بين الإظهار والإدغام مع الغنة، وتأخذ صفة الحرف الذي بعدها.",
      en: "If any of the remaining fifteen letters follows, the noon is concealed, between izhar and idgham, with ghunnah, taking on the quality of the letter after it.",
    },
    say: {
      ar: "﴿وَمَا أُنْزِلَ مِنْ قَبْلِكَ﴾ [البقرة: 4]",
      en: "«وَمَا أُنْزِلَ مِنْ قَبْلِكَ» [Al-Baqarah: 4]",
    },
    note: { ar: "حروفه: ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك.", en: "Letters: ت ث ج د ذ ز س ش ص ض ط ظ ف ق ك." },
    rule: "ikhfa",
    next: "ق",
    word: "مِنْ قَبْلِكَ",
    letters: ["ت", "ث", "ج", "د", "ذ", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ف", "ق", "ك"],
  },
  {
    id: "madd1",
    scene: "madd1",
    title: { ar: "المد الطبيعي", en: "The natural madd" },
    body: {
      ar: "المد هو إطالة الصوت بحرف من حروف المد الثلاثة (الألف والواو والياء الساكنتين بعد حركة تناسبهما). والمد الطبيعي مقداره حركتان، أي بقدر قبض الإصبع وبسطها.",
      en: "Madd is lengthening the sound on one of the three madd letters (ا و ي, silent and preceded by a matching vowel). The natural madd is two counts, about the time of closing and opening a finger.",
    },
    say: {
      ar: "﴿قَالَ﴾ · ﴿يَقُولُ﴾ · ﴿قِيلَ﴾",
      en: "Examples: «قَالَ» · «يَقُولُ» · «قِيلَ»",
    },
  },
  {
    id: "madd2",
    scene: "madd2",
    title: { ar: "المد الفرعي: المتصل والمنفصل واللازم", en: "Secondary madd: muttasil, munfasil, lazim" },
    body: {
      ar: "المتصل: همزة بعد حرف المد في كلمة واحدة، وهو واجب (4 أو 5 حركات). المنفصل: همزة في أول الكلمة التالية بعد حرف المد، وهو جائز (4 أو 5 حركات). اللازم: سكون أصلي بعد حرف المد، وهو 6 حركات.",
      en: "Muttasil: a hamzah after the madd letter in the same word, obligatory (4 or 5 counts). Munfasil: the hamzah starts the next word, permissible (4 or 5 counts). Lazim: a permanent sukoon after the madd letter, 6 counts.",
    },
    say: {
      ar: "المتصل: ﴿السَّمَاءِ﴾  ·  المنفصل: ﴿إِنَّا أَعْطَيْنَاكَ﴾  ·  اللازم: ﴿الضَّالِّينَ﴾",
      en: "Muttasil: «السَّمَاءِ» · Munfasil: «إِنَّا أَعْطَيْنَاكَ» · Lazim: «الضَّالِّينَ»",
    },
    note: { ar: "هذا التقدير برواية حفص عن عاصم.", en: "These counts are for the riwayah of Hafs from 'Asim." },
  },
];
