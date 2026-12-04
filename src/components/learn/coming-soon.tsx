import { getTranslations } from "next-intl/server";
import { Hourglass } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { tx, type Topic } from "@/lib/learn/types";
import styles from "./learn.module.css";

export async function ComingSoon({ topic, locale }: { topic: Topic; locale: string }) {
  const t = await getTranslations({ locale, namespace: "learn" });
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className={`${styles.floatY} mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-primary-subtle text-primary-deep`}>
        <Hourglass className="h-10 w-10" aria-hidden="true" />
      </div>
      <h2 className="font-display text-3xl text-ink">{t("comingTitle")}</h2>
      <p className="mx-auto mt-3 max-w-lg leading-loose text-ink-muted">{t("comingBody")}</p>

      {topic.outline && (
        <div className="mt-8 rounded-3xl border border-border bg-surface p-6 text-start">
          <h3 className="mb-3 font-display text-lg text-ink">{t("plannedTopics")}</h3>
          <ul className="grid gap-2">
            {topic.outline.map((o, i) => (
              <li key={i} className={`${styles.fadeUp} flex items-center gap-3 text-ink`} style={{ ["--d" as string]: `${i * 90}ms` }}>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-subtle text-xs font-bold text-primary-deep">{i + 1}</span>
                {tx(o, locale)}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/learn/wudu" className="rounded-full bg-primary-deep px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90">
          {t("meanwhileWudu")}
        </Link>
        <Link href="/learn/prayer" className="rounded-full border border-primary px-6 py-2.5 text-sm font-semibold text-primary-deep hover:bg-primary-subtle">
          {t("meanwhilePrayer")}
        </Link>
      </div>
    </div>
  );
}
