import type { L10n } from "./types";

export type PoseKey = "takbir" | "qiyam" | "ruku" | "rise" | "sujood" | "sit" | "taslim";

export interface PrayerStep {
  id: string;
  pose: PoseKey;
  title: L10n;
  body: L10n;
  say?: L10n;
  note?: L10n;
}

// Sources: the hadith of the man who prayed badly (al-Bukhari, Muslim), the hadith of
// Ibn 'Abbas on the seven limbs of prostration (al-Bukhari, Muslim), the tashahhud of
// Ibn Mas'ud (al-Bukhari, Muslim) and the salawat Ibrahimiyyah (al-Bukhari, Muslim).
export const PRAYER_SOURCE: L10n = {
  ar: "المصادر: حديث المسيء صلاته، وحديث ابن عباس في السجود على سبعة أعظم، وحديث ابن مسعود في التشهد، وحديث الصلاة الإبراهيمية (كلها في الصحيحين). وبعض تفاصيل الهيئات تختلف بين المذاهب فاتبع ما تدرسه.",
  en: "Sources: the hadith of the man who prayed badly, Ibn 'Abbas on the seven limbs of prostration, Ibn Mas'ud's tashahhud and the Ibrahimic salawat (all in the Two Sahihs). Some details of posture differ between schools, so follow the school you study.",
};

export const PRAYER_STEPS: PrayerStep[] = [
  {
    id: "takbir",
    pose: "takbir",
    title: { ar: "تكبيرة الإحرام", en: "Opening takbir" },
    body: {
      ar: "استقبل القبلة وانوِ الصلاة في قلبك، ثم كبّر وارفع يديك حذو منكبيك أو أذنيك.",
      en: "Face the Qibla, intend the prayer in your heart, then say the takbir raising your hands to your shoulders or ears.",
    },
    say: { ar: "اللَّهُ أَكْبَرُ", en: "Allahu Akbar (Allah is the Greatest)" },
  },
  {
    id: "fatiha",
    pose: "qiyam",
    title: { ar: "القيام وقراءة الفاتحة", en: "Standing and reciting al-Fatihah" },
    body: {
      ar: "ضع يدك اليمنى على اليسرى، واقرأ الفاتحة في كل ركعة، ثم ما تيسّر من القرآن في الأوليين.",
      en: "Place the right hand over the left and recite al-Fatihah in every rak'ah, then what is easy of the Qur'an in the first two.",
    },
    say: {
      ar: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ، الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ، الرَّحْمَٰنِ الرَّحِيمِ، مَالِكِ يَوْمِ الدِّينِ، إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ، اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ، صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
      en: "Al-Fatihah (Qur'an 1:1-7)",
    },
    note: {
      ar: "وضع اليدين على الصدر أو تحته أو إرسالهما يختلف بحسب المذهب.",
      en: "Placing the hands on or below the chest, or leaving them at the sides, differs by school.",
    },
  },
  {
    id: "ruku",
    pose: "ruku",
    title: { ar: "الركوع", en: "Bowing (ruku')" },
    body: {
      ar: "كبّر وانحنِ وضع كفيك على ركبتيك واجعل ظهرك مستوياً.",
      en: "Say the takbir, bow down, place your palms on your knees and keep your back level.",
    },
    say: { ar: "سُبْحَانَ رَبِّيَ الْعَظِيمِ (ثلاثاً)", en: "Subhana Rabbiyal-'Azim (three times)" },
  },
  {
    id: "rise",
    pose: "rise",
    title: { ar: "الرفع من الركوع", en: "Rising from ruku'" },
    body: {
      ar: "ارفع من الركوع حتى تعتدل قائماً.",
      en: "Rise from the bow until you stand upright.",
    },
    say: {
      ar: "سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ، رَبَّنَا وَلَكَ الْحَمْدُ",
      en: "Sami'a Allahu liman hamidah, Rabbana wa lakal-hamd",
    },
  },
  {
    id: "sujood",
    pose: "sujood",
    title: { ar: "السجود", en: "Prostration (sujood)" },
    body: {
      ar: "كبّر واسجد على سبعة أعضاء: الجبهة مع الأنف، والكفين، والركبتين، وأطراف القدمين.",
      en: "Say the takbir and prostrate on seven parts: forehead with nose, both palms, both knees and the tips of both feet.",
    },
    say: { ar: "سُبْحَانَ رَبِّيَ الْأَعْلَى (ثلاثاً)", en: "Subhana Rabbiyal-A'la (three times)" },
  },
  {
    id: "sit",
    pose: "sit",
    title: { ar: "الجلوس بين السجدتين", en: "Sitting between the prostrations" },
    body: {
      ar: "كبّر وارفع واجلس مطمئناً ثم اسجد السجدة الثانية كالأولى.",
      en: "Say the takbir, rise and sit calmly, then perform the second prostration like the first.",
    },
    say: { ar: "رَبِّ اغْفِرْ لِي", en: "Rabbi ighfir li (My Lord, forgive me)" },
  },
  {
    id: "tashahhud",
    pose: "sit",
    title: { ar: "التشهد", en: "The tashahhud" },
    body: {
      ar: "في الركعة الثانية والأخيرة اجلس للتشهد. وفي الأخيرة أضف الصلاة الإبراهيمية.",
      en: "Sit for the tashahhud in the second and the last rak'ah. In the last one add the Ibrahimic salawat.",
    },
    say: {
      ar: "التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
      en: "At-tahiyyatu lillahi was-salawatu wat-tayyibat, as-salamu 'alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh, as-salamu 'alayna wa 'ala 'ibadillahis-salihin, ashhadu an la ilaha illallah wa ashhadu anna Muhammadan 'abduhu wa rasuluh.",
    },
  },
  {
    id: "taslim",
    pose: "taslim",
    title: { ar: "التسليم", en: "The salam" },
    body: {
      ar: "سلّم عن يمينك ثم عن يسارك لتنتهي الصلاة.",
      en: "Give the salam to your right and then to your left to end the prayer.",
    },
    say: { ar: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ", en: "As-salamu 'alaykum wa rahmatullah" },
  },
];

export const RAKAAT: { id: string; name: L10n; count: number }[] = [
  { id: "fajr", name: { ar: "الفجر", en: "Fajr" }, count: 2 },
  { id: "dhuhr", name: { ar: "الظهر", en: "Dhuhr" }, count: 4 },
  { id: "asr", name: { ar: "العصر", en: "Asr" }, count: 4 },
  { id: "maghrib", name: { ar: "المغرب", en: "Maghrib" }, count: 3 },
  { id: "isha", name: { ar: "العشاء", en: "Isha" }, count: 4 },
];
