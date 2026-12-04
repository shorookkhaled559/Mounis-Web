"use client";

import { BookOpen, Check, Lock, Star, Trophy } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { PATH, isLevelUnlocked, isNodeDone, levelProgress } from "@/lib/learn/path";
import { tx } from "@/lib/learn/types";
import { useLearnProgress } from "./use-learn-progress";
import styles from "./learn.module.css";

export function PathMap() {
  const t = useTranslations("learn");
  const locale = useLocale();
  const { progress } = useLearnProgress();

  return (
    <div className="flex flex-col gap-12">
      {PATH.map((level, li) => {
        const unlocked = isLevelUnlocked(li, progress);
        const lp = levelProgress(level, progress);
        const pct = lp.total === 0 ? 0 : Math.round((lp.done / lp.total) * 100);
        return (
          <section key={level.id} aria-labelledby={`lvl-${level.id}`} className={unlocked ? "" : "opacity-70"}>
            <div className="mb-6 flex flex-wrap items-center gap-4 rounded-3xl border border-border bg-surface p-5">
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${unlocked ? "bg-primary-deep text-primary-foreground" : "bg-surface-raised text-ink-muted"}`}>
                {unlocked ? <Star className="h-6 w-6" aria-hidden="true" /> : <Lock className="h-6 w-6" aria-hidden="true" />}
              </span>
              <div className="min-w-0 flex-1">
                <h2 id={`lvl-${level.id}`} className="font-display text-2xl text-ink">
                  {t("levelN", { n: li + 1 })}: {tx(level.title, locale)}
                </h2>
                <p className="text-sm text-ink-muted">{unlocked ? tx(level.blurb, locale) : t("levelLocked")}</p>
              </div>
              {lp.total > 0 && (
                <div className="w-full sm:w-48">
                  <p className="mb-1 text-xs text-ink-muted">{t("pathProgress", { d: lp.done, t: lp.total })}</p>
                  <div className="h-2 overflow-hidden rounded-full bg-border">
                    <div className="h-full rounded-full bg-primary transition-all duration-700" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )}
            </div>

            <ol className="relative mx-auto flex max-w-md flex-col gap-6 py-2">
              {/* the road */}
              <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path d="M50 0 L50 100" stroke="var(--border)" strokeWidth="1.2" strokeDasharray="2 2" fill="none" vectorEffect="non-scaling-stroke" />
              </svg>
              {level.nodes.map((node, ni) => {
                const done = isNodeDone(node, progress);
                const soon = node.kind === "soon";
                const locked = !unlocked && !soon ? true : false;
                const offset = ni % 2 === 0 ? "me-auto" : "ms-auto";
                const Icon = soon || locked ? Lock : done ? Check : node.kind === "quiz" ? Trophy : BookOpen;
                const state = soon ? "soon" : locked ? "locked" : done ? "done" : "open";
                const circle =
                  state === "done"
                    ? "bg-primary-deep text-primary-foreground"
                    : state === "open"
                      ? `bg-primary text-primary-foreground ${styles.pulseRing}`
                      : "bg-surface-raised text-ink-muted border-2 border-dashed border-border";
                const body = (
                  <div className={`${styles.fadeUp} relative z-10 flex w-[85%] items-center gap-3 rounded-2xl border border-border bg-surface p-3 shadow-sm ${offset}`} style={{ ["--d" as string]: `${(li * 3 + ni) * 80}ms` }}>
                    <span className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full ${circle}`}>
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-lg leading-tight text-ink">{tx(node.title, locale)}</p>
                      <p className="text-xs text-ink-muted">
                        {state === "done" ? t("completed") : state === "open" ? t("startNow") : state === "soon" ? t("soon") : t("levelLocked")}
                      </p>
                    </div>
                  </div>
                );
                return (
                  <li key={node.id} className="flex">
                    {state === "open" || state === "done" ? (
                      <Link href={`/learn/${node.topic}`} className="contents">
                        {body}
                      </Link>
                    ) : (
                      body
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
