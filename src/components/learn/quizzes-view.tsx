"use client";

import { useState } from "react";
import { Star, Play } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { QUIZZES } from "@/lib/learn/quizzes";
import { quizPoints, starsFor } from "@/lib/learn/progress";
import { tx } from "@/lib/learn/types";
import { QuizRunner } from "./quiz-runner";
import { useLearnProgress } from "./use-learn-progress";
import styles from "./learn.module.css";

export function QuizzesView({ initialId }: { initialId?: string }) {
  const t = useTranslations("learn");
  const locale = useLocale();
  const { progress } = useLearnProgress();
  const [activeId, setActiveId] = useState<string | null>(QUIZZES.some((q) => q.id === initialId) ? initialId! : null);
  const active = QUIZZES.find((q) => q.id === activeId);

  if (active) return <QuizRunner key={active.id} quiz={active} onExit={() => setActiveId(null)} />;

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {QUIZZES.map((quiz, idx) => {
        const best = progress.quizzes[quiz.id];
        const stars = best === undefined ? 0 : starsFor(best, quiz.questions.length);
        return (
          <button
            key={quiz.id}
            type="button"
            onClick={() => setActiveId(quiz.id)}
            style={{ ["--d" as string]: `${idx * 90}ms` }}
            className={`${styles.card} ${styles.fadeUp} flex flex-col gap-3 rounded-3xl border border-border bg-surface p-6 text-start`}
          >
            <span className={`${styles.cardIcon} flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-subtle text-primary-deep`}>
              <Play className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="font-display text-xl text-ink">{tx(quiz.title, locale)}</h2>
            <p className="text-sm text-ink-muted">{tx(quiz.intro, locale)}</p>
            <div className="mt-auto flex items-center justify-between pt-2 text-sm">
              <span className="text-ink-muted">
                {t("questionsCount", { n: quiz.questions.length })} · {t("upTo", { n: quizPoints(quiz.id, quiz.questions.length) })}
              </span>
              <span className="flex gap-0.5" aria-label={t("stars", { n: stars })}>
                {[0, 1, 2].map((s) => (
                  <Star key={s} className={`h-4 w-4 ${s < stars ? "fill-amber-400 text-amber-500" : "text-border"}`} aria-hidden="true" />
                ))}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
