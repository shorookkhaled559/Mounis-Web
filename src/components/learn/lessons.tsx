"use client";

import { useLocale, useTranslations } from "next-intl";
import { AlertTriangle } from "lucide-react";
import { AQEEDAH_SOURCE, AQEEDAH_STEPS } from "@/lib/learn/aqeedah";
import { TAJWEED_SOURCE, TAJWEED_STEPS } from "@/lib/learn/tajweed";
import { PRAYER_SOURCE, PRAYER_STEPS, RAKAAT } from "@/lib/learn/prayer";
import { WUDU_BREAKERS, WUDU_BREAKERS_NOTE, WUDU_SOURCE, WUDU_STEPS, WUDU_VERSE } from "@/lib/learn/wudu";
import { tx } from "@/lib/learn/types";
import { AqeedahStage } from "./aqeedah-scene";
import { TajweedStage } from "./tajweed-scene";
import { LessonPlayer } from "./lesson-player";
import { PrayerFigure } from "./prayer-figure";
import { WuduStage } from "./wudu-scene";
import styles from "./learn.module.css";

export function WuduLesson() {
  const t = useTranslations("learn");
  const locale = useLocale();
  return (
    <div className="flex flex-col gap-8">
      <blockquote className="rounded-3xl border border-primary/30 bg-primary-subtle/50 p-5 text-center font-display text-lg leading-loose text-ink">
        {tx(WUDU_VERSE, locale)}
      </blockquote>

      <LessonPlayer
        lessonId="wudu"
        steps={WUDU_STEPS}
        quizHref="/learn/quizzes"
        renderStage={(i) => <WuduStage scene={WUDU_STEPS[i].scene} repeat={WUDU_STEPS[i].repeat} />}
      />

      <section className="rounded-3xl border border-border bg-surface p-6">
        <h2 className="mb-3 flex items-center gap-2 font-display text-xl text-ink">
          <AlertTriangle className="h-5 w-5 text-amber-600" aria-hidden="true" />
          {t("wuduBreakers")}
        </h2>
        <ul className="grid gap-2">
          {WUDU_BREAKERS.map((b, i) => (
            <li key={i} className="flex gap-2 text-ink">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" aria-hidden="true" />
              {tx(b, locale)}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-ink-muted">{tx(WUDU_BREAKERS_NOTE, locale)}</p>
      </section>

      <p className="text-sm text-ink-muted">{tx(WUDU_SOURCE, locale)}</p>
    </div>
  );
}

export function PrayerLesson() {
  const t = useTranslations("learn");
  const locale = useLocale();
  return (
    <div className="flex flex-col gap-8">
      <LessonPlayer
        lessonId="prayer"
        steps={PRAYER_STEPS}
        quizHref="/learn/quizzes"
        renderStage={(i) => <PrayerFigure pose={PRAYER_STEPS[i].pose} qiblaLabel={t("qibla")} />}
      />

      <section className="rounded-3xl border border-border bg-surface p-6">
        <h2 className="mb-4 font-display text-xl text-ink">{t("rakaatTitle")}</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {RAKAAT.map((r, i) => (
            <div key={r.id} className={`${styles.fadeUp} flex flex-col items-center gap-2 rounded-2xl bg-surface-raised p-4`} style={{ ["--d" as string]: `${i * 80}ms` }}>
              <span className="font-display text-lg text-ink">{tx(r.name, locale)}</span>
              <span className="flex gap-1" aria-hidden="true">
                {Array.from({ length: r.count }, (_, k) => (
                  <span key={k} className={`${styles.pop} h-3 w-3 rounded-full bg-primary`} style={{ animationDelay: `${300 + k * 120}ms` }} />
                ))}
              </span>
              <span className="text-sm text-ink-muted">{r.count === 2 ? t("rakaatTwo") : t("rakaatCount", { n: r.count })}</span>
            </div>
          ))}
        </div>
      </section>

      <p className="text-sm text-ink-muted">{tx(PRAYER_SOURCE, locale)}</p>
    </div>
  );
}

export function AqeedahLesson() {
  const locale = useLocale();
  return (
    <div className="flex flex-col gap-8">
      <LessonPlayer
        lessonId="aqeedah"
        steps={AQEEDAH_STEPS}
        quizHref="/learn/quizzes"
        renderStage={(i) => <AqeedahStage scene={AQEEDAH_STEPS[i].scene} />}
      />
      <p className="text-sm text-ink-muted">{tx(AQEEDAH_SOURCE, locale)}</p>
    </div>
  );
}

export function TajweedLesson() {
  const locale = useLocale();
  return (
    <div className="flex flex-col gap-8">
      <LessonPlayer
        lessonId="tajweed"
        steps={TAJWEED_STEPS}
        quizHref="/learn/quizzes"
        renderStage={(i) => <TajweedStage step={TAJWEED_STEPS[i]} />}
      />
      <p className="text-sm text-ink-muted">{tx(TAJWEED_SOURCE, locale)}</p>
    </div>
  );
}
