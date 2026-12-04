"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw, Check, Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LESSON_POINTS } from "@/lib/learn/progress";
import { tx, type L10n } from "@/lib/learn/types";
import { Confetti } from "./confetti";
import { useLearnProgress } from "./use-learn-progress";
import styles from "./learn.module.css";

export interface PlayerStep {
  id: string;
  title: L10n;
  body: L10n;
  say?: L10n;
  note?: L10n;
  repeat?: number;
}

interface LessonPlayerProps {
  lessonId: string;
  steps: PlayerStep[];
  renderStage: (index: number) => ReactNode;
  /** quiz offered at the end */
  quizHref?: string;
}

const AUTOPLAY_MS = 6500;

export function LessonPlayer({ lessonId, steps, renderStage, quizHref }: LessonPlayerProps) {
  const t = useTranslations("learn");
  const locale = useLocale();
  const isArabic = locale === "ar";
  const { progress, completeLesson } = useLearnProgress();

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);
  const alreadyDone = progress.lessons.includes(lessonId);
  const lastIndex = steps.length - 1;
  const step = steps[index];
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // autoplay: advance every few seconds, stop on the last step
  useEffect(() => {
    if (!playing) return;
    if (index >= lastIndex) {
      timer.current = setTimeout(() => setPlaying(false), 0);
    } else {
      timer.current = setTimeout(() => setIndex((i) => i + 1), AUTOPLAY_MS);
    }
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [playing, index, lastIndex]);

  const finish = () => {
    setPlaying(false);
    setFinished(true);
    completeLesson(lessonId);
  };

  const PrevIcon = isArabic ? ChevronRight : ChevronLeft;
  const NextIcon = isArabic ? ChevronLeft : ChevronRight;

  return (
    <div className="relative">
      {finished && <Confetti count={48} />}

      {/* step dots */}
      <ol className="mb-5 flex items-center gap-1.5 overflow-x-auto pb-1" aria-label={t("stepOf", { n: index + 1, total: steps.length })}>
        {steps.map((s, i) => (
          <li key={s.id} className="flex-1">
            <button
              type="button"
              onClick={() => {
                setIndex(i);
                setFinished(false);
              }}
              aria-label={tx(s.title, locale)}
              aria-current={i === index ? "step" : undefined}
              className="group flex w-full flex-col gap-1.5 text-start"
            >
              <span
                className={`h-1.5 w-full rounded-full transition-all duration-500 ${
                  i < index ? "bg-primary" : i === index ? "bg-primary-deep" : "bg-border group-hover:bg-primary/40"
                }`}
              />
            </button>
          </li>
        ))}
      </ol>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Stage */}
        <div className="relative flex min-h-[18rem] items-center justify-center overflow-hidden rounded-3xl border border-border bg-gradient-to-b from-primary-subtle/70 to-surface p-4 sm:min-h-[22rem]">
          <div key={step.id} className={`${styles.pop} h-full w-full`}>
            {renderStage(index)}
          </div>
        </div>

        {/* Step card */}
        <div key={step.id} className={`${styles.slideIn} flex flex-col gap-4 rounded-3xl border border-border bg-surface p-6`} style={{ ["--from" as string]: isArabic ? "-24px" : "24px" }}>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
              {index + 1}
            </span>
            <div>
              <p className="text-xs text-ink-muted">{t("stepOf", { n: index + 1, total: steps.length })}</p>
              <h2 className="font-display text-2xl text-ink">{tx(step.title, locale)}</h2>
            </div>
          </div>

          <p className="text-base leading-loose text-ink">{tx(step.body, locale)}</p>

          {step.repeat && (
            <p className="inline-flex w-fit items-center gap-2 rounded-full bg-primary-subtle px-3 py-1 text-sm font-medium text-primary-deep">
              {step.repeat === 1 ? t("onceOnly") : t("repeatTimes", { n: step.repeat })}
            </p>
          )}

          {step.say && (
            <div className="rounded-2xl border border-primary/30 bg-primary-subtle/50 p-4">
              <p className="mb-1 text-xs font-semibold text-primary-deep">{t("whatToSay")}</p>
              <p className="font-display text-lg leading-loose text-ink" dir={isArabic || /[؀-ۿ]/.test(tx(step.say, locale)) ? "rtl" : "ltr"}>
                {tx(step.say, locale)}
              </p>
            </div>
          )}

          {step.note && (
            <p className="rounded-xl bg-surface-raised px-3 py-2 text-sm text-ink-muted">
              <span className="font-semibold text-ink">{t("note")}: </span>
              {tx(step.note, locale)}
            </p>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                setIndex((i) => Math.max(0, i - 1));
                setFinished(false);
              }}
              disabled={index === 0}
              className="inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-primary-subtle disabled:opacity-40"
            >
              <PrevIcon className="h-4 w-4" aria-hidden="true" />
              {t("prev")}
            </button>

            {index < lastIndex ? (
              <button
                type="button"
                onClick={() => setIndex((i) => Math.min(lastIndex, i + 1))}
                className="inline-flex items-center gap-1 rounded-full bg-primary-deep px-5 py-2 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95"
              >
                {t("next")}
                <NextIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={finish}
                className={`inline-flex items-center gap-1.5 rounded-full bg-primary-deep px-5 py-2 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90 active:scale-95 ${finished ? "" : styles.pulseRing}`}
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                {t("finish")}
              </button>
            )}

            <button
              type="button"
              onClick={() => (finished ? (setIndex(0), setFinished(false), setPlaying(true)) : setPlaying((p) => !p))}
              className="ms-auto inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-surface-raised hover:text-ink"
            >
              {finished ? <RotateCcw className="h-4 w-4" aria-hidden="true" /> : playing ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
              {finished ? t("replay") : playing ? t("pause") : t("autoplay")}
            </button>
          </div>
        </div>
      </div>

      {finished && (
        <div className={`${styles.pop} mt-6 flex flex-col items-center gap-3 rounded-3xl border border-primary/30 bg-primary-subtle p-6 text-center`} role="status">
          <Sparkles className="h-8 w-8 text-primary-deep" aria-hidden="true" />
          <h3 className="font-display text-2xl text-ink">{t("lessonDone")}</h3>
          <p className="text-ink-muted">
            {alreadyDone ? t("lessonAlready") : t("earned", { n: LESSON_POINTS })}
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {quizHref && (
              <Link href={quizHref} className="rounded-full bg-primary-deep px-5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90">
                {t("takeQuiz")}
              </Link>
            )}
            <Link href="/learn/paths" className="rounded-full border border-primary px-5 py-2 text-sm font-semibold text-primary-deep hover:bg-surface">
              {t("seePath")}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
