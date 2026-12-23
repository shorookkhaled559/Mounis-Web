import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { TafsirReader, tafsirBook } from "@/components/library/tafsir-reader";
import { TAFSIR_IDS, isTafsirId } from "@/lib/library/tafsir";
import { getSurah, parseRouteNumber, surahs } from "@/lib/quran";
import { buildQuranRouteMetadata } from "@/lib/quran/metadata";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => TAFSIR_IDS.flatMap((book) => surahs.map((s) => ({ locale, book, surah: String(s.n) }))));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; book: string; surah: string }> }): Promise<Metadata> {
  const { locale, book, surah } = await params;
  const info = isTafsirId(book) ? tafsirBook(book) : undefined;
  const meta = getSurah(parseRouteNumber(surah));
  if (!info || !meta) return { title: "Not Found" };
  const t = await getTranslations({ locale, namespace: "library" });
  const siteName = (await getTranslations({ locale, namespace: "meta" }))("siteName");
  const bookName = locale === "en" ? info.en : info.ar;
  const surahName = locale === "en" ? meta.tr : meta.ar;
  return buildQuranRouteMetadata({
    locale,
    path: `/library/tafsir/${book}/${meta.n}`,
    title: `${t("surahName", { name: surahName })} — ${bookName}`,
    description: t("metaTafsirSurah", { book: bookName, surah: surahName }),
    siteName,
  });
}

export default async function TafsirSurahPage({ params }: { params: Promise<{ locale: string; book: string; surah: string }> }) {
  const { locale, book, surah } = await params;
  setRequestLocale(locale);
  const n = parseRouteNumber(surah);
  if (!isTafsirId(book) || !getSurah(n)) notFound();
  return <TafsirReader key={`${book}-${n}-1`} locale={locale} bookId={book} surah={n} part={1} />;
}
