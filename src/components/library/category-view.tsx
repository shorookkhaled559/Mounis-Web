import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { availableOf, categories, getCategory, plannedOf } from "@/lib/library/catalog";
import { toArabicIndic } from "@/lib/quran";
import { BookCard } from "./book-card";

/** Server-rendered page body for one library section (/library/<category>). */
export async function CategoryView({ locale, categoryId }: { locale: string; categoryId: string }) {
  const category = getCategory(categoryId);
  if (!category) return null;
  const t = await getTranslations({ locale, namespace: "library" });
  const isEn = locale === "en";
  const list = availableOf(category.id);
  const planned = plannedOf(category.id);
  const num = (n: number) => (isEn ? String(n) : toArabicIndic(n));

  const plannedList = (
    <ul className="mt-3 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
      {planned.map((b) => (
        <li key={b.id} className="text-ink">
          {isEn ? b.en : b.ar}
          <span className="text-ink-muted"> — {isEn ? b.authorEn : b.authorAr}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="min-h-screen bg-background pb-16">
      <section className="border-b border-border bg-gradient-to-b from-primary-subtle to-background py-10 sm:py-12">
        <Container>
          <nav aria-label="breadcrumb" className="mb-3 flex items-center gap-2 text-sm text-ink-muted">
            <Link href="/library" className="text-primary hover:underline">
              {t("breadcrumb")}
            </Link>
          </nav>
          <h1 className="font-display text-3xl text-ink sm:text-4xl">{isEn ? category.en : category.ar}</h1>
          <p className="mt-2 max-w-2xl text-ink-muted">{isEn ? category.descEn : category.descAr}</p>
          {list.length > 0 && <p className="mt-1 text-sm text-ink-muted">{t("booksCount", { count: num(list.length) })}</p>}
        </Container>
      </section>
      <Container className="py-8">
        {list.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((b) => (
              <li key={b.id} className="min-w-0">
                <BookCard book={b} locale={locale} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mx-auto max-w-2xl rounded-2xl border border-dashed border-border bg-surface p-8 text-center">
            <span className="inline-flex rounded-full bg-primary-subtle px-3 py-1 text-sm font-medium text-primary">{t("comingSoon")}</span>
            <h2 className="font-display mt-3 text-2xl text-ink">{t("comingSoonTitle")}</h2>
            <p className="mt-2 text-ink-muted">{t("comingSoonText")}</p>
          </div>
        )}

        {planned.length > 0 &&
          (list.length > 0 ? (
            <details className="mt-10 rounded-2xl border border-border bg-surface p-4">
              <summary className="cursor-pointer select-none font-medium text-ink">{t("plannedTitle")}</summary>
              <p className="mt-2 text-xs text-ink-muted">{t("plannedHint")}</p>
              {plannedList}
            </details>
          ) : (
            <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-border bg-surface p-5">
              <h2 className="font-medium text-ink">{t("plannedTitle")}</h2>
              <p className="mt-1 text-xs text-ink-muted">{t("plannedHint")}</p>
              {plannedList}
            </div>
          ))}

        <h2 className="font-display mt-12 mb-3 text-xl text-ink">{t("otherCategories")}</h2>
        <div className="flex flex-wrap gap-2">
          {categories
            .filter((c) => c.id !== category.id)
            .map((c) => (
              <Link key={c.id} href={`/library/${c.id}`} className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-ink transition-colors hover:border-primary/40 hover:text-primary">
                {isEn ? c.en : c.ar}
              </Link>
            ))}
        </div>
        <p className="mt-10 text-center text-xs leading-relaxed text-ink-muted">{t("legal")}</p>
      </Container>
    </div>
  );
}
