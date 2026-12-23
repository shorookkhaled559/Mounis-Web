"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Loader2, Search, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { getSurah } from "@/lib/quran";
import { normalizeQuery } from "@/lib/library/normalize";
import type { TafsirHit } from "@/lib/library/tafsir";
import type { TafsirSearchResponse } from "@/app/api/library/tafsir-search/route";

interface State {
  status: "idle" | "loading" | "done" | "error";
  query: string;
  hits: TafsirHit[];
  truncated: boolean;
}

/** Search box for one tafsir book (calls /api/library/tafsir-search; stale answers are discarded). */
export function TafsirSearch({ book, locale }: { book: string; locale: string }) {
  const t = useTranslations("library");
  const isEn = locale === "en";
  const [q, setQ] = useState("");
  const [state, setState] = useState<State>({ status: "idle", query: "", hits: [], truncated: false });
  const query = q.trim();
  const valid = normalizeQuery(query).length >= 3;

  useEffect(() => {
    if (!valid) return;
    const ctrl = new AbortController();
    const timer = window.setTimeout(async () => {
      setState((s) => ({ ...s, status: "loading" }));
      try {
        const res = await fetch(`/api/library/tafsir-search?book=${encodeURIComponent(book)}&q=${encodeURIComponent(query)}`, { signal: ctrl.signal });
        if (!res.ok) throw new Error(String(res.status));
        const data = (await res.json()) as TafsirSearchResponse;
        setState({ status: "done", query, hits: data.hits, truncated: data.truncated });
      } catch (e) {
        if ((e as { name?: string })?.name === "AbortError") return;
        setState({ status: "error", query, hits: [], truncated: false });
      }
    }, 400);
    return () => {
      window.clearTimeout(timer);
      ctrl.abort();
    };
  }, [query, valid, book]);

  const ready = valid && state.query === query && (state.status === "done" || state.status === "error");

  return (
    <div className="mx-auto max-w-3xl print:hidden">
      <div className="relative">
        <Search aria-hidden="true" className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label={t("tafsirSearchLabel")}
          placeholder={t("tafsirSearchPlaceholder")}
          maxLength={60}
          className="w-full rounded-xl border border-border bg-surface py-4 ps-12 pe-12 text-ink shadow-sm placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        {q && (
          <button type="button" onClick={() => setQ("")} aria-label="Clear" className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-ink-muted hover:bg-primary-subtle hover:text-primary">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      {query.length > 0 && !valid && <p className="mt-2 text-center text-sm text-ink-muted">{t("tafsirMinChars")}</p>}
      {valid && (
        <div className="mt-3 rounded-xl border border-border bg-surface" aria-live="polite">
          {!ready ? (
            <p className="flex items-center gap-2 p-4 text-sm text-ink-muted">
              <Loader2 className="h-4 w-4 animate-spin" />
              {t("tafsirSearching")}
            </p>
          ) : state.status === "error" ? (
            <p className="p-4 text-sm text-red-600 dark:text-red-400">{t("tafsirSearchError")}</p>
          ) : state.hits.length === 0 ? (
            <p className="p-4 text-sm text-ink-muted">{t("tafsirNoResults")}</p>
          ) : (
            <ul className="divide-y divide-border">
              {state.hits.map((h) => {
                const s = getSurah(h.surah);
                const name = s ? (isEn ? s.tr : s.ar) : String(h.surah);
                const href = `/library/tafsir/${book}/${h.surah}${h.part > 1 ? `/${h.part}` : ""}#t-${h.from}`;
                return (
                  <li key={`${h.surah}:${h.from}`}>
                    <Link href={href} className="block p-4 transition-colors hover:bg-primary-subtle">
                      <span className="text-xs font-medium text-primary">
                        {t("surahName", { name })} — {h.from === h.to ? t("ayahSingle", { n: h.from }) : t("ayahRange", { from: h.from, to: h.to })}
                      </span>
                      <span lang="ar" dir="rtl" className="mt-1 line-clamp-3 block text-start text-base leading-loose text-ink">
                        …{h.before}
                        <mark className="rounded bg-primary/20 px-0.5 text-ink">{h.match}</mark>
                        {h.after}…
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
          {ready && state.truncated && <p className="border-t border-border p-3 text-center text-xs text-ink-muted">{t("tafsirMoreResults")}</p>}
        </div>
      )}
    </div>
  );
}
