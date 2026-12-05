"use client";

import type { CSSProperties } from "react";
import { useLocale } from "next-intl";
import type { NoonRule, TajweedStep } from "@/lib/learn/tajweed";
import styles from "./learn.module.css";

const INK = "var(--primary-deep)";
const GOLD = "#e0b53d";
const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

const RULES: Record<NoonRule, { ar: string; en: string }> = {
  izhar: { ar: "إظهار", en: "Izhar" },
  idgham: { ar: "إدغام", en: "Idgham" },
  iqlab: { ar: "إقلاب", en: "Iqlab" },
  ikhfa: { ar: "إخفاء", en: "Ikhfa" },
};

const REGIONS = [
  { ar: "الجوف", en: "Empty space", l: "ا و ي" },
  { ar: "الحلق", en: "Throat", l: "ء هـ ع ح غ خ" },
  { ar: "اللسان", en: "Tongue", l: "…" },
  { ar: "الشفتان", en: "Lips", l: "ب م و ف" },
  { ar: "الخيشوم", en: "Nasal cavity", l: "غنة" },
];

const THROAT = [
  { ar: "أقصى الحلق", en: "Deepest", l: "ء  هـ" },
  { ar: "وسط الحلق", en: "Middle", l: "ع  ح" },
  { ar: "أدنى الحلق", en: "Nearest", l: "غ  خ" },
];

function Beats({ y, lit, soft = 0, base = 0 }: { y: number; lit: number; soft?: number; base?: number }) {
  return (
    <g>
      {Array.from({ length: 6 }, (_, i) => {
        const on = i < lit;
        const maybe = !on && i < lit + soft;
        return (
          <g key={i} className={on || maybe ? styles.pop : undefined} style={on || maybe ? delay(base + i * 180) : undefined}>
            <rect
              x={20 + i * 24}
              y={y}
              width="20"
              height="16"
              rx="4"
              fill={on ? "var(--primary)" : maybe ? "var(--primary-subtle)" : "var(--primary-subtle)"}
              stroke={on ? "none" : maybe ? "var(--primary)" : "var(--border)"}
              strokeDasharray={maybe ? "3 2" : undefined}
              opacity={on || maybe ? 1 : 0.6}
            />
          </g>
        );
      })}
    </g>
  );
}

function Noon({ step, label }: { step: TajweedStep; label: (ar: string, en: string) => string }) {
  const rule = step.rule;
  if (!rule) {
    return (
      <g>
        {(Object.keys(RULES) as NoonRule[]).map((k, i) => {
          const x = i % 2 === 0 ? 112 : 18;
          const y = i < 2 ? 22 : 88;
          return (
            <g key={k} className={styles.pop} style={delay(200 + i * 300)}>
              <rect x={x} y={y} width="82" height="52" rx="14" fill="var(--primary-subtle)" stroke={INK} strokeWidth="2" />
              <text x={x + 41} y={y + 32} textAnchor="middle" fontSize="15" fontWeight="700" fill={INK}>{label(RULES[k].ar, RULES[k].en)}</text>
            </g>
          );
        })}
        <circle cx="106" cy="85" r="15" fill="var(--primary)" />
        <text x="106" y="92" textAnchor="middle" fontSize="19" fontWeight="700" fill="#fff">نْ</text>
      </g>
    );
  }
  const letters = step.letters ?? [];
  const perRow = 8;
  const rowCount = Math.ceil(letters.length / perRow);
  return (
    <g>
      <text x="106" y="18" textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>{label(RULES[rule].ar, RULES[rule].en)}</text>
      {/* the next letter sits on the left, the noon on the right (Arabic reads right to left) */}
      <g className={rule === "idgham" || rule === "iqlab" ? styles.glow : undefined}>
        <rect x="42" y="32" width="48" height="44" rx="12" fill="var(--primary-subtle)" stroke={INK} strokeWidth="2" />
        <text x="66" y="63" textAnchor="middle" fontSize="24" fontWeight="700" fill={INK}>{step.next}</text>
      </g>
      <g className={rule === "idgham" ? styles.mergeL : rule === "ikhfa" ? styles.halfway : undefined}>
        <rect x="122" y="32" width="48" height="44" rx="12" fill="var(--primary)" />
        {rule === "iqlab" ? (
          <>
            <text className={styles.fadeOutL} x="146" y="63" textAnchor="middle" fontSize="24" fontWeight="700" fill="#fff">نْ</text>
            <text className={styles.fadeInL} x="146" y="63" textAnchor="middle" fontSize="24" fontWeight="700" fill="#fff">مْ</text>
          </>
        ) : (
          <text x="146" y="63" textAnchor="middle" fontSize="24" fontWeight="700" fill="#fff">نْ</text>
        )}
      </g>
      <text x="106" y="100" textAnchor="middle" fontSize="16" fontWeight="700" fill={INK}>{step.word}</text>
      {letters.map((l, i) => {
        const row = Math.floor(i / perRow);
        const inRow = Math.min(perRow, letters.length - row * perRow);
        const col = i % perRow;
        const x = 106 + ((inRow - 1) / 2 - col) * 24;
        const y = 122 + row * 24 - ((rowCount - 1) * 12);
        return (
          <g key={l} className={styles.pop} style={delay(250 + i * 90)}>
            <circle cx={x} cy={y + 8} r="10" fill="var(--primary-subtle)" stroke={rule === "izhar" ? GOLD : INK} strokeWidth="1.5" />
            <text x={x} y={y + 13} textAnchor="middle" fontSize="12" fontWeight="700" fill={INK}>{l}</text>
          </g>
        );
      })}
    </g>
  );
}

export function TajweedStage({ step }: { step: TajweedStep }) {
  const isArabic = useLocale() === "ar";
  const label = (ar: string, en: string) => (isArabic ? ar : en);
  const scene = step.scene;

  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg viewBox="0 0 212 170" className="h-full max-h-[17rem] w-full" style={{ direction: "ltr" }} role="img" aria-label={scene}>
        {scene === "intro" && (
          <g>
            <text x="106" y="40" textAnchor="middle" fontSize="26" fontWeight="700" fill={INK}>{label("رَتِّلِ", "Recite")}</text>
            {Array.from({ length: 11 }, (_, i) => {
              const h = 40 + ((i * 37) % 5) * 12;
              return <rect key={i} className={styles.eq} style={delay(i * 110)} x={26 + i * 15} y={140 - h} width="9" height={h} rx="4.5" fill={i % 2 ? "var(--primary)" : GOLD} />;
            })}
          </g>
        )}

        {scene === "makharij" && (
          <g>
            {REGIONS.map((r, i) => (
              <g key={r.en} className={styles.pop} style={delay(150 + i * 280)}>
                <rect x="14" y={8 + i * 32} width="184" height="26" rx="13" fill="var(--primary-subtle)" stroke={INK} strokeWidth="1.5" />
                <circle cx="190" cy={21 + i * 32} r="9" fill="var(--primary)" />
                <text x="190" y={25 + i * 32} textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">{i + 1}</text>
                <text x="174" y={25 + i * 32} textAnchor="end" fontSize="12" fontWeight="700" fill={INK}>{label(r.ar, r.en)}</text>
                <text x="26" y={25 + i * 32} fontSize="11" fill={INK} opacity="0.8">{r.l}</text>
              </g>
            ))}
          </g>
        )}

        {scene === "throat" && (
          <g>
            <rect x="74" y="12" width="64" height="146" rx="26" fill="none" stroke={INK} strokeWidth="2" opacity="0.35" />
            {THROAT.map((t, i) => (
              <g key={t.en} className={styles.pop} style={delay(200 + i * 450)}>
                <rect x="82" y={22 + i * 46} width="48" height="36" rx="12" fill={i === 0 ? "var(--primary)" : "var(--primary-subtle)"} stroke={INK} strokeWidth="1.5" />
                <text x="106" y={46 + i * 46} textAnchor="middle" fontSize="15" fontWeight="700" fill={i === 0 ? "#fff" : INK}>{t.l}</text>
                <text x="196" y={44 + i * 46} textAnchor="end" fontSize="11.5" fontWeight="700" fill={INK}>{label(t.ar, t.en)}</text>
              </g>
            ))}
          </g>
        )}

        {scene === "noon" && <Noon step={step} label={label} />}

        {scene === "madd1" && (
          <g>
            <text x="106" y="64" textAnchor="middle" fontSize="38" fontWeight="700" fill={INK}>
              قَ<tspan fill="var(--primary)">ا</tspan>لَ
            </text>
            <Beats y={92} lit={2} base={400} />
            <text x="106" y="136" textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>{label("حركتان", "2 counts")}</text>
          </g>
        )}

        {scene === "madd2" && (
          <g>
            {[
              { ar: "متصل", en: "Muttasil", lit: 4, soft: 1 },
              { ar: "منفصل", en: "Munfasil", lit: 4, soft: 1 },
              { ar: "لازم", en: "Lazim", lit: 6, soft: 0 },
            ].map((r, i) => (
              <g key={r.en}>
                <text x="206" y={46 + i * 44} textAnchor="end" fontSize="11" fontWeight="700" fill={INK}>{label(r.ar, r.en)}</text>
                <Beats y={30 + i * 44} lit={r.lit} soft={r.soft} base={i * 400} />
              </g>
            ))}
            <text x="106" y="162" textAnchor="middle" fontSize="10" fill={INK} opacity="0.8">{label("4 أو 5 · 4 أو 5 · 6", "4 or 5 · 4 or 5 · 6")}</text>
          </g>
        )}
      </svg>
    </div>
  );
}
