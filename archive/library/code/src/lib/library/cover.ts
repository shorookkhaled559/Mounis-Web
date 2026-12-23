/** Pure helpers behind the generated book covers (colour per section, short title, featured picks). */
import type { Book, CategoryId } from "./types";

export interface CoverTheme {
  from: string;
  to: string;
  accent: string;
  /** which tile pattern is drawn on the cover (0 star, 1 lattice, 2 rosette) */
  pattern: 0 | 1 | 2;
}

/** Three close shades per section, so neighbouring books differ a little but the shelf stays coherent. */
const PALETTES: Record<CategoryId, { shades: [string, string][]; accent: string }> = {
  aqidah: { shades: [["#0f4c4a", "#0a3534"], ["#115551", "#0d4642"], ["#0b3f45", "#072b30"]], accent: "#e9d8a6" },
  fiqh: { shades: [["#6b1f2a", "#4a1119"], ["#7a2b35", "#531720"], ["#5e1a33", "#3f0f22"]], accent: "#f0d9a8" },
  sira: { shades: [["#1f5130", "#143822"], ["#285837", "#1a3f27"], ["#33552a", "#223a1b"]], accent: "#f2dd9a" },
  prophets: { shades: [["#2d2f6e", "#1d1f4d"], ["#3a2d6e", "#261d4d"], ["#243b7a", "#17285a"]], accent: "#e8d9a8" },
  companions: { shades: [["#704419", "#53310f"], ["#6e3f1b", "#4a2a10"], ["#68441d", "#5c3b16"]], accent: "#f4e1b0" },
  tafsir: { shades: [["#105930", "#0c4a29"], ["#125731", "#105634"], ["#0e5837", "#0a3f27"]], accent: "#f2dd9a" },
  quran: { shades: [["#12294f", "#0a1a36"], ["#173362", "#0d2245"], ["#1b2f5e", "#101e43"]], accent: "#f2d27a" },
  hadith: { shades: [["#2c4a6b", "#1c3249"], ["#304e70", "#223a55"], ["#284563", "#182f45"]], accent: "#ecdcae" },
  tazkiyah: { shades: [["#5b2a6b", "#3e1b4a"], ["#6a3178", "#47224f"], ["#512a5e", "#371a41"]], accent: "#ecd9b0" },
};

export const COVER_TEXT = "#f6efdc";

/** FNV-1a: a stable number per id (so a book always gets the same cover). */
export function hashId(id: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

export function coverTheme(book: Pick<Book, "id" | "category">): CoverTheme {
  const palette = PALETTES[book.category];
  const h = hashId(book.id);
  const [from, to] = palette.shades[h % palette.shades.length];
  return { from, to, accent: palette.accent, pattern: ((h >>> 3) % 3) as 0 | 1 | 2 };
}

/** Short names for the covers (the full titles are too long to print on a book). */
const SHORT: Record<string, { ar: string; en: string }> = {
  quran: { ar: "القرآن الكريم", en: "The Holy Quran" },
  "tafsir-muyassar": { ar: "التفسير الميسر", en: "Al-Tafsir Al-Muyassar" },
  "tafsir-jalalayn": { ar: "تفسير الجلالين", en: "Tafsir al-Jalalayn" },
  "tafsir-saadi": { ar: "تفسير السعدي", en: "Tafsir al-Sa'di" },
  "tafsir-mukhtasar": { ar: "المختصر في التفسير", en: "Al-Mukhtasar" },
  "tafsir-ibnkathir": { ar: "تفسير ابن كثير", en: "Tafsir Ibn Kathir" },
  "tafsir-baghawi": { ar: "تفسير البغوي", en: "Tafsir al-Baghawi" },
  "hadith-bukhari": { ar: "صحيح البخاري", en: "Sahih al-Bukhari" },
  "hadith-muslim": { ar: "صحيح مسلم", en: "Sahih Muslim" },
  "hadith-abudawud": { ar: "سنن أبي داود", en: "Sunan Abi Dawud" },
  "hadith-tirmidhi": { ar: "جامع الترمذي", en: "Jami' al-Tirmidhi" },
  "hadith-nasai": { ar: "سنن النسائي", en: "Sunan al-Nasa'i" },
  "hadith-ibnmajah": { ar: "سنن ابن ماجه", en: "Sunan Ibn Majah" },
  "hadith-malik": { ar: "موطأ مالك", en: "Muwatta Malik" },
  "hadith-ahmad": { ar: "مسند أحمد", en: "Musnad Ahmad" },
  "hadith-darimi": { ar: "سنن الدارمي", en: "Sunan al-Darimi" },
  "hadith-adab": { ar: "الأدب المفرد", en: "Al-Adab Al-Mufrad" },
  "hadith-riyad": { ar: "رياض الصالحين", en: "Riyad as-Salihin" },
  "hadith-bulugh": { ar: "بلوغ المرام", en: "Bulugh al-Maram" },
  "hadith-mishkat": { ar: "مشكاة المصابيح", en: "Mishkat al-Masabih" },
  "sira-shamail": { ar: "الشمائل المحمدية", en: "Ash-Shama'il" },
  "tazkiyah-hisn": { ar: "حصن المسلم", en: "Hisn al-Muslim" },
};

/** The title printed on the cover: the short name, else the full title without any "(...)" part. */
export function coverTitle(book: Pick<Book, "id" | "ar" | "en">, locale: string): string {
  const en = locale === "en";
  const short = SHORT[book.id];
  if (short) return en ? short.en : short.ar;
  return (en ? book.en : book.ar).replace(/\s*\(.*?\)\s*/g, " ").trim();
}

/** Font size of the title in em (1em = a tenth of the cover width): shorter titles are printed bigger. */
export function titleSize(text: string): number {
  const n = text.length;
  if (n <= 10) return 1.55;
  if (n <= 16) return 1.35;
  if (n <= 24) return 1.2;
  if (n <= 34) return 1.05;
  return 0.95;
}

/** Books shown first under "Start here" (all of them are readable on the site). */
export const FEATURED_IDS = ["quran", "tafsir-ibnkathir", "hadith-bukhari", "tazkiyah-hisn"] as const;
