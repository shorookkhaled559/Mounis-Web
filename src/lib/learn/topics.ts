import type { Topic, TopicSlug } from "./types";

export const TOPICS: Topic[] = [
  {
    slug: "prayer",
    status: "ready",
    icon: "prayer",
    title: { ar: "تعلّم الصلاة", en: "Learn the Prayer" },
    blurb: {
      ar: "من تكبيرة الإحرام إلى التسليم، خطوة بخطوة مع شخصية متحركة تريك كل وضع.",
      en: "From the opening takbir to the salam, step by step with an animated figure showing each posture.",
    },
  },
  {
    slug: "wudu",
    status: "ready",
    icon: "wudu",
    title: { ar: "تعلّم الوضوء", en: "Learn Wudu" },
    blurb: {
      ar: "الوضوء كما ورد في السنة، بخطوات متحركة وعدّاد لكل عضو.",
      en: "Wudu as reported in the Sunnah, with animated steps and a counter for every limb.",
    },
  },
  {
    slug: "tajweed",
    status: "soon",
    icon: "tajweed",
    title: { ar: "تعلّم التجويد", en: "Learn Tajweed" },
    blurb: {
      ar: "مخارج الحروف وأحكام النون الساكنة والمدود، بالتدريج.",
      en: "Letter articulation points, noon sakinah rules and elongations, gradually.",
    },
    outline: [
      { ar: "مخارج الحروف وصفاتها", en: "Articulation points and attributes of letters" },
      { ar: "أحكام النون الساكنة والتنوين", en: "Rules of noon sakinah and tanween" },
      { ar: "أحكام الميم الساكنة", en: "Rules of meem sakinah" },
      { ar: "المدود وأقسامها", en: "Types of madd (elongation)" },
    ],
  },
  {
    slug: "arabic",
    status: "soon",
    icon: "arabic",
    title: { ar: "تعلّم العربية لفهم القرآن", en: "Arabic for Understanding the Qur'an" },
    blurb: {
      ar: "أكثر الكلمات تكراراً في القرآن وقواعد الجملة الأساسية.",
      en: "The most frequent Qur'anic words and the basics of the sentence.",
    },
    outline: [
      { ar: "الحروف والحركات", en: "Letters and vowel marks" },
      { ar: "الاسم والفعل والحرف", en: "Noun, verb and particle" },
      { ar: "أكثر كلمات القرآن تكراراً", en: "The most frequent words in the Qur'an" },
      { ar: "فهم آيات قصيرة", en: "Understanding short verses" },
    ],
  },
  {
    slug: "aqeedah",
    status: "soon",
    icon: "aqeedah",
    title: { ar: "أساسيات العقيدة", en: "Foundations of Belief" },
    blurb: {
      ar: "أركان الإيمان الستة بأسلوب مبسّط وأدلتها.",
      en: "The six pillars of faith, simply explained with their evidences.",
    },
    outline: [
      { ar: "الإيمان بالله", en: "Belief in Allah" },
      { ar: "الإيمان بالملائكة والكتب والرسل", en: "Belief in angels, books and messengers" },
      { ar: "الإيمان باليوم الآخر", en: "Belief in the Last Day" },
      { ar: "الإيمان بالقدر", en: "Belief in divine decree" },
    ],
  },
  {
    slug: "sirah",
    status: "soon",
    icon: "sirah",
    title: { ar: "دروس في السيرة النبوية", en: "Lessons in the Prophet's Biography" },
    blurb: {
      ar: "محطات من حياة النبي ﷺ على خط زمني تفاعلي.",
      en: "Milestones of the Prophet's ﷺ life on an interactive timeline.",
    },
    outline: [
      { ar: "الميلاد والنشأة", en: "Birth and upbringing" },
      { ar: "البعثة والدعوة في مكة", en: "The revelation and the call in Makkah" },
      { ar: "الهجرة إلى المدينة", en: "The Hijrah to Madinah" },
      { ar: "الغزوات وفتح مكة", en: "The battles and the conquest of Makkah" },
    ],
  },
  {
    slug: "quizzes",
    status: "ready",
    icon: "quizzes",
    title: { ar: "اختبارات تفاعلية", en: "Interactive Quizzes" },
    blurb: {
      ar: "اختبري نفسك واجمعي النقاط، مع تصحيح فوري وشرح لكل إجابة.",
      en: "Test yourself and earn points, with instant feedback and an explanation for every answer.",
    },
  },
  {
    slug: "paths",
    status: "ready",
    icon: "paths",
    title: { ar: "مسارات تعليمية بمستويات", en: "Learning Paths by Level" },
    blurb: {
      ar: "خريطة رحلتك من المبتدئ إلى المتقدم، وكل مرحلة تفتح التي بعدها.",
      en: "A map of your journey from beginner to advanced; each stage unlocks the next.",
    },
  },
];

export function getTopic(slug: TopicSlug): Topic {
  return TOPICS.find((t) => t.slug === slug)!;
}
