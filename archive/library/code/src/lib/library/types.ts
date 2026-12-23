export type CategoryId =
  | "aqidah"
  | "fiqh"
  | "sira"
  | "prophets"
  | "companions"
  | "tafsir"
  | "quran"
  | "hadith"
  | "tazkiyah";

export interface Category {
  id: CategoryId;
  ar: string;
  en: string;
  descAr: string;
  descEn: string;
}

export interface Book {
  /** Stable slug, unique across the catalog. */
  id: string;
  category: CategoryId;
  ar: string;
  en: string;
  authorAr: string;
  authorEn: string;
  /** Death year (hijri) of a classical author, e.g. "728" or "213 أو 218"; omitted for contemporary authors. */
  died?: string;
  descAr: string;
  descEn: string;
  /** Internal route (no locale prefix) when the book can be read and searched on this site. */
  read?: string;
  /** A PDF hosted on THIS site: `url` is "/library/pdf/<file>.pdf" (the file lives in public/library/pdf). */
  pdf?: { url: string; sourceAr: string; sourceEn: string };
}
