"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Search, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";
import { availableBooks, availableOf, categories } from "@/lib/library/catalog";
import { normalizeQuery } from "@/lib/library/normalize";
import type { CategoryId } from "@/lib/library/types";
import { toArabicIndic } from "@/lib/quran";
import { BookCard } from "./book-card";

type Filter = "all" | CategoryId;

/** The library home: only books that are available on this site; sections still empty are shown as "coming soon". */
export function LibraryHub({ locale }: { locale: string }) {
  const t = useTranslations("library");
  const isEn = locale === "en";
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const num = (n: number) => (isEn ? String(n) : toArabicIndic(n));

  const books = useMemo(() => availableBooks(), []);
  const filled = useMemo(() => categories.filter((c) => availableOf(c.id).length > 0), []);
  const soon = useMemo(() => categories.filter((c) => availableOf(c.id).length === 0), []);
  const indexed = useMemo(() => books.map((b) => ({ book: b, ar: normalizeQuery(`${b.ar} ${b.authorAr}`), en: `${b.en} ${b.authorEn}`.toLowerCase() })), [books]);

  const results = useMemo(() => {
    const nq = normalizeQuery(q);
    const lq = q.trim().toLowerCase();
    return indexed
      .filter(({ book, ar, en }) => {
        if (filter !== "all" && book.category !== filter) return false;
        if (!q.trim()) return true;
        return (nq.length > 0 && ar.includes(nq)) || (lq.length > 1 && en.includes(lq));
      })
      .map((x) => x.book);
  }, [indexed, q, filter]);

  const grouped = filter === "all" && !q.trim();

  const chip = (id: Filter, label: string) => (
    <button
      key={id}
      type="button"
      aria-pressed={filter === id}
      onClick={() => setFilter(id)}
      className={cn(
        "shrink-0 rounded-full border px-4 py-2 text-sm transition-colors",
        filter === id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-surface text-ink hover:border-primary/40",
      )}
    >
      {label}
    </button>
  );

  return (
    <Container className="py-8 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <div className="relative">
          <Search aria-hidden="true" className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label={t("searchLabel")}
            placeholder={t("searchPlaceholder")}
            maxLength={80}
            className="w-full rounded-xl border border-border bg-surface py-4 ps-12 pe-12 text-ink shadow-sm placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          {q && (
            <button type="button" onClick={() => setQ("")} aria-label="Clear" className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-ink-muted hover:bg-primary-subtle hover:text-primary">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <p className="mt-3 text-center text-sm text-ink-muted">{t("stats", { books: num(books.length) })}</p>
      </div>

      <div role="group" aria-label={t("allCategories")} className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
        {chip("all", t("allCategories"))}
        {filled.map((c) => chip(c.id, isEn ? c.en : c.ar))}
      </div>

      {results.length === 0 ? (
        <p className="py-16 text-center text-ink-muted">{t("noBooks")}</p>
      ) : grouped ? (
        <div className="mt-8 space-y-12">
          {filled.map((c) => {
            const list = results.filter((b) => b.category === c.id);
            return (
              <section key={c.id} aria-labelledby={`cat-${c.id}`}>
                <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <h2 id={`cat-${c.id}`} className="font-display text-2xl text-ink">
                      <Link href={`/library/${c.id}`} className="hover:text-primary">
                        {isEn ? c.en : c.ar}
                      </Link>
                    </h2>
                    <p className="text-sm text-ink-muted">{isEn ? c.descEn : c.descAr}</p>
                  </div>
                  <span className="text-sm text-ink-muted">{t("booksCount", { count: num(list.length) })}</span>
                </div>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((b) => (
                    <li key={b.id} className="min-w-0">
                      <BookCard book={b} locale={locale} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}

          {soon.length > 0 && (
            <section aria-labelledby="cat-soon">
              <h2 id="cat-soon" className="font-display mb-4 text-2xl text-ink">
                {t("comingSoonSections")}
              </h2>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {soon.map((c) => (
                  <li key={c.id} className="min-w-0">
                    <Link href={`/library/${c.id}`} className="flex h-full flex-col gap-2 rounded-2xl border border-dashed border-border bg-surface p-4 transition-colors hover:border-primary/40">
                      <span className="inline-flex w-fit rounded-full bg-primary-subtle px-2.5 py-1 text-xs font-medium text-primary">{t("comingSoon")}</span>
                      <span className="font-display text-lg text-ink">{isEn ? c.en : c.ar}</span>
                      <span className="text-sm text-ink-muted">{isEn ? c.descEn : c.descAr}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {results.map((b) => (
            <li key={b.id} className="min-w-0">
              <BookCard book={b} locale={locale} />
            </li>
          ))}
        </ul>
      )}

      <p className="mx-auto mt-12 max-w-3xl text-center text-xs leading-relaxed text-ink-muted">{t("legal")}</p>
    </Container>
  );
}
