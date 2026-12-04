"use client";

import { Trophy } from "lucide-react";
import { useTranslations } from "next-intl";
import { rankOf, totalPoints } from "@/lib/learn/progress";
import { useLearnProgress } from "./use-learn-progress";

export function ProgressSummary({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("learn");
  const { progress } = useLearnProgress();
  const points = totalPoints(progress);
  const rank = rankOf(points);

  return (
    <div className={`rounded-3xl border border-white/25 bg-white/15 text-white backdrop-blur ${compact ? "p-4" : "p-5"}`}>
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/25">
          <Trophy className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-white/80">{t("yourProgress")}</p>
          <p className="font-display text-xl">{t(`rank.${rank.key}`)}</p>
        </div>
        <p className="font-display text-3xl tabular-nums" dir="ltr">
          {points}
          <span className="ms-1 text-sm text-white/80">{t("pointsShort")}</span>
        </p>
      </div>
      <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/25" role="progressbar" aria-valuenow={rank.pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-white transition-all duration-700" style={{ width: `${rank.pct}%` }} />
      </div>
      <p className="mt-1.5 text-xs text-white/80">
        {rank.next === null ? t("topRank") : t("nextRank", { n: rank.next })}
      </p>
    </div>
  );
}
