"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { coverTitle } from "@/lib/library/cover";
import type { Book } from "@/lib/library/types";
import { BookCard } from "./book-card";
import { BookCover } from "./book-cover";

/**
 * Rows of books standing on wooden planks. Every row has the same height, so one repeating background
 * draws a full-width plank under each row (even a half-empty last row). Clicking a book opens its details.
 */
const ROW_VARS = {
  "--ch": "calc(var(--cw) * 1.5)",
  "--top": "1.1rem",
  "--plank": "0.85rem",
  "--below": "1.3rem",
  "--row": "calc(var(--top) + var(--ch) + var(--plank) + var(--below))",
} as React.CSSProperties;

const PLANK_BG = `linear-gradient(to bottom,
  transparent 0,
  transparent calc(var(--row) - var(--below) - var(--plank)),
  #c9935f calc(var(--row) - var(--below) - var(--plank)),
  #a56f42 calc(var(--row) - var(--below) - var(--plank) + 2px),
  #7a4d2a calc(var(--row) - var(--below)),
  rgba(0,0,0,0.25) calc(var(--row) - var(--below)),
  transparent calc(var(--row) - var(--below) + 0.9rem),
  transparent var(--row))`;

export function BookShelf({ books, locale, label }: { books: Book[]; locale: string; label?: string }) {
  const t = useTranslations("library");
  const [selected, setSelected] = useState<Book | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  // a shelf with only a few books is a small cabinet, not a wide empty one
  const few = books.length <= 4;

  useEffect(() => {
    const d = dialog.current;
    if (selected && d && !d.open) d.showModal();
  }, [selected]);

  return (
    <>
      <div className={cn("max-w-full rounded-2xl border border-amber-900/15 bg-amber-50/70 px-2 shadow-inner sm:px-4 dark:border-white/10 dark:bg-stone-900/50", few && "w-fit")}>
        <ul
          aria-label={label}
          className="grid [--cw:6.25rem] sm:[--cw:7.75rem] lg:[--cw:8.5rem]"
          style={{
            ...ROW_VARS,
            gridTemplateColumns: few ? `repeat(${books.length}, calc(var(--cw) + 0.75rem))` : "repeat(auto-fill, minmax(calc(var(--cw) + 0.75rem), 1fr))",
            backgroundImage: PLANK_BG,
            backgroundSize: "100% var(--row)",
            backgroundRepeat: "repeat-y",
          }}
        >
          {books.map((b) => (
            <li key={b.id} className="flex justify-center" style={{ height: "var(--row)", paddingTop: "var(--top)" }}>
              <button
                type="button"
                onClick={() => setSelected(b)}
                aria-label={`${locale === "en" ? b.en : b.ar} — ${locale === "en" ? b.authorEn : b.authorAr}`}
                className="block h-fit rounded-[3px] outline-none transition-transform duration-200 hover:-translate-y-2 focus-visible:-translate-y-2 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
              >
                <BookCover book={b} locale={locale} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setSelected(null)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        aria-label={selected ? coverTitle(selected, locale) : undefined}
        className={cn("m-auto w-[min(92vw,44rem)] rounded-2xl border border-border bg-background p-0 text-ink shadow-2xl backdrop:bg-black/55")}
      >
        {selected && (
          <div className="relative p-4 sm:p-6">
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label={t("closeDialog")}
              className="absolute end-3 top-3 z-10 rounded-full p-2 text-ink-muted transition-colors hover:bg-primary-subtle hover:text-primary"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex flex-col items-center gap-5 pt-4 sm:flex-row sm:items-start sm:pt-0">
              <div className="shrink-0 [--cw:9rem]">
                <BookCover book={selected} locale={locale} />
              </div>
              <div className="min-w-0 flex-1 self-stretch">
                <BookCard book={selected} locale={locale} />
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
