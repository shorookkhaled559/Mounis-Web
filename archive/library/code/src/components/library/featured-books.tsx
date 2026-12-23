import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { catalog, isAvailable } from "@/lib/library/catalog";
import { FEATURED_IDS } from "@/lib/library/cover";
import { BookCover } from "./book-cover";

/** "Start here": a few big covers with a direct way in. */
export function FeaturedBooks({ locale }: { locale: string }) {
  const t = useTranslations("library");
  const isEn = locale === "en";
  const books = FEATURED_IDS.map((id) => catalog.find((b) => b.id === id)).filter((b): b is NonNullable<typeof b> => Boolean(b && isAvailable(b) && b.read));
  if (!books.length) return null;

  return (
    <section
      aria-labelledby="start-here"
      className="rounded-3xl border border-amber-900/15 bg-gradient-to-b from-amber-50 to-amber-100/40 p-5 sm:p-8 dark:border-white/10 dark:from-stone-900/60 dark:to-stone-900/30"
    >
      <h2 id="start-here" className="font-display text-2xl text-ink sm:text-3xl">
        {t("startHere")}
      </h2>
      <p className="mt-1 text-sm text-ink-muted">{t("startHereHint")}</p>
      <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
        {books.map((b) => (
          <li key={b.id} className="min-w-0">
            <Link href={b.read!} className="group flex h-full flex-col items-center gap-3 text-center">
              <div className="[--cw:7.5rem] transition-transform duration-200 group-hover:-translate-y-2 sm:[--cw:9.5rem]">
                <BookCover book={b} locale={locale} />
              </div>
              <span className="font-medium text-ink">{isEn ? b.en : b.ar}</span>
              <span className="line-clamp-2 text-sm text-ink-muted">{isEn ? b.descEn : b.descAr}</span>
              <span className="mt-auto inline-flex rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-opacity group-hover:opacity-90">{t("openBook")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
