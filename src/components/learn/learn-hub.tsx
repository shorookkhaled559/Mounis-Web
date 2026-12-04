import { getTranslations } from "next-intl/server";
import { Lock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { TOPICS } from "@/lib/learn/topics";
import { tx } from "@/lib/learn/types";
import { Container } from "@/components/ui/container";
import { ProgressSummary } from "./progress-summary";
import { TopicIcon } from "./topic-icon";
import styles from "./learn.module.css";

// floating geometric stars in the hero
const STARS = [
  { x: "8%", y: "18%", s: 44, d: "0s" },
  { x: "84%", y: "12%", s: 64, d: "1.2s" },
  { x: "72%", y: "68%", s: 36, d: "2.4s" },
  { x: "20%", y: "72%", s: 52, d: "0.6s" },
  { x: "48%", y: "6%", s: 28, d: "1.8s" },
];

function Star8({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
      <path d="M50 4l12 26 28-10-10 28 26 12-26 12 10 28-28-10-12 26-12-26-28 10 10-28L2 60l26-12L18 20l28 10z" />
    </svg>
  );
}

export async function LearnHub({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "learn" });

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-[#287a38] via-[#4f9d2f] to-[#91c83a] py-14 text-white sm:py-20">
        {STARS.map((s, i) => (
          <span key={i} className={`${styles.floatY} pointer-events-none absolute text-white/25`} style={{ left: s.x, top: s.y, ["--d" as string]: s.d }}>
            <Star8 size={s.s} />
          </span>
        ))}
        <span className={`${styles.spinSlow} pointer-events-none absolute -bottom-24 -end-24 text-white/10`}>
          <Star8 size={360} />
        </span>
        <Container className="relative">
          <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
            <div className={styles.fadeUp}>
              <p className="mb-3 inline-block rounded-full bg-white/20 px-4 py-1 text-sm">{t("badge")}</p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl">{t("hubTitle")}</h1>
              <p className="mt-4 max-w-xl text-lg text-white/90">{t("hubSubtitle")}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/learn/wudu" className="rounded-full bg-white px-6 py-2.5 text-sm font-bold text-[#287a38] shadow-lg transition-transform hover:-translate-y-0.5 active:scale-95">
                  {t("startLearning")}
                </Link>
                <Link href="/learn/paths" className="rounded-full border border-white/60 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/15">
                  {t("seePath")}
                </Link>
              </div>
            </div>
            <div className={styles.fadeUp} style={{ ["--d" as string]: "150ms" }}>
              <ProgressSummary />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TOPICS.map((topic, i) => (
              <Link
                key={topic.slug}
                href={`/learn/${topic.slug}`}
                style={{ ["--d" as string]: `${i * 70}ms` }}
                className={`${styles.card} ${styles.fadeUp} group relative flex flex-col gap-3 overflow-hidden rounded-3xl border border-border bg-surface p-6`}
              >
                <span className={`${styles.cardIcon} flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-subtle text-primary-deep`}>
                  <TopicIcon icon={topic.icon} />
                </span>
                <h2 className="font-display text-xl leading-snug text-ink">{tx(topic.title, locale)}</h2>
                <p className="text-sm leading-relaxed text-ink-muted">{tx(topic.blurb, locale)}</p>
                <span className={`mt-auto inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${topic.status === "ready" ? "bg-primary-subtle text-primary-deep" : "bg-surface-raised text-ink-muted"}`}>
                  {topic.status === "ready" ? t("available") : (
                    <>
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      {t("soon")}
                    </>
                  )}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
