"use client";

import { useEffect, useState } from "react";
import { Check, X, RotateCcw, Star, ArrowRight, ArrowLeft } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { quizPoints, starsFor } from "@/lib/learn/progress";
import type { Quiz } from "@/lib/learn/quizzes";
import { tx } from "@/lib/learn/types";
import { Confetti } from "./confetti";
import { useLearnProgress } from "./use-learn-progress";
import styles from "./learn.module.css";

function CountUp({ to }: { to: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || to === 0) {
      const id = setTimeout(() => setV(to), 0);
      return () => clearTimeout(id);
    }
    const start = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 900);
      setV(Math.round(to * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <span className={styles.countUp}>{v}</span>;
}

export function QuizRunner({ quiz, onExit }: { quiz: Quiz; onExit: () => void }) {
  const t = useTranslations("learn");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { progress, recordQuiz } = useLearnProgress();

  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const [streak, setStreak] = useState(0);

  const total = quiz.questions.length;
  const q = quiz.questions[i];
  const answered = picked !== null;
  const isRight = answered && picked === q.answer;
  const NextIcon = isArabic ? ArrowLeft : ArrowRight;

  const choose = (idx: number) => {
    if (answered) return;
    setPicked(idx);
    if (idx === q.answer) {
      setCorrect((c) => c + 1);
      setStreak((s) => s + 1);
    } else {
      setStreak(0);
    }
  };

  const next = () => {
    if (i + 1 < total) {
      setI(i + 1);
      setPicked(null);
    } else {
      recordQuiz(quiz.id, correct);
      setDone(true);
    }
  };

  const restart = () => {
    setI(0);
    setPicked(null);
    setCorrect(0);
    setStreak(0);
    setDone(false);
  };

  if (done) {
    const stars = starsFor(correct, total);
    const best = progress.quizzes[quiz.id] ?? correct;
    const perfect = correct === total;
    return (
      <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-8 text-center">
        {stars >= 2 && <Confetti count={56} />}
        <div className="mb-4 flex justify-center gap-2" aria-label={t("stars", { n: stars })}>
          {[0, 1, 2].map((s) => (
            <Star
              key={s}
              className={`${styles.pop} h-12 w-12 ${s < stars ? "fill-amber-400 text-amber-500" : "text-border"}`}
              style={{ animationDelay: `${s * 220}ms` }}
              aria-hidden="true"
            />
          ))}
        </div>
        <h2 className="font-display text-3xl text-ink">{t("yourScore")}</h2>
        <p className="my-3 font-display text-6xl text-primary-deep" dir="ltr">
          <CountUp to={correct} /> <span className="text-3xl text-ink-muted">/ {total}</span>
        </p>
        <p className="text-ink-muted">
          {perfect ? t("perfect", { n: quizPoints(quiz.id, total) }) : t("quizPoints", { n: quizPoints(quiz.id, correct) })}
        </p>
        <p className="mt-1 text-sm text-ink-muted">{t("bestScore", { c: best, t: total })}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={restart} className="inline-flex items-center gap-1.5 rounded-full bg-primary-deep px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {t("retry")}
          </button>
          <button type="button" onClick={onExit} className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-ink hover:bg-primary-subtle">
            {t("backToQuizzes")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8">
      {answered && isRight && streak >= 3 && <Confetti count={24} />}

      <div className="mb-5 flex items-center justify-between text-sm text-ink-muted">
        <span>{t("questionOf", { n: i + 1, total })}</span>
        {streak >= 2 && <span className={`${styles.pop} rounded-full bg-amber-100 px-3 py-0.5 text-xs font-bold text-amber-700`}>{t("streak", { n: streak })}</span>}
      </div>
      <div className="mb-6 h-2 overflow-hidden rounded-full bg-border" role="progressbar" aria-valuenow={i + (answered ? 1 : 0)} aria-valuemin={0} aria-valuemax={total}>
        <div className={`${styles.shimmer} h-full rounded-full bg-gradient-to-r from-primary via-primary-light to-primary transition-all duration-500`} style={{ width: `${((i + (answered ? 1 : 0)) / total) * 100}%` }} />
      </div>

      <div key={q.id} className={styles.fadeUp}>
        <h2 className="mb-5 font-display text-2xl leading-relaxed text-ink">{tx(q.q, locale)}</h2>
        <div className="grid gap-3">
          {q.options.map((opt, idx) => {
            const isPicked = picked === idx;
            const isAnswer = idx === q.answer;
            let cls = "border-border bg-surface hover:border-primary/60 hover:bg-primary-subtle/50";
            if (answered && isAnswer) cls = "border-green-600 bg-green-50 text-green-900 dark:bg-green-950/40 dark:text-green-100";
            else if (answered && isPicked) cls = "border-red-500 bg-red-50 text-red-900 dark:bg-red-950/40 dark:text-red-100";
            else if (answered) cls = "border-border bg-surface opacity-60";
            return (
              <button
                key={idx}
                type="button"
                disabled={answered}
                onClick={() => choose(idx)}
                style={{ ["--hx" as string]: isArabic ? "4px" : "-4px" }}
                className={`${styles.optionBtn} ${answered && isPicked && !isAnswer ? styles.shake : ""} flex items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-start text-base ${cls}`}
              >
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-surface-raised text-sm font-bold text-ink">
                  {answered && isAnswer ? <Check className="h-4 w-4 text-green-700" aria-hidden="true" /> : answered && isPicked ? <X className="h-4 w-4 text-red-600" aria-hidden="true" /> : (isArabic ? ["أ", "ب", "ج", "د"] : ["A", "B", "C", "D"])[idx]}
                </span>
                <span>{tx(opt, locale)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {answered && (
        <div className={`${styles.pop} mt-5 rounded-2xl p-4 ${isRight ? "bg-green-50 text-green-900 dark:bg-green-950/40 dark:text-green-100" : "bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-100"}`} role="status">
          <p className="mb-1 font-bold">{isRight ? t("correct") : t("wrong")}</p>
          <p className="text-sm leading-relaxed">{tx(q.explain, locale)}</p>
        </div>
      )}

      <div className="mt-6 flex justify-end">
        <button
          type="button"
          onClick={next}
          disabled={!answered}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary-deep px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95 disabled:opacity-40"
        >
          {i + 1 < total ? t("nextQuestion") : t("seeResult")}
          <NextIcon className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
