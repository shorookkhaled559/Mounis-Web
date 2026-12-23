import { useTranslations } from "next-intl";
import { BookOpenCheck, Download } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import type { Book } from "@/lib/library/types";
import { toArabicIndic } from "@/lib/quran";

/** One available book: details plus the way to read it here or download its PDF from this site. */
export function BookCard({ book, locale }: { book: Book; locale: string }) {
  const t = useTranslations("library");
  const isEn = locale === "en";
  const died = book.died ? t("died", { year: isEn ? book.died : book.died.replace(/\d/g, (d) => toArabicIndic(Number(d))) }) : null;

  return (
    <article className={cn("flex h-full flex-col rounded-2xl border bg-surface p-4 sm:p-5", book.read ? "border-primary/40" : "border-border")}>
      {book.read && (
        <span className="mb-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary-subtle px-2.5 py-1 text-xs font-medium text-primary">
          <BookOpenCheck aria-hidden="true" className="h-3.5 w-3.5" />
          {t("badgeReadable")}
        </span>
      )}
      <h3 className="font-display text-lg leading-snug text-ink">{isEn ? book.en : book.ar}</h3>
      <p className="mt-1 text-sm text-ink-muted">
        {t("by", { author: isEn ? book.authorEn : book.authorAr })}
        {died && <span>{isEn ? " — " : "، "}{died}</span>}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-ink">{isEn ? book.descEn : book.descAr}</p>

      <div className="mt-auto flex flex-col gap-2 pt-4">
        {book.read && (
          <Link href={book.read} className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
            {t("readOnSite")}
          </Link>
        )}
        {book.pdf && (
          <>
            <a href={book.pdf.url} download className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
              <Download aria-hidden="true" className="h-4 w-4" />
              {t("downloadPdf")}
            </a>
            <p className="text-center text-xs text-ink-muted">{t("pdfSource", { source: isEn ? book.pdf.sourceEn : book.pdf.sourceAr })}</p>
          </>
        )}
      </div>
    </article>
  );
}
