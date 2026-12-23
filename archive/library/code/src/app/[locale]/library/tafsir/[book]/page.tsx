import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import { TafsirSearch } from "@/components/library/tafsir-search";
import { tafsirBook } from "@/components/library/tafsir-reader";
import { TAFSIR_IDS, isTafsirId } from "@/lib/library/tafsir";
import { surahs, toArabicIndic } from "@/lib/quran";
import { buildQuranRouteMetadata } from "@/lib/quran/metadata";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => TAFSIR_IDS.map((book) => ({ locale, book })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; book: string }> }): Promise<Metadata> {
  const { locale, book } = await params;
  const info = isTafsirId(book) ? tafsirBook(book) : undefined;
  if (!info) return { title: "Not Found" };
  const t = await getTranslations({ locale, namespace: "library" });
  const siteName = (await getTranslations({ locale, namespace: "meta" }))("siteName");
  const title = locale === "en" ? info.en : info.ar;
  return buildQuranRouteMetadata({ locale, path: `/library/tafsir/${book}`, title, description: t("metaTafsirBook", { book: title }), siteName });
}

export default async function TafsirBookPage({ params }: { params: Promise<{ locale: string; book: string }> }) {
  const { locale, book } = await params;
  setRequestLocale(locale);
  const info = isTafsirId(book) ? tafsirBook(book) : undefined;
  if (!info) notFound();
  const t = await getTranslations({ locale, namespace: "library" });
  const isEn = locale === "en";
  return (
    <div className="min-h-screen bg-background pb-16">
      <section className="border-b border-border bg-gradient-to-b from-primary-subtle to-background py-10 sm:py-12">
        <Container>
          <nav aria-label="breadcrumb" className="mb-3 text-sm">
            <Link href="/library" className="text-primary hover:underline">
              {t("breadcrumb")}
            </Link>
          </nav>
          <h1 className="font-display text-3xl text-ink sm:text-4xl">{isEn ? info.en : info.ar}</h1>
          <p className="mt-1 text-ink-muted">{isEn ? info.authorEn : info.authorAr}</p>
          <p className="mt-3 max-w-2xl text-ink">{isEn ? info.descEn : info.descAr}</p>
          <div className="mt-6">
            <TafsirSearch book={book} locale={locale} />
          </div>
        </Container>
      </section>
      <Container className="py-8">
        <h2 className="font-display mb-4 text-2xl text-ink">{t("surahsList")}</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {surahs.map((s) => (
            <li key={s.n} className="min-w-0">
              <Link href={`/library/tafsir/${book}/${s.n}`} className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 transition-all hover:border-primary/40 hover:shadow-md">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-sm font-semibold text-primary">{isEn ? s.n : toArabicIndic(s.n)}</span>
                <span className="min-w-0 flex-1">
                  <span lang="ar" dir="rtl" className="font-display block truncate text-xl text-ink">
                    {s.ar}
                  </span>
                  <span className="block truncate text-sm text-ink-muted">{isEn ? `${s.tr} · ${s.en}` : s.tr}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-xs leading-relaxed text-ink-muted">{t("tafsirCredit")}</p>
      </Container>
    </div>
  );
}
