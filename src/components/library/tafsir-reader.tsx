import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { catalog } from "@/lib/library/catalog";
import { TAFSIR_IDS, getParts, passagesOfPart, readSurah, type TafsirId } from "@/lib/library/tafsir";
import { TOTAL_SURAHS, getSurah, toArabicIndic } from "@/lib/quran";
import { getAyahText } from "@/lib/quran/data";
import { AyahMarker } from "@/components/quran/ayah-marker";
import { PrintButton } from "./print-button";

export function tafsirBook(id: string) {
  return catalog.find((b) => b.id === `tafsir-${id}`);
}

/** Server-rendered reader page: one part of one surah of one tafsir, with the verses it comments on. */
export async function TafsirReader({ locale, bookId, surah, part }: { locale: string; bookId: TafsirId; surah: number; part: number }) {
  const t = await getTranslations({ locale, namespace: "library" });
  const isEn = locale === "en";
  const book = tafsirBook(bookId);
  const meta = getSurah(surah);
  const groups = await readSurah(bookId, surah);
  const parts = getParts(bookId, surah);
  if (!book || !meta || !groups || part < 1 || part > parts.length) notFound();
  const passages = passagesOfPart(groups, parts, part);
  const num = (n: number) => (isEn ? String(n) : toArabicIndic(n));
  const bookName = isEn ? book.en : book.ar;
  const surahName = isEn ? meta.tr : meta.ar;
  const base = `/library/tafsir/${bookId}/${surah}`;
  const partHref = (n: number) => (n === 1 ? base : `${base}/${n}`);
  const surahHref = (n: number) => `/library/tafsir/${bookId}/${n}`;
  const navLink =
    "inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm text-ink transition-colors hover:border-primary/40 hover:text-primary";

  const prev = part > 1 ? { href: partHref(part - 1), label: t("prevPart") } : surah > 1 ? { href: surahHref(surah - 1), label: t("prevSurah") } : null;
  const next = part < parts.length ? { href: partHref(part + 1), label: t("nextPart") } : surah < TOTAL_SURAHS ? { href: surahHref(surah + 1), label: t("nextSurah") } : null;

  return (
    <div className="min-h-screen bg-background pb-16">
      <section className="border-b border-border bg-gradient-to-b from-primary-subtle to-background py-8 sm:py-10 print:border-0 print:bg-transparent print:py-2">
        <Container className="max-w-4xl">
          <nav aria-label="breadcrumb" className="mb-3 flex flex-wrap items-center gap-2 text-sm text-ink-muted print:hidden">
            <Link href="/library" className="text-primary hover:underline">
              {t("breadcrumb")}
            </Link>
            <span aria-hidden="true">•</span>
            <Link href={`/library/tafsir/${bookId}`} className="text-primary hover:underline">
              {bookName}
            </Link>
          </nav>
          <h1 className="font-display text-3xl text-ink sm:text-4xl">{t("surahName", { name: surahName })}</h1>
          <p className="mt-1 text-ink-muted">
            {bookName} — {isEn ? book.authorEn : book.authorAr}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3 print:hidden">
            <PrintButton />
            <Link href={`/quran/${surah}`} className="text-sm text-primary hover:underline">
              {t("openQuranPage")}
            </Link>
            {parts.length > 1 && <span className="text-sm text-ink-muted">{t("partOf", { part: num(part), total: num(parts.length) })}</span>}
          </div>
          {parts.length > 1 && (
            <nav aria-label={t("partsNav")} className="mt-4 flex flex-wrap gap-1.5 print:hidden">
              {parts.map((_, i) => (
                <Link
                  key={i}
                  href={partHref(i + 1)}
                  aria-current={i + 1 === part ? "page" : undefined}
                  className={cn(
                    "inline-flex h-8 min-w-8 items-center justify-center rounded-full border px-2 text-sm transition-colors",
                    i + 1 === part ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface text-ink hover:border-primary/40",
                  )}
                >
                  {num(i + 1)}
                </Link>
              ))}
            </nav>
          )}
        </Container>
      </section>

      <Container className="max-w-4xl py-8 print:py-2">
        <div className="space-y-5">
          {passages.map(([from, to, text]) => (
            <article key={from} id={`t-${from}`} className="scroll-mt-28 break-inside-avoid-page rounded-2xl border border-border bg-surface p-4 target:border-primary sm:p-5">
              <p className="mb-3 inline-flex rounded-full bg-primary-subtle px-3 py-1 text-sm font-medium text-primary">
                {from === to ? t("ayahSingle", { n: num(from) }) : t("ayahRange", { from: num(from), to: num(to) })}
              </p>
              <p lang="ar" dir="rtl" className="font-quran mb-4 border-b border-border pb-4 text-2xl leading-[2.2] text-ink">
                {Array.from({ length: to - from + 1 }, (_, i) => from + i).map((n) => (
                  <span key={n}>
                    {getAyahText(surah, n)}
                    <AyahMarker n={n} />{" "}
                  </span>
                ))}
              </p>
              <div lang="ar" dir="rtl" className="whitespace-pre-line text-start text-lg leading-[2.1] text-ink">
                {text}
              </div>
            </article>
          ))}
        </div>

        <nav className="mt-8 flex flex-wrap items-center justify-between gap-3 print:hidden">
          {prev ? (
            <Link href={prev.href} className={navLink} rel="prev">
              <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
              {prev.label}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={next.href} className={navLink} rel="next">
              {next.label}
              <ChevronRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          ) : (
            <span />
          )}
        </nav>

        <div className="mt-10 print:hidden">
          <h2 className="font-display mb-3 text-lg text-ink">{t("otherTafsirs")}</h2>
          <div className="flex flex-wrap gap-2">
            {TAFSIR_IDS.filter((id) => id !== bookId).map((id) => {
              const other = tafsirBook(id);
              return other ? (
                <Link key={id} href={`/library/tafsir/${id}/${surah}`} className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-ink transition-colors hover:border-primary/40 hover:text-primary">
                  {isEn ? other.en : other.ar}
                </Link>
              ) : null;
            })}
          </div>
        </div>
        <p className="mt-8 text-center text-xs leading-relaxed text-ink-muted print:hidden">{t("tafsirCredit")}</p>
      </Container>
    </div>
  );
}
