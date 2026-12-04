import type { L10n } from "./types";

export type AqeedahScene = "intro" | "allah" | "angels" | "books" | "messengers" | "lastday" | "qadar";

export interface AqeedahStep {
  id: string;
  scene: AqeedahScene;
  title: L10n;
  body: L10n;
  /** the evidence (verse or hadith) for the pillar */
  say?: L10n;
  note?: L10n;
}

// Sources: the hadith of Jibril (Sahih Muslim) for the six pillars, and the verses quoted
// in each step. Only points agreed upon among Ahl as-Sunnah are included.
export const AQEEDAH_SOURCE: L10n = {
  ar: "المصادر: حديث جبريل عليه السلام (صحيح مسلم)، والآيات المذكورة في كل ركن. اقتصرنا على ما اتفق عليه أهل السنة، وللتفصيل ارجع إلى أهل العلم.",
  en: "Sources: the hadith of Jibril (Sahih Muslim) and the verses quoted in each pillar. We limited this to what Ahl as-Sunnah agree on; for details refer to the people of knowledge.",
};

export const AQEEDAH_STEPS: AqeedahStep[] = [
  {
    id: "intro",
    scene: "intro",
    title: { ar: "أركان الإيمان الستة", en: "The Six Pillars of Faith" },
    body: {
      ar: "سأل جبريل عليه السلام النبي ﷺ عن الإيمان فقال: أن تؤمن بالله، وملائكته، وكتبه، ورسله، واليوم الآخر، وتؤمن بالقدر خيره وشره.",
      en: "Jibril (peace be upon him) asked the Prophet ﷺ about faith, and he said: to believe in Allah, His angels, His books, His messengers, the Last Day, and to believe in divine decree, its good and its bad.",
    },
    say: {
      ar: "أَنْ تُؤْمِنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الْآخِرِ، وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ",
      en: "That you believe in Allah, His angels, His books, His messengers and the Last Day, and that you believe in divine decree, its good and its bad.",
    },
    note: { ar: "رواه مسلم.", en: "Narrated by Muslim." },
  },
  {
    id: "allah",
    scene: "allah",
    title: { ar: "الإيمان بالله", en: "Belief in Allah" },
    body: {
      ar: "أن تؤمن بأن الله وحده ربّ كل شيء وخالقه ومالكه، وأنه وحده المستحق للعبادة، وأن له الأسماء الحسنى والصفات العلى.",
      en: "To believe that Allah alone is the Lord, Creator and Owner of everything, that He alone deserves worship, and that He has the most beautiful names and the highest attributes.",
    },
    say: {
      ar: "﴿قُلْ هُوَ اللَّهُ أَحَدٌ * اللَّهُ الصَّمَدُ * لَمْ يَلِدْ وَلَمْ يُولَدْ * وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ﴾ [الإخلاص]",
      en: "“Say: He is Allah, the One. Allah, the Eternal Refuge. He neither begets nor is born, nor is there to Him any equivalent.” [Al-Ikhlas]",
    },
  },
  {
    id: "angels",
    scene: "angels",
    title: { ar: "الإيمان بالملائكة", en: "Belief in the Angels" },
    body: {
      ar: "الملائكة عباد مكرمون خُلقوا من نور، يطيعون الله ولا يعصونه. منهم جبريل عليه السلام الموكل بالوحي، ومنهم الكرام الكاتبون الذين يكتبون أعمال العباد.",
      en: "Angels are honoured servants created from light who obey Allah and never disobey Him. Among them is Jibril, entrusted with revelation, and the noble recording angels who write down people's deeds.",
    },
    say: {
      ar: "﴿وَإِنَّ عَلَيْكُمْ لَحَافِظِينَ * كِرَامًا كَاتِبِينَ﴾ [الانفطار: 10-11]",
      en: "“And indeed, over you are keepers, noble and recording.” [Al-Infitar 82:10-11]",
    },
    note: { ar: "ورد أنهم خُلقوا من نور في صحيح مسلم.", en: "That they were created from light is reported in Sahih Muslim." },
  },
  {
    id: "books",
    scene: "books",
    title: { ar: "الإيمان بالكتب", en: "Belief in the Books" },
    body: {
      ar: "أن تؤمن بأن الله أنزل كتباً على رسله، منها التوراة والإنجيل والزبور وصحف إبراهيم وموسى، وأن القرآن آخرها وناسخها، وقد تكفّل الله بحفظه.",
      en: "To believe that Allah sent down books to His messengers, among them the Torah, the Injil, the Zabur and the scrolls of Ibrahim and Musa, and that the Qur'an is the last of them and Allah has promised to preserve it.",
    },
    say: {
      ar: "﴿إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ﴾ [الحجر: 9]",
      en: "“Indeed, it is We who sent down the Reminder, and indeed, We will be its guardian.” [Al-Hijr 15:9]",
    },
  },
  {
    id: "messengers",
    scene: "messengers",
    title: { ar: "الإيمان بالرسل", en: "Belief in the Messengers" },
    body: {
      ar: "أن تؤمن بأن الله أرسل رسلاً وأنبياء لهداية الناس إلى التوحيد، ولا نفرّق بين أحد منهم، وخاتمهم محمد ﷺ فلا نبي بعده.",
      en: "To believe that Allah sent messengers and prophets to guide people to monotheism, that we make no distinction between any of them, and that Muhammad ﷺ is their seal, with no prophet after him.",
    },
    say: {
      ar: "﴿مَا كَانَ مُحَمَّدٌ أَبَا أَحَدٍ مِنْ رِجَالِكُمْ وَلَكِنْ رَسُولَ اللَّهِ وَخَاتَمَ النَّبِيِّينَ﴾ [الأحزاب: 40]",
      en: "“Muhammad is not the father of [any] one of your men, but he is the Messenger of Allah and the seal of the prophets.” [Al-Ahzab 33:40]",
    },
  },
  {
    id: "lastday",
    scene: "lastday",
    title: { ar: "الإيمان باليوم الآخر", en: "Belief in the Last Day" },
    body: {
      ar: "أن تؤمن بكل ما أخبر به الله ورسوله عمّا بعد الموت: البعث والحساب والميزان، ثم الجنة أو النار.",
      en: "To believe in all that Allah and His Messenger informed us of regarding what follows death: the resurrection, the reckoning and the scale, then Paradise or the Fire.",
    },
    say: {
      ar: "﴿فَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ * وَمَنْ يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ﴾ [الزلزلة]",
      en: "“So whoever does an atom's weight of good will see it, and whoever does an atom's weight of evil will see it.” [Az-Zalzalah]",
    },
  },
  {
    id: "qadar",
    scene: "qadar",
    title: { ar: "الإيمان بالقدر", en: "Belief in Divine Decree" },
    body: {
      ar: "أن تؤمن بأن كل شيء بعلم الله ومشيئته وخلقه. ومراتبه أربع: العلم، ثم الكتابة، ثم المشيئة، ثم الخلق. ومع ذلك نأخذ بالأسباب ونتوكل على الله.",
      en: "To believe that everything is by Allah's knowledge, will and creation. It has four levels: knowledge, writing, will, then creation. Even so, we take the means and rely on Allah.",
    },
    say: {
      ar: "﴿إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ﴾ [القمر: 49]",
      en: "“Indeed, all things We created with predestination.” [Al-Qamar 54:49]",
    },
  },
];
