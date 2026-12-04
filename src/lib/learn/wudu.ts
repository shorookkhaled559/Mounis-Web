import type { L10n } from "./types";

export type WuduScene =
  | "intention"
  | "hands"
  | "mouth"
  | "face"
  | "arms"
  | "head"
  | "ears"
  | "feet"
  | "dua";

export interface WuduStep {
  id: string;
  scene: WuduScene;
  title: L10n;
  body: L10n;
  /** how many times the act is repeated (drives the counter animation) */
  repeat?: number;
  /** wording the person says, when there is one */
  say?: L10n;
  note?: L10n;
}

// Sources: Qur'an 5:6 (the obligatory acts) and the hadith of 'Uthman ibn 'Affan
// describing the Prophet's ﷺ wudu (Sahih al-Bukhari and Sahih Muslim).
export const WUDU_VERSE: L10n = {
  ar: "﴿يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ﴾ [المائدة: 6]",
  en: "“O you who believe, when you rise for prayer, wash your faces and your forearms to the elbows, wipe your heads, and wash your feet to the ankles.” [Al-Ma'idah 5:6]",
};

export const WUDU_SOURCE: L10n = {
  ar: "المصدر: سورة المائدة آية 6، وحديث عثمان بن عفان رضي الله عنه في صفة وضوء النبي ﷺ (متفق عليه: البخاري ومسلم).",
  en: "Source: Qur'an 5:6 and the hadith of 'Uthman ibn 'Affan (may Allah be pleased with him) describing the Prophet's ﷺ wudu (agreed upon: al-Bukhari and Muslim).",
};

export const WUDU_STEPS: WuduStep[] = [
  {
    id: "intention",
    scene: "intention",
    title: { ar: "النية والتسمية", en: "Intention and Basmalah" },
    body: {
      ar: "انوِ الوضوء بقلبك، ولا يُشرع التلفّظ بالنية، ثم قل: بسم الله.",
      en: "Intend wudu in your heart (saying the intention aloud is not prescribed), then say: Bismillah.",
    },
    say: { ar: "بسم الله", en: "Bismillah (In the name of Allah)" },
  },
  {
    id: "hands",
    scene: "hands",
    title: { ar: "غسل الكفين", en: "Wash the hands" },
    body: {
      ar: "اغسل كفيك ثلاث مرات.",
      en: "Wash both hands three times.",
    },
    repeat: 3,
  },
  {
    id: "mouth",
    scene: "mouth",
    title: { ar: "المضمضة والاستنشاق", en: "Rinse mouth and nose" },
    body: {
      ar: "تمضمض واستنشق الماء بيمينك ثم استنثر، ثلاث مرات.",
      en: "Rinse your mouth and sniff water into the nose with the right hand, then blow it out, three times.",
    },
    repeat: 3,
  },
  {
    id: "face",
    scene: "face",
    title: { ar: "غسل الوجه", en: "Wash the face" },
    body: {
      ar: "اغسل وجهك ثلاث مرات، من منابت شعر الرأس إلى أسفل الذقن، ومن الأذن إلى الأذن.",
      en: "Wash your face three times, from the hairline to the bottom of the chin, and from ear to ear.",
    },
    repeat: 3,
    note: { ar: "الواجب مرة واحدة، والسنة ثلاث.", en: "One wash is obligatory; three is the Sunnah." },
  },
  {
    id: "arms",
    scene: "arms",
    title: { ar: "غسل اليدين إلى المرفقين", en: "Wash the arms to the elbows" },
    body: {
      ar: "اغسل يدك اليمنى إلى المرفق ثلاثاً، ثم اليسرى مثلها.",
      en: "Wash your right arm up to and including the elbow three times, then the left in the same way.",
    },
    repeat: 3,
  },
  {
    id: "head",
    scene: "head",
    title: { ar: "مسح الرأس", en: "Wipe the head" },
    body: {
      ar: "بلّل يديك وامسح رأسك مرة واحدة من مقدّمها إلى قفاها ثم ردّهما إلى المكان الذي بدأت منه.",
      en: "Wet your hands and wipe your head once, from the front to the back and then return to where you began.",
    },
    repeat: 1,
    note: {
      ar: "تفاصيل المسح (الكل أو البعض) تختلف بين المذاهب، فارجع لما تتبعه.",
      en: "The extent of wiping (all or part of the head) differs between schools; follow the one you follow.",
    },
  },
  {
    id: "ears",
    scene: "ears",
    title: { ar: "مسح الأذنين", en: "Wipe the ears" },
    body: {
      ar: "امسح أذنيك: السبّابتان في باطنهما والإبهامان على ظاهرهما.",
      en: "Wipe the ears: the index fingers inside them and the thumbs on the back.",
    },
    repeat: 1,
  },
  {
    id: "feet",
    scene: "feet",
    title: { ar: "غسل القدمين", en: "Wash the feet" },
    body: {
      ar: "اغسل قدمك اليمنى إلى الكعبين ثلاثاً، ثم اليسرى مثلها، مع تخليل الأصابع.",
      en: "Wash your right foot up to the ankles three times, then the left, and run water between the toes.",
    },
    repeat: 3,
  },
  {
    id: "dua",
    scene: "dua",
    title: { ar: "الذكر بعد الوضوء", en: "Remembrance after wudu" },
    body: {
      ar: "بعد أن تنتهي قل الشهادتين.",
      en: "When you finish, say the two testimonies of faith.",
    },
    say: {
      ar: "أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
      en: "I bear witness that there is no god but Allah alone, with no partner, and I bear witness that Muhammad is His servant and Messenger.",
    },
  },
];

export const WUDU_BREAKERS: L10n[] = [
  { ar: "خروج شيء من السبيلين: البول والغائط والريح.", en: "Anything leaving the front or back passage: urine, stool, wind." },
  { ar: "النوم العميق المستغرق.", en: "Deep, heavy sleep." },
  { ar: "زوال العقل بإغماء أو جنون أو سُكر.", en: "Loss of consciousness through fainting, insanity or intoxication." },
];

export const WUDU_BREAKERS_NOTE: L10n = {
  ar: "هذه من النواقض المتفق عليها عموماً، وهناك مسائل أخرى تختلف فيها المذاهب، فارجع فيها لأهل العلم.",
  en: "These are the generally agreed breakers of wudu; other matters differ between the schools, so refer them to the people of knowledge.",
};
