import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { TafsirReader, tafsirBook } from "@/components/library/tafsir-reader";
import { TAFSIR_IDS, isTafsirId, partCount } from "@/lib/library/tafsir";
import { getSurah, parseRouteNumber, surahs } from "@/lib/quran";
import { buildQuranRouteMetadata } from "@/lib/quran/metadata";

// Only parts 2..n exist here (part 1 is the plain surah URL).
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    TAFSIR_IDS.flatMap((book) =>
      surahs.flatMap((s) => Array.from({ length: Math.max(0, partCount(book, s.n) - 1) }, (_, i) => ({ locale, book, surah: String(s.n), part: String(i + 2) }))),
    ),
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; book: string; surah: string; part: string }> }): Promise<Metadata> {
  const { locale, book, surah, part } = await params;
  const info = isTafsirId(book) ? tafsirBook(book) : undefined;
  const meta = getSurah(parseRouteNumber(surah));
  const p = parseRouteNumber(part);
  if (!info || !meta || !isTafsirId(book) || !(p >= 2 && p <= partCount(book, meta.n))) return { title: "Not Found" };
  const t = await getTranslations({ locale, namespace: "library" });
  const siteName = (await getTranslations({ locale, namespace: "meta" }))("siteName");
  const bookName = locale === "en" ? info.en : info.ar;
  const surahName = locale === "en" ? meta.tr : meta.ar;
  return buildQuranRouteMetadata({
    locale,
    path: `/library/tafsir/${book}/${meta.n}/${p}`,
    title: `${t("surahName", { name: surahName })} (${t("partOf", { part: p, total: partCount(book, meta.n) })}) — ${bookName}`,
    description: t("metaTafsirSurah", { book: bookName, surah: surahName }),
    siteName,
  });
}

export default async function TafsirPartPage({ params }: { params: Promise<{ locale: string; book: string; surah: string; part: string }> }) {
  const { locale, book, surah, part } = await params;
  setRequestLocale(locale);
  const n = parseRouteNumber(surah);
  const p = parseRouteNumber(part);
  if (!isTafsirId(book) || !getSurah(n) || !(p >= 2 && p <= partCount(book, n))) notFound();
  return <TafsirReader key={`${book}-${n}-${p}`} locale={locale} bookId={book} surah={n} part={p} />;
}
