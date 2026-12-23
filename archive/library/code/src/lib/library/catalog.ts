/**
 * The Islamic library catalog. A book is SHOWN on the site only when it is available on the site itself:
 *  - `read` : internal route when the text is bundled on this site (readable + searchable).
 *  - `pdf`  : a PDF hosted on this site. Put the file in public/library/pdf/<id>.pdf and set
 *             pdf: { url: "/library/pdf/<id>.pdf", sourceAr: "...", sourceEn: "..." }
 *             (check it with `node scripts/check-library-pdfs.mjs`).
 * Books with neither are the PLANNED list: they are not shown as books and carry no links; they only appear as
 * "coming soon" titles on their section page. Add the file or route later and the book appears everywhere.
 * Only publish what its licence or the rights holder's permission allows. This site earns from ads, so
 * non-commercial licences (e.g. CC BY-NC) do not qualify.
 */
import type { Book, Category, CategoryId } from "./types";

export const categories: Category[] = [
  { id: "aqidah", ar: "كتب العقيدة", en: "Creed (Aqidah)", descAr: "متون وشروح في التوحيد وأصول الإيمان وعقيدة أهل السنة والجماعة.", descEn: "Texts and commentaries on tawhid, the pillars of faith and the creed of Ahl al-Sunnah." },
  { id: "fiqh", ar: "كتب الفقه", en: "Fiqh (Jurisprudence)", descAr: "من المتون المختصرة إلى المطولات في فقه العبادات والمعاملات وأصوله.", descEn: "From concise primers to major works on worship, transactions and legal theory." },
  { id: "sira", ar: "كتب السيرة النبوية", en: "Prophetic Biography (Sira)", descAr: "سيرة النبي ﷺ وشمائله ودلائل نبوته وهديه في حياته كلها.", descEn: "The life, character and guidance of the Prophet ﷺ." },
  { id: "prophets", ar: "قصص الأنبياء", en: "Stories of the Prophets", descAr: "قصص الأنبياء والمرسلين كما وردت في القرآن والسنة وكتب التاريخ.", descEn: "The stories of the prophets as told in the Quran, the Sunnah and the histories." },
  { id: "companions", ar: "قصص الصحابة", en: "Stories of the Companions", descAr: "سير الصحابة والصحابيات رضي الله عنهم وتراجمهم وأخبارهم.", descEn: "Lives and biographical dictionaries of the Companions, may Allah be pleased with them." },
  { id: "tafsir", ar: "كتب التفسير", en: "Tafsir (Quran Commentary)", descAr: "تفاسير القرآن الكريم؛ ستة منها تُقرأ وتُبحث كاملةً على الموقع.", descEn: "Quran commentaries; six of them can be read and searched in full on this site." },
  { id: "quran", ar: "القرآن وعلومه", en: "The Quran & its Sciences", descAr: "المصحف الكامل للقراءة والاستماع والبحث، وأمهات كتب علوم القرآن.", descEn: "The complete Mushaf to read, listen to and search, and the classic works on the Quranic sciences." },
  { id: "hadith", ar: "كتب الحديث وعلومه", en: "Hadith & its Sciences", descAr: "الكتب الستة وغيرها تُقرأ وتُبحث على الموقع، مع أهم الشروح وكتب المصطلح.", descEn: "The Six Books and more, readable and searchable here, plus key commentaries and hadith-science texts." },
  { id: "tazkiyah", ar: "الأذكار والتزكية والرقائق", en: "Adhkar, Purification & Spirituality", descAr: "الأذكار والأدعية وكتب تهذيب النفس وإصلاح القلوب.", descEn: "Adhkar and supplications, and works on purifying the soul." },
];

const books: Book[] = [];
function b(
  id: string, category: CategoryId, ar: string, en: string, authorAr: string, authorEn: string,
  died: string | null, descAr: string, descEn: string, extra: Pick<Book, "read" | "pdf"> = {},
) {
  books.push({ id, category, ar, en, authorAr, authorEn, ...(died ? { died } : {}), descAr, descEn, ...extra });
}

// ───────────── Readable & searchable on this site ─────────────
b("quran", "quran", "القرآن الكريم (المصحف الكامل)", "The Holy Quran (full Mushaf)", "كلام الله تعالى", "The Word of Allah", null,
  "المصحف كاملاً بالرسم العثماني على ترقيم مصحف المدينة (604 صفحات)، مع الاستماع بعدة أصوات والبحث والعلامات.",
  "The full Mushaf in Uthmani script, paginated like the Madinah Mushaf (604 pages), with audio, search and bookmarks.", { read: "/quran" });
b("tafsir-muyassar", "tafsir", "التفسير الميسر", "Al-Tafsir Al-Muyassar", "نخبة من العلماء (مجمع الملك فهد لطباعة المصحف الشريف)", "A group of scholars (King Fahd Complex)", null,
  "تفسير مختصر وواضح العبارة يشرح معاني الآيات في سطور قليلة؛ مناسب للقراءة السريعة والمبتدئين.",
  "A concise, clearly worded commentary explaining each passage in a few lines; ideal for quick reading.", { read: "/library/tafsir/muyassar" });
b("tafsir-jalalayn", "tafsir", "تفسير الجلالين", "Tafsir al-Jalalayn", "جلال الدين المحلي وجلال الدين السيوطي", "Jalal al-Din al-Mahalli & Jalal al-Din al-Suyuti", "864 / 911",
  "تفسير وجيز بدأه المحلي من سورة الكهف إلى الناس ثم أتمّه السيوطي من البقرة إلى الإسراء.",
  "A compact commentary: al-Mahalli wrote from al-Kahf to al-Nas and al-Suyuti completed it from al-Baqarah to al-Isra.", { read: "/library/tafsir/jalalayn" });
b("tafsir-saadi", "tafsir", "تيسير الكريم الرحمن في تفسير كلام المنان (تفسير السعدي)", "Taysir al-Karim al-Rahman (Tafsir al-Sa'di)", "عبد الرحمن بن ناصر السعدي", "Abd al-Rahman al-Sa'di", "1376",
  "تفسير معاصر سهل العبارة غزير الفوائد، يعتني ببيان المعاني والهدايات واللطائف.",
  "A modern, easy-to-read commentary rich in benefits, focusing on meanings and lessons.", { read: "/library/tafsir/saadi" });
b("tafsir-mukhtasar", "tafsir", "المختصر في تفسير القرآن الكريم", "Al-Mukhtasar fi Tafsir al-Quran al-Karim", "مركز تفسير للدراسات القرآنية", "Tafsir Center for Quranic Studies", null,
  "تفسير مختصر معاصر يوضح المعنى الإجمالي للآيات بعبارة سهلة.",
  "A short contemporary commentary giving the overall meaning of each passage in simple wording.", { read: "/library/tafsir/mukhtasar" });
b("tafsir-ibnkathir", "tafsir", "تفسير القرآن العظيم (تفسير ابن كثير)", "Tafsir al-Quran al-Azim (Tafsir Ibn Kathir)", "إسماعيل بن عمر بن كثير", "Isma'il ibn Kathir", "774",
  "من أشهر التفاسير بالمأثور: يفسّر القرآن بالقرآن ثم بالسنة وأقوال الصحابة والتابعين.",
  "One of the most famous commentaries by transmitted reports: it explains the Quran by the Quran, then the Sunnah and the Companions' and Successors' statements.", { read: "/library/tafsir/ibnkathir" });
b("tafsir-baghawi", "tafsir", "معالم التنزيل (تفسير البغوي)", "Ma'alim al-Tanzil (Tafsir al-Baghawi)", "الحسين بن مسعود البغوي", "Al-Husayn ibn Mas'ud al-Baghawi", "516",
  "تفسير بالمأثور معتدل العبارة يجمع الروايات وأسباب النزول والأقوال بإيجاز.",
  "A moderately sized commentary by transmitted reports, gathering narrations, reasons of revelation and opinions concisely.", { read: "/library/tafsir/baghawi" });
b("hadith-bukhari", "hadith", "صحيح البخاري", "Sahih al-Bukhari", "الإمام البخاري", "Imam al-Bukhari", "256", "أصحّ كتب الحديث بعد كتاب الله؛ جمع فيه البخاري الأحاديث الصحيحة مرتبةً على الأبواب.", "The most authentic hadith collection after the Quran, arranged by chapters.", { read: "/hadith/bukhari" });
b("hadith-muslim", "hadith", "صحيح مسلم", "Sahih Muslim", "الإمام مسلم", "Imam Muslim", "261", "ثاني الصحيحين، امتاز بحسن السياق وجمع طرق الحديث الواحد في موضع واحد.", "The second of the two Sahihs, known for its precise arrangement and for gathering the routes of each hadith together.", { read: "/hadith/muslim" });
b("hadith-abudawud", "hadith", "سنن أبي داود", "Sunan Abi Dawud", "الإمام أبو داود", "Imam Abu Dawud", "275", "من الكتب الستة، عُني بأحاديث الأحكام الفقهية.", "One of the Six Books, focused on hadiths of legal rulings.", { read: "/hadith/abudawud" });
b("hadith-tirmidhi", "hadith", "جامع الترمذي", "Jami' al-Tirmidhi", "الإمام الترمذي", "Imam al-Tirmidhi", "279", "من الكتب الستة، يبيّن الترمذي درجة كل حديث ومذاهب الفقهاء فيه.", "One of the Six Books; al-Tirmidhi states the grade of each hadith and the jurists' views on it.", { read: "/hadith/tirmidhi" });
b("hadith-nasai", "hadith", "سنن النسائي (المجتبى)", "Sunan al-Nasa'i", "الإمام النسائي", "Imam al-Nasa'i", "303", "من الكتب الستة، وهو من أقلها ضعفاً بعد الصحيحين.", "One of the Six Books, among the least in weak narrations after the two Sahihs.", { read: "/hadith/nasai" });
b("hadith-ibnmajah", "hadith", "سنن ابن ماجه", "Sunan Ibn Majah", "الإمام ابن ماجه", "Imam Ibn Majah", "273", "سادس الكتب الستة عند الجمهور.", "The sixth of the Six Books according to most scholars.", { read: "/hadith/ibnmajah" });
b("hadith-malik", "hadith", "موطأ الإمام مالك", "Muwatta Malik", "الإمام مالك", "Imam Malik", "179", "من أقدم كتب الحديث والفقه، جمع فيه الإمام مالك الأحاديث وعمل أهل المدينة.", "One of the earliest books of hadith and fiqh, gathering hadiths and the practice of the people of Madinah.", { read: "/hadith/malik" });
b("hadith-ahmad", "hadith", "مسند أحمد (مختارات)", "Musnad Ahmad (selection)", "الإمام أحمد بن حنبل", "Imam Ahmad ibn Hanbal", "241", "مختارات من مسند الإمام أحمد (نحو 1374 حديثاً) المرتب على أسماء الصحابة.", "A selection (about 1,374 hadiths) from the Musnad of Imam Ahmad, arranged by Companion.", { read: "/hadith/ahmad" });
b("hadith-darimi", "hadith", "سنن الدارمي", "Sunan al-Darimi", "الإمام الدارمي", "Imam al-Darimi", "255", "كتاب جامع على الأبواب الفقهية، ويُسمّى أيضاً «المسند».", "A comprehensive collection arranged by legal chapters.", { read: "/hadith/darimi" });
b("hadith-adab", "hadith", "الأدب المفرد", "Al-Adab Al-Mufrad", "الإمام البخاري", "Imam al-Bukhari", "256", "كتاب في الآداب والأخلاق وحقوق الوالدين والأرحام والجيران وغيرها.", "On etiquette and character: rights of parents, kin, neighbours and more.", { read: "/hadith/adab" });
b("hadith-riyad", "hadith", "رياض الصالحين", "Riyad as-Salihin", "الإمام النووي", "Imam al-Nawawi", "676", "من أشهر ما صُنّف في الترغيب والترهيب والآداب، مرتب في أبواب الرقائق والأخلاق.", "A famous collection on encouragement, warning and manners, arranged in chapters of character and spirituality.", { read: "/hadith/riyadussalihin" });
b("hadith-bulugh", "hadith", "بلوغ المرام من أدلة الأحكام", "Bulugh al-Maram", "ابن حجر العسقلاني", "Ibn Hajar al-Asqalani", "852", "أحاديث الأحكام مرتبة على أبواب الفقه مع بيان من أخرجها.", "Hadiths of legal rulings arranged by fiqh chapters, with the narrators who recorded each.", { read: "/hadith/bulugh" });
b("hadith-mishkat", "hadith", "مشكاة المصابيح", "Mishkat al-Masabih", "الخطيب التبريزي", "Al-Khatib al-Tabrizi", "741", "جامع مرتب على الأبواب زاد فيه التبريزي على «مصابيح السنة» للبغوي.", "A chapter-arranged compilation in which al-Tabrizi expanded al-Baghawi's Masabih al-Sunnah.", { read: "/hadith/mishkat" });
b("sira-shamail", "sira", "الشمائل المحمدية", "Ash-Shama'il Al-Muhammadiyya", "الإمام الترمذي", "Imam al-Tirmidhi", "279", "أحاديث في صفة النبي ﷺ وخَلقه وخُلقه وأحواله اليومية.", "Hadiths describing the Prophet's ﷺ appearance, character and daily life.", { read: "/hadith/shamail" });
b("tazkiyah-hisn", "tazkiyah", "حصن المسلم: الأذكار والأدعية", "Hisn al-Muslim: Adhkar & Supplications", "سعيد بن علي بن وهف القحطاني", "Sa'id ibn Ali al-Qahtani", null,
  "136 باباً و332 ذكراً مع العدّاد التفاعلي، وتحت كل ذكر فضله ودليله.",
  "136 chapters and 332 adhkar with an interactive counter; each dhikr comes with its virtue and evidence.", { read: "/thought" });

// ───────────── Aqidah ─────────────
b("wasitiyyah", "aqidah", "العقيدة الواسطية", "Al-Aqidah al-Wasitiyyah", "ابن تيمية", "Ibn Taymiyyah", "728", "رسالة جامعة لمعتقد أهل السنة والجماعة في الأسماء والصفات والإيمان والقدر واليوم الآخر والصحابة.", "A comprehensive epistle on the creed of Ahl al-Sunnah: names and attributes, faith, destiny, the Hereafter and the Companions.");
b("kitab-tawhid", "aqidah", "كتاب التوحيد الذي هو حق الله على العبيد", "Kitab al-Tawhid", "محمد بن عبد الوهاب", "Muhammad ibn Abd al-Wahhab", "1206", "أبواب في توحيد العبادة مبنية على الآيات والأحاديث وآثار السلف.", "Chapters on the oneness of worship, built on verses, hadiths and reports from the early generations.");
b("usul-thalatha", "aqidah", "الأصول الثلاثة وأدلتها", "The Three Fundamental Principles", "محمد بن عبد الوهاب", "Muhammad ibn Abd al-Wahhab", "1206", "رسالة مختصرة في معرفة العبد ربه ودينه ونبيه بالأدلة.", "A short epistle on knowing one's Lord, religion and Prophet with evidence.");
b("kashf-shubuhat", "aqidah", "كشف الشبهات", "Kashf al-Shubuhat", "محمد بن عبد الوهاب", "Muhammad ibn Abd al-Wahhab", "1206", "رسالة في الرد على الشبهات المثارة حول التوحيد والشرك.", "An epistle answering doubts raised about tawhid and shirk.");
b("tahawiyyah", "aqidah", "العقيدة الطحاوية", "Al-Aqidah al-Tahawiyyah", "أبو جعفر الطحاوي", "Abu Ja'far al-Tahawi", "321", "متن موجز في عقيدة أهل السنة والجماعة على مذهب أبي حنيفة وصاحبيه.", "A concise creed text of Ahl al-Sunnah according to Abu Hanifa and his two companions.");
b("sharh-tahawiyyah", "aqidah", "شرح العقيدة الطحاوية", "Sharh al-Aqidah al-Tahawiyyah", "ابن أبي العز الحنفي", "Ibn Abi al-Izz al-Hanafi", "792", "من أشهر شروح الطحاوية، يبسط مسائل الاعتقاد بالأدلة والردود.", "A famous commentary on al-Tahawiyyah, elaborating issues of creed with evidence and rebuttals.");
b("lumat-itiqad", "aqidah", "لمعة الاعتقاد", "Lum'at al-I'tiqad", "ابن قدامة المقدسي", "Ibn Qudamah al-Maqdisi", "620", "متن مختصر في اعتقاد السلف يصلح للمبتدئين.", "A short text on the creed of the early generations, suitable for beginners.");
b("ibanah", "aqidah", "الإبانة عن أصول الديانة", "Al-Ibanah an Usul al-Diyanah", "أبو الحسن الأشعري", "Abu al-Hasan al-Ash'ari", "324", "كتاب في بيان عقيدة أهل السنة وإثبات الصفات ردّاً على المخالفين.", "A work stating the creed of Ahl al-Sunnah and affirming the attributes against opponents.");
b("usul-sunnah", "aqidah", "أصول السنة", "Usul al-Sunnah", "الإمام أحمد بن حنبل", "Imam Ahmad ibn Hanbal", "241", "رسالة مختصرة في أصول اعتقاد أهل الحديث المنسوبة إلى الإمام أحمد.", "A brief text on the creed of the people of hadith, attributed to Imam Ahmad.");
b("sharh-usul-itiqad", "aqidah", "شرح أصول اعتقاد أهل السنة والجماعة", "Sharh Usul I'tiqad Ahl al-Sunnah", "اللالكائي", "Al-Lalaka'i", "418", "موسوعة آثار في مسائل الاعتقاد مرتبة على الأبواب بالأسانيد.", "A large collection of reports on matters of creed, arranged by topic with chains of narration.");
b("kitab-iman", "aqidah", "كتاب الإيمان", "Kitab al-Iman", "ابن تيمية", "Ibn Taymiyyah", "728", "تحرير لمسائل الإيمان وزيادته ونقصانه وأقوال الفرق فيه.", "A detailed study of faith, its increase and decrease, and the positions of the sects.");
b("ubudiyyah", "aqidah", "العبودية", "Al-Ubudiyyah", "ابن تيمية", "Ibn Taymiyyah", "728", "رسالة في حقيقة العبادة والعبودية لله ومقاماتها.", "An epistle on the reality of worship and servitude to Allah and its stations.");
b("qawaid-muthla", "aqidah", "القواعد المثلى في صفات الله وأسمائه الحسنى", "Al-Qawa'id al-Muthla", "محمد بن صالح العثيمين", "Muhammad ibn Salih al-Uthaymin", "1421", "قواعد مؤصلة في الأسماء والصفات وطريقة التعامل مع نصوصها.", "Foundational rules on Allah's names and attributes and how to deal with their texts.");
b("maarij-qabul", "aqidah", "معارج القبول بشرح سلم الوصول", "Ma'arij al-Qabul", "حافظ بن أحمد الحكمي", "Hafiz al-Hakami", "1377", "منظومة وشرح موسّع في أصول الدين والعقيدة والفقه.", "A didactic poem with an extensive commentary on creed and the fundamentals of religion.");

// ───────────── Fiqh ─────────────
b("umdat-fiqh", "fiqh", "عمدة الفقه", "Umdat al-Fiqh", "ابن قدامة المقدسي", "Ibn Qudamah al-Maqdisi", "620", "متن مختصر في الفقه الحنبلي لطالب العلم المبتدئ.", "A concise Hanbali fiqh text for the beginning student.");
b("mughni", "fiqh", "المغني", "Al-Mughni", "ابن قدامة المقدسي", "Ibn Qudamah al-Maqdisi", "620", "موسوعة فقهية مقارنة شرح فيها مختصر الخرقي مع ذكر أدلة المذاهب.", "A comparative fiqh encyclopedia commenting on Mukhtasar al-Khiraqi with the evidence of the schools.");
b("zad-mustaqni", "fiqh", "زاد المستقنع في اختصار المقنع", "Zad al-Mustaqni'", "شرف الدين الحجاوي", "Sharaf al-Din al-Hajjawi", "968", "متن مشهور في الفقه الحنبلي يُحفظ ويُشرح في حلقات العلم.", "A well-known Hanbali text often memorised and studied with commentaries.");
b("sharh-mumti", "fiqh", "الشرح الممتع على زاد المستقنع", "Al-Sharh al-Mumti'", "محمد بن صالح العثيمين", "Muhammad ibn Salih al-Uthaymin", "1421", "شرح موسّع لزاد المستقنع بعبارة سهلة مع الأدلة والتعليلات.", "An extensive, accessible commentary on Zad al-Mustaqni' with evidence and reasoning.");
b("bidayat-mujtahid", "fiqh", "بداية المجتهد ونهاية المقتصد", "Bidayat al-Mujtahid", "ابن رشد الحفيد", "Ibn Rushd (the grandson)", "595", "كتاب في الفقه المقارن يبيّن أسباب اختلاف الفقهاء.", "A comparative fiqh work explaining the causes of the jurists' disagreements.");
b("fiqh-sunnah", "fiqh", "فقه السنة", "Fiqh al-Sunnah", "سيد سابق", "Sayyid Sabiq", "1420", "كتاب ميسّر في فقه العبادات والمعاملات بأسلوب معاصر مع الأدلة.", "An accessible contemporary work on worship and transactions with evidence.");
b("majmu", "fiqh", "المجموع شرح المهذب", "Al-Majmu' Sharh al-Muhadhdhab", "الإمام النووي", "Imam al-Nawawi", "676", "موسوعة في الفقه الشافعي المقارن لم يُكمله النووي.", "A large Shafi'i comparative encyclopedia that al-Nawawi did not complete.");
b("minhaj-talibin", "fiqh", "منهاج الطالبين", "Minhaj al-Talibin", "الإمام النووي", "Imam al-Nawawi", "676", "متن عمدة في المذهب الشافعي عليه شروح كثيرة.", "A principal Shafi'i text with many commentaries.");
b("risala-shafii", "fiqh", "الرسالة", "Al-Risala", "الإمام الشافعي", "Imam al-Shafi'i", "204", "أول ما صُنّف في أصول الفقه، بيّن فيه الشافعي أدلة الشرع ومراتبها.", "The first work on the principles of jurisprudence, setting out the sources of law and their ranks.");
b("umm", "fiqh", "الأم", "Al-Umm", "الإمام الشافعي", "Imam al-Shafi'i", "204", "أهم كتب الإمام الشافعي في الفقه.", "Imam al-Shafi'i's major book of fiqh.");
b("mudawwana", "fiqh", "المدونة", "Al-Mudawwana", "سحنون عن ابن القاسم عن الإمام مالك", "Sahnun from Ibn al-Qasim from Imam Malik", "240", "أصل في الفقه المالكي دوّنه سحنون من مسائل رواها ابن القاسم.", "A foundational Maliki text recorded by Sahnun from the rulings narrated by Ibn al-Qasim.");
b("mukhtasar-khalil", "fiqh", "مختصر خليل", "Mukhtasar Khalil", "خليل بن إسحاق الجندي", "Khalil ibn Ishaq al-Jundi", "776", "متن موجز عمدة في الفقه المالكي.", "A compact principal text of Maliki fiqh.");
b("quduri", "fiqh", "مختصر القدوري", "Mukhtasar al-Quduri", "أبو الحسين القدوري", "Abu al-Husayn al-Quduri", "428", "متن مبسّط في الفقه الحنفي يبدأ به الطلاب.", "A simple Hanafi text where students begin.");
b("hidayah", "fiqh", "الهداية شرح بداية المبتدي", "Al-Hidayah", "برهان الدين المرغيناني", "Burhan al-Din al-Marghinani", "593", "من أشهر كتب الفقه الحنفي وأكثرها شروحاً.", "One of the most famous Hanafi works, with many commentaries.");
b("fiqh-madhahib", "fiqh", "الفقه على المذاهب الأربعة", "Al-Fiqh ala al-Madhahib al-Arba'a", "عبد الرحمن الجزيري", "Abd al-Rahman al-Jaziri", "1360", "عرض لأحكام الفقه في المذاهب الأربعة مرتباً على الأبواب.", "A presentation of fiqh rulings across the four schools, arranged by chapters.");

// ───────────── Sira ─────────────
b("sirat-ibn-hisham", "sira", "السيرة النبوية", "Sirat Ibn Hisham", "ابن هشام", "Ibn Hisham", "213 أو 218", "تهذيب لسيرة ابن إسحاق، من أقدم كتب السيرة وأشهرها.", "An edited version of Ibn Ishaq's biography, one of the earliest and best-known Sira works.");
b("zad-maad", "sira", "زاد المعاد في هدي خير العباد", "Zad al-Ma'ad", "ابن القيم", "Ibn al-Qayyim", "751", "هدي النبي ﷺ في العبادات والمعاملات والطب والسير والمغازي.", "The Prophet's ﷺ guidance in worship, dealings, medicine, conduct and expeditions.");
b("raheeq", "sira", "الرحيق المختوم", "Ar-Raheeq al-Makhtum", "صفي الرحمن المباركفوري", "Safi al-Rahman al-Mubarakfuri", "1427", "سيرة موجزة حائزة على جائزة رابطة العالم الإسلامي، سهلة العرض مرتبة زمنياً.", "A concise, chronologically arranged biography that won the Muslim World League's prize.");
b("sira-sahiha", "sira", "السيرة النبوية الصحيحة", "Al-Sira al-Nabawiyya al-Sahiha", "أكرم ضياء العمري", "Akram Diya al-Umari", null, "محاولة لتمحيص مرويات السيرة وفق منهج المحدثين.", "An attempt to examine Sira narrations by the hadith scholars' methodology.");
b("bidaya-nihaya", "sira", "البداية والنهاية", "Al-Bidaya wa al-Nihaya", "ابن كثير", "Ibn Kathir", "774", "موسوعة تاريخية من بدء الخلق إلى عصر المؤلف، وفيها السيرة النبوية بتفصيل.", "A historical encyclopedia from the Creation to the author's time, including a detailed Sira.");
b("shifa", "sira", "الشفا بتعريف حقوق المصطفى", "Al-Shifa", "القاضي عياض", "Qadi Iyad", "544", "في فضائل النبي ﷺ وخصائصه وحقوقه على أمته.", "On the Prophet's ﷺ virtues, distinctions and the rights he has upon his Ummah.");
b("dalail-nubuwwa", "sira", "دلائل النبوة", "Dala'il al-Nubuwwa", "البيهقي", "Al-Bayhaqi", "458", "موسوعة في معجزات النبي ﷺ وأحوال نبوته مسندة.", "A large, narrated collection on the Prophet's ﷺ miracles and the events of his prophethood.");
b("uyun-athar", "sira", "عيون الأثر", "Uyun al-Athar", "ابن سيد الناس", "Ibn Sayyid al-Nas", "734", "سيرة نبوية مطوّلة في المغازي والشمائل والسير.", "An extended Sira covering expeditions, character and conduct.");
b("rawd-unuf", "sira", "الروض الأنف", "Al-Rawd al-Unuf", "السهيلي", "Al-Suhayli", "581", "شرح لسيرة ابن هشام بفوائد لغوية وتاريخية.", "A commentary on Ibn Hisham's Sira with linguistic and historical benefits.");
b("fiqh-sira-ghazali", "sira", "فقه السيرة", "Fiqh al-Sira", "محمد الغزالي", "Muhammad al-Ghazali", "1416", "قراءة معاصرة للسيرة تستخلص الدروس والعبر.", "A contemporary reading of the Sira drawing out lessons and reflections.");
b("nur-yaqin", "sira", "نور اليقين في سيرة سيد المرسلين", "Nur al-Yaqin", "محمد الخضري بك", "Muhammad al-Khudari Bek", "1345", "سيرة مختصرة بأسلوب سهل مناسبة للقراء عموماً.", "A short, easy biography suitable for general readers.");
b("sira-mahdi", "sira", "السيرة النبوية في ضوء المصادر الأصلية", "Al-Sira al-Nabawiyya fi Daw' al-Masadir al-Asliyya", "مهدي رزق الله أحمد", "Mahdi Rizqullah Ahmad", null, "دراسة تحليلية للسيرة من مصادرها الأولى.", "An analytical study of the Sira from its original sources.");

// ───────────── Stories of the prophets ─────────────
b("qisas-ibnkathir", "prophets", "قصص الأنبياء", "Qisas al-Anbiya", "ابن كثير", "Ibn Kathir", "774", "قصص الأنبياء من آدم إلى عيسى عليهم السلام، مأخوذة من «البداية والنهاية».", "Stories of the prophets from Adam to Jesus, peace be upon them, taken from al-Bidaya wa al-Nihaya.");
b("qisas-najjar", "prophets", "قصص الأنبياء", "Qisas al-Anbiya (al-Najjar)", "عبد الوهاب النجار", "Abd al-Wahhab al-Najjar", "1360", "قصص الأنبياء بأسلوب أدبي سهل مناسب للقراءة العامة.", "The stories of the prophets in an easy, literary style for general reading.");
b("qisas-quran", "prophets", "قصص القرآن", "Qisas al-Quran", "محمد أحمد جاد المولى وآخرون", "Muhammad Ahmad Jad al-Mawla and others", null, "عرض لقصص القرآن مرتباً بأسلوب أدبي مبسّط.", "A simplified, literary presentation of the Quran's stories.");
b("mustafad-qasas", "prophets", "المستفاد من قصص القرآن للدعوة والدعاة", "Al-Mustafad min Qasas al-Quran", "عبد الكريم زيدان", "Abd al-Karim Zaydan", null, "يستخلص من قصص الأنبياء في القرآن الدروس الدعوية.", "Draws da'wah lessons from the Quran's prophet stories.");
b("arais-majalis", "prophets", "عرائس المجالس في قصص الأنبياء", "Ara'is al-Majalis", "الثعلبي", "Al-Tha'labi", "427", "مجموع قصص الأنبياء من كتب التفسير والتاريخ؛ يحتاج القارئ إلى تمييز ما فيه من الإسرائيليات.", "A compilation of prophet stories from tafsir and history; the reader should distinguish the Isra'iliyyat it contains.");

// ───────────── Stories of the companions ─────────────
b("hayat-sahaba", "companions", "حياة الصحابة", "Hayat al-Sahaba", "محمد يوسف الكاندهلوي", "Muhammad Yusuf al-Kandhlawi", "1384", "مواقف من حياة الصحابة في الدعوة والجهاد والإنفاق والأخلاق.", "Episodes from the Companions' lives in da'wah, jihad, spending and character.");
b("suwar-sahaba", "companions", "صور من حياة الصحابة", "Suwar min Hayat al-Sahaba", "عبد الرحمن رأفت الباشا", "Abd al-Rahman Ra'fat al-Basha", "1406", "قصص مؤثرة من حياة الصحابة بأسلوب أدبي.", "Moving stories from the Companions' lives in a literary style.");
b("rijal-hawl-rasul", "companions", "رجال حول الرسول", "Rijal Hawl al-Rasul", "خالد محمد خالد", "Khalid Muhammad Khalid", "1416", "تراجم أدبية لأبرز الصحابة رضي الله عنهم.", "Literary portraits of leading Companions, may Allah be pleased with them.");
b("siyar-alam", "companions", "سير أعلام النبلاء", "Siyar A'lam al-Nubala'", "الذهبي", "Al-Dhahabi", "748", "موسوعة تراجم تبدأ بالصحابة ثم من بعدهم من العلماء.", "A biographical encyclopedia beginning with the Companions then later scholars.");
b("istiab", "companions", "الاستيعاب في معرفة الأصحاب", "Al-Isti'ab", "ابن عبد البر", "Ibn Abd al-Barr", "463", "من أوسع كتب تراجم الصحابة.", "One of the most extensive biographical dictionaries of the Companions.");
b("usd-ghaba", "companions", "أسد الغابة في معرفة الصحابة", "Usd al-Ghaba", "ابن الأثير الجزري", "Ibn al-Athir al-Jazari", "630", "معجم لتراجم الصحابة مرتب على الحروف.", "An alphabetical dictionary of the Companions.");
b("isaba", "companions", "الإصابة في تمييز الصحابة", "Al-Isaba", "ابن حجر العسقلاني", "Ibn Hajar al-Asqalani", "852", "أوسع معاجم الصحابة وأدقها في التمييز بين الأسماء.", "The most extensive dictionary of the Companions, precise in distinguishing names.");
b("tabaqat-kubra", "companions", "الطبقات الكبرى", "Al-Tabaqat al-Kubra", "ابن سعد", "Ibn Sa'd", "230", "من أقدم كتب الطبقات، يبدأ بالسيرة ثم الصحابة والتابعين.", "One of the earliest biographical-class works, beginning with the Sira then the Companions and Successors.");
b("hilyat-awliya", "companions", "حلية الأولياء وطبقات الأصفياء", "Hilyat al-Awliya'", "أبو نعيم الأصبهاني", "Abu Nu'aym al-Isfahani", "430", "تراجم للزهاد والعباد تبدأ بالصحابة.", "Biographies of ascetics and devout worshippers beginning with the Companions.");
b("sifat-safwa", "companions", "صفة الصفوة", "Sifat al-Safwa", "ابن الجوزي", "Ibn al-Jawzi", "597", "تهذيب لحلية الأولياء في تراجم الصالحين.", "An abridgment of Hilyat al-Awliya' on the lives of the righteous.");

// ───────────── Tafsir (other works, not bundled) ─────────────
b("tafsir-tabari", "tafsir", "جامع البيان عن تأويل آي القرآن (تفسير الطبري)", "Jami' al-Bayan (Tafsir al-Tabari)", "ابن جرير الطبري", "Ibn Jarir al-Tabari", "310", "أصل كتب التفسير بالمأثور، يجمع الأقوال بأسانيدها ويرجّح بينها.", "The foundation of tafsir by transmission: it gathers opinions with their chains and weighs between them.");
b("tafsir-qurtubi", "tafsir", "الجامع لأحكام القرآن (تفسير القرطبي)", "Al-Jami' li-Ahkam al-Quran (Tafsir al-Qurtubi)", "القرطبي", "Al-Qurtubi", "671", "تفسير فقهي يعتني باستنباط الأحكام مع اللغة والقراءات.", "A juristic commentary focused on deriving rulings, with language and recitations.");
b("tafsir-tahrir", "tafsir", "التحرير والتنوير", "Al-Tahrir wa al-Tanwir", "محمد الطاهر ابن عاشور", "Muhammad al-Tahir ibn Ashur", "1393", "تفسير يعتني ببلاغة القرآن ومقاصده ولغته.", "A commentary focused on the Quran's rhetoric, objectives and language.");
b("fi-zilal", "tafsir", "في ظلال القرآن", "Fi Zilal al-Quran", "سيد قطب", "Sayyid Qutb", "1387", "تفسير أدبي حركي معاصر يتأمل في معاني القرآن وأثره في الحياة.", "A contemporary, literary commentary reflecting on the Quran's meanings and impact on life.");
b("adwa-bayan", "tafsir", "أضواء البيان في إيضاح القرآن بالقرآن", "Adwa' al-Bayan", "محمد الأمين الشنقيطي", "Muhammad al-Amin al-Shinqiti", "1393", "تفسير يبيّن القرآن بالقرآن مع الأحكام واللغة.", "A commentary explaining the Quran by the Quran, with rulings and language.");
b("fath-qadir", "tafsir", "فتح القدير", "Fath al-Qadir", "الشوكاني", "Al-Shawkani", "1250", "جمع بين الرواية والدراية في تفسير القرآن.", "A commentary combining narration and reasoned analysis.");
b("mafatih-ghayb", "tafsir", "مفاتيح الغيب (التفسير الكبير)", "Mafatih al-Ghayb (Al-Tafsir al-Kabir)", "فخر الدين الرازي", "Fakhr al-Din al-Razi", "606", "تفسير موسّع في العقليات والمناظرات والمسائل الكلامية.", "A vast commentary rich in rational arguments, debates and theological questions.");
b("bahr-muhit", "tafsir", "البحر المحيط", "Al-Bahr al-Muhit", "أبو حيان الأندلسي", "Abu Hayyan al-Andalusi", "745", "تفسير يعتني بالنحو واللغة والقراءات.", "A commentary focused on grammar, language and recitations.");

// ───────────── Quran sciences ─────────────
b("itqan", "quran", "الإتقان في علوم القرآن", "Al-Itqan fi Ulum al-Quran", "جلال الدين السيوطي", "Jalal al-Din al-Suyuti", "911", "موسوعة جامعة في علوم القرآن: النزول والقراءات والإعجاز وغيرها.", "A comprehensive encyclopedia of Quranic sciences: revelation, recitations, inimitability and more.");
b("burhan", "quran", "البرهان في علوم القرآن", "Al-Burhan fi Ulum al-Quran", "بدر الدين الزركشي", "Badr al-Din al-Zarkashi", "794", "من أقدم ما صُنّف في علوم القرآن وأوسعه.", "Among the earliest and most extensive works on the Quranic sciences.");
b("manahil-irfan", "quran", "مناهل العرفان في علوم القرآن", "Manahil al-Irfan", "محمد عبد العظيم الزرقاني", "Muhammad Abd al-Azim al-Zarqani", "1367", "عرض معاصر لعلوم القرآن بأسلوب منظّم.", "A well-organised modern presentation of the Quranic sciences.");
b("tibyan", "quran", "التبيان في آداب حملة القرآن", "Al-Tibyan fi Adab Hamalat al-Quran", "الإمام النووي", "Imam al-Nawawi", "676", "آداب تلاوة القرآن وحفظه وتعليمه.", "The etiquette of reciting, memorising and teaching the Quran.");

// ───────────── Hadith (commentaries & sciences) ─────────────
b("fath-bari", "hadith", "فتح الباري بشرح صحيح البخاري", "Fath al-Bari", "ابن حجر العسقلاني", "Ibn Hajar al-Asqalani", "852", "أشهر شروح صحيح البخاري وأوسعها.", "The most famous and extensive commentary on Sahih al-Bukhari.");
b("nawawi-muslim", "hadith", "المنهاج شرح صحيح مسلم بن الحجاج", "Sharh al-Nawawi ala Sahih Muslim", "الإمام النووي", "Imam al-Nawawi", "676", "شرح متوسط لصحيح مسلم يجمع الفقه واللغة وعلوم الحديث.", "A mid-length commentary on Sahih Muslim combining fiqh, language and hadith sciences.");
b("arbain-nawawi", "hadith", "الأربعون النووية", "Al-Arba'un al-Nawawiyyah", "الإمام النووي", "Imam al-Nawawi", "676", "اثنان وأربعون حديثاً جامعاً من قواعد الدين.", "Forty-two comprehensive hadiths covering core principles of religion.");
b("jami-ulum", "hadith", "جامع العلوم والحكم", "Jami' al-Ulum wa al-Hikam", "ابن رجب الحنبلي", "Ibn Rajab al-Hanbali", "795", "شرح خمسين حديثاً من جوامع الكلم.", "A commentary on fifty hadiths of comprehensive wording.");
b("umdat-ahkam", "hadith", "عمدة الأحكام", "Umdat al-Ahkam", "عبد الغني المقدسي", "Abd al-Ghani al-Maqdisi", "600", "أحاديث أحكام مختارة من الصحيحين.", "Selected hadiths of rulings from the two Sahihs.");
b("nukhbat-fikar", "hadith", "نخبة الفكر في مصطلح أهل الأثر", "Nukhbat al-Fikar", "ابن حجر العسقلاني", "Ibn Hajar al-Asqalani", "852", "متن مختصر في مصطلح الحديث.", "A brief text on hadith terminology.");
b("muqaddimat-salah", "hadith", "مقدمة ابن الصلاح", "Muqaddimat Ibn al-Salah", "ابن الصلاح", "Ibn al-Salah", "643", "من أهم ما كُتب في علوم الحديث.", "Among the most important works on the sciences of hadith.");
b("silsila-sahiha", "hadith", "سلسلة الأحاديث الصحيحة", "Silsilat al-Ahadith al-Sahiha", "محمد ناصر الدين الألباني", "Muhammad Nasir al-Din al-Albani", "1420", "تخريج ودراسة لأحاديث صحيحة مرتبة على الموضوعات.", "Study and authentication of sound hadiths arranged by topic.");
b("tamhid", "hadith", "التمهيد لما في الموطأ من المعاني والأسانيد", "Al-Tamhid", "ابن عبد البر", "Ibn Abd al-Barr", "463", "شرح موسّع لموطأ مالك في الحديث والفقه.", "An extensive commentary on Muwatta Malik in hadith and fiqh.");

// ───────────── Tazkiyah ─────────────
b("madarij-salikin", "tazkiyah", "مدارج السالكين", "Madarij al-Salikin", "ابن القيم", "Ibn al-Qayyim", "751", "شرح منازل السائرين في مقامات العبودية: التوبة والصبر والشكر وغيرها.", "A commentary on the stations of servitude: repentance, patience, gratitude and more.");
b("daa-dawaa", "tazkiyah", "الداء والدواء", "Al-Da' wa al-Dawa'", "ابن القيم", "Ibn al-Qayyim", "751", "في أضرار الذنوب وعلاجها وطرق التوبة.", "On the harms of sins, their remedy and the paths of repentance.");
b("wabil-sayyib", "tazkiyah", "الوابل الصيب من الكلم الطيب", "Al-Wabil al-Sayyib", "ابن القيم", "Ibn al-Qayyim", "751", "في فضل الذكر وفوائده وأنواعه.", "On the virtue, benefits and kinds of dhikr.");
b("fawaid", "tazkiyah", "الفوائد", "Al-Fawa'id", "ابن القيم", "Ibn al-Qayyim", "751", "فوائد وخواطر في الإيمان والقلوب والسلوك.", "Reflections on faith, the heart and conduct.");
b("ihya", "tazkiyah", "إحياء علوم الدين", "Ihya' Ulum al-Din", "أبو حامد الغزالي", "Abu Hamid al-Ghazali", "505", "موسوعة في العبادات والعادات والمهلكات والمنجيات؛ وفيه أحاديث ضعيفة يُنبَّه عليها.", "An encyclopedia of worship, customs, destructive and saving traits; it contains weak hadiths that must be checked.");
b("minhaj-qasidin", "tazkiyah", "مختصر منهاج القاصدين", "Mukhtasar Minhaj al-Qasidin", "ابن قدامة المقدسي", "Ibn Qudamah al-Maqdisi", "620", "اختصار لـ«منهاج القاصدين» لابن الجوزي الذي هذّب فيه «إحياء علوم الدين».", "An abridgement of Ibn al-Jawzi's Minhaj al-Qasidin, which refined al-Ghazali's Ihya'.");
b("adhkar-nawawi", "tazkiyah", "الأذكار", "Al-Adhkar", "الإمام النووي", "Imam al-Nawawi", "676", "أذكار اليوم والليلة والمناسبات مرتبة على الأبواب.", "Adhkar of the day, night and occasions arranged by chapters.");
b("lataif-maarif", "tazkiyah", "لطائف المعارف", "Lata'if al-Ma'arif", "ابن رجب الحنبلي", "Ibn Rajab al-Hanbali", "795", "مواعظ ولطائف في المواسم: رجب وشعبان ورمضان والحج.", "Reflections on the seasons: Rajab, Sha'ban, Ramadan and Hajj.");
b("tawwabin", "tazkiyah", "التوابين", "Al-Tawwabin", "ابن قدامة المقدسي", "Ibn Qudamah al-Maqdisi", "620", "قصص وأخبار التائبين وفضل التوبة.", "Stories of those who repented and the virtue of repentance.");

export const catalog: readonly Book[] = books;

export function getCategory(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

/** A book is available when it can be read here or has a PDF hosted on this site. */
export function isAvailable(book: Pick<Book, "read" | "pdf">): boolean {
  return Boolean(book.read || book.pdf);
}
export function availableBooks(): Book[] {
  return catalog.filter(isAvailable);
}
export function availableOf(category: CategoryId): Book[] {
  return catalog.filter((x) => x.category === category && isAvailable(x));
}
/** Titles planned for a section: not shown as books and never linked. */
export function plannedOf(category: CategoryId): Book[] {
  return catalog.filter((x) => x.category === category && !isAvailable(x));
}
export function booksOf(category: CategoryId): Book[] {
  return catalog.filter((x) => x.category === category);
}
export function readableBooks(): Book[] {
  return catalog.filter((x) => x.read);
}
