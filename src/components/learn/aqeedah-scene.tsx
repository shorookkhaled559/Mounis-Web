"use client";

import type { CSSProperties } from "react";
import { useLocale } from "next-intl";
import type { AqeedahScene } from "@/lib/learn/aqeedah";
import styles from "./learn.module.css";

const INK = "var(--primary-deep)";
const GOLD = "#e0b53d";
const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

const BOOKS = [
  { ar: "التوراة", en: "Torah", c: "#7aa7d9" },
  { ar: "الزبور", en: "Zabur", c: "#d98f7a" },
  { ar: "الإنجيل", en: "Injil", c: "#c9a64a" },
  { ar: "الصحف", en: "Scrolls", c: "#8fbd24" },
  { ar: "القرآن", en: "Qur'an", c: "#287a38" },
];

const QADAR = [
  { ar: "العلم", en: "Knowledge" },
  { ar: "الكتابة", en: "Writing" },
  { ar: "المشيئة", en: "Will" },
  { ar: "الخلق", en: "Creation" },
];

function Wing({ flip = false }: { flip?: boolean }) {
  return (
    <g transform={flip ? "translate(212 0) scale(-1 1)" : undefined}>
      <path d="M96 88C70 62 44 56 22 66c14 4 22 12 26 22-12-2-22 2-30 10 16 0 26 4 32 14-8 2-14 8-16 16 22-4 42-12 62-30z" fill="var(--primary-subtle)" stroke={INK} strokeWidth="2" />
      <path d="M92 92C74 80 56 74 38 76M90 98C74 92 60 90 46 94" stroke={INK} strokeWidth="1.4" fill="none" opacity="0.6" />
    </g>
  );
}

export function AqeedahStage({ scene }: { scene: AqeedahScene }) {
  const isArabic = useLocale() === "ar";
  const label = (ar: string, en: string) => (isArabic ? ar : en);

  return (
    <div className="flex h-full w-full items-center justify-center">
      <svg viewBox="0 0 212 170" className="h-full max-h-[17rem] w-full" role="img" aria-label={scene}>
        {scene === "intro" && (
          <g>
            {Array.from({ length: 6 }, (_, i) => {
              const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
              const x = 106 + Math.cos(a) * 56;
              const y = 85 + Math.sin(a) * 56;
              return (
                <g key={i}>
                  <line x1="106" y1="85" x2={x} y2={y} stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
                  <g className={styles.pop} style={delay(250 + i * 280)}>
                    <circle cx={x} cy={y} r="14" fill="var(--primary)" />
                    <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">{i + 1}</text>
                  </g>
                </g>
              );
            })}
            <circle cx="106" cy="85" r="24" fill="var(--primary-subtle)" stroke={INK} strokeWidth="2" />
            <text x="106" y="90" textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>{label("الإيمان", "Faith")}</text>
          </g>
        )}

        {scene === "allah" && (
          <g>
            {[0, 0.8, 1.6].map((d) => (
              <circle key={d} className={styles.ripple} style={{ animationDelay: `${d}s` }} cx="106" cy="85" r="46" fill="none" stroke="var(--primary)" strokeWidth="2" />
            ))}
            <g className={styles.spinSlow} style={{ transformOrigin: "106px 85px" }}>
              <path d="M106 36l11 26 28-10-10 28 26 12-26 12 10 28-28-10-11 26-11-26-28 10 10-28-26-12 26-12-10-28 28 10z" fill="none" stroke={GOLD} strokeWidth="2.5" />
            </g>
            <circle cx="106" cy="85" r="24" fill="var(--primary-subtle)" />
            <text x="106" y="93" textAnchor="middle" fontSize="22" fontWeight="700" fill={INK}>{label("أحد", "One")}</text>
          </g>
        )}

        {scene === "angels" && (
          <g>
            <circle className={styles.glow} cx="106" cy="88" r="30" fill={GOLD} opacity="0.35" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <line key={i} className={styles.glow} style={delay(i * 150)} x1="106" y1="88" x2={106 + Math.cos((i / 8) * 6.283) * 46} y2={88 + Math.sin((i / 8) * 6.283) * 46} stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
            ))}
            <g className={styles.flapL}><Wing /></g>
            <g className={styles.flapR}><Wing flip /></g>
            <circle cx="106" cy="88" r="11" fill="#fff" stroke={GOLD} strokeWidth="2.5" />
            <text x="106" y="148" textAnchor="middle" fontSize="12" fill={INK}>{label("خُلقوا من نور", "Created from light")}</text>
          </g>
        )}

        {scene === "books" && (
          <g>
            {BOOKS.map((b, i) => {
              const h = 64 + (i === 4 ? 22 : i % 2 === 0 ? 8 : 0);
              const x = 22 + i * 34;
              return (
                <g key={b.en} className={styles.pop} style={delay(150 + i * 260)}>
                  <rect x={x} y={140 - h} width="28" height={h} rx="3" fill={b.c} />
                  <rect x={x} y={140 - h} width="5" height={h} rx="2" fill="#000" opacity="0.18" />
                  <rect x={x + 8} y={140 - h + 10} width="14" height="3" rx="1.5" fill="#fff" opacity="0.7" />
                  <text x={x + 14} y="156" textAnchor="middle" fontSize="8.5" fill={INK}>{label(b.ar, b.en)}</text>
                </g>
              );
            })}
            <path className={styles.glow} d="M176 38l4 10 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z" fill={GOLD} />
          </g>
        )}

        {scene === "messengers" && (
          <g>
            <path className={styles.drawLine} style={{ ["--len" as string]: 260, animationDelay: "0.1s" } as CSSProperties} d="M16 140C60 140 70 110 100 106S150 80 176 44" fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 6" />
            {[[16, 140], [52, 134], [88, 112], [122, 100], [150, 76]].map(([x, y], i) => (
              <g key={i} className={styles.pop} style={delay(300 + i * 300)}>
                <circle cx={x} cy={y} r="8" fill="var(--primary)" />
                <circle cx={x} cy={y} r="3" fill="#fff" />
              </g>
            ))}
            <g className={styles.pop} style={delay(1900)}>
              <path className={styles.glow} d="M176 24l8 18 20 2-15 13 5 20-18-10-18 10 5-20-15-13 20-2z" fill={GOLD} stroke="#b88f1d" strokeWidth="1.5" />
            </g>
            <text x="176" y="102" textAnchor="middle" fontSize="11" fontWeight="700" fill={INK}>{label("خاتم", "Seal")}</text>
          </g>
        )}

        {scene === "lastday" && (
          <g>
            <rect x="103" y="70" width="6" height="70" rx="3" fill={INK} />
            <rect x="80" y="138" width="52" height="8" rx="4" fill={INK} />
            <g className={styles.rock}>
              <rect x="30" y="66" width="152" height="6" rx="3" fill={GOLD} />
              {/* left pan */}
              <g className={styles.rockBack} style={{ transformOrigin: "40px 72px" }}>
                <line x1="40" y1="72" x2="22" y2="108" stroke={INK} strokeWidth="1.5" />
                <line x1="40" y1="72" x2="58" y2="108" stroke={INK} strokeWidth="1.5" />
                <path d="M14 108h52a26 14 0 0 1-52 0z" fill="var(--primary-subtle)" stroke={INK} strokeWidth="2" />
              </g>
              {/* right pan */}
              <g className={styles.rockBack} style={{ transformOrigin: "172px 72px" }}>
                <line x1="172" y1="72" x2="154" y2="108" stroke={INK} strokeWidth="1.5" />
                <line x1="172" y1="72" x2="190" y2="108" stroke={INK} strokeWidth="1.5" />
                <path d="M146 108h52a26 14 0 0 1-52 0z" fill="var(--primary-subtle)" stroke={INK} strokeWidth="2" />
              </g>
            </g>
            <circle cx="106" cy="66" r="7" fill={GOLD} stroke="#b88f1d" strokeWidth="1.5" />
            <text x="106" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>{label("الميزان", "The Scale")}</text>
          </g>
        )}

        {scene === "qadar" && (
          <g>
            {QADAR.map((q, i) => {
              const x = isArabic ? 182 - i * 50 : 30 + i * 50;
              return (
                <g key={q.en}>
                  {i < 3 && (
                    <path className={styles.pop} style={delay(500 + i * 450)} d={`M${isArabic ? x - 36 : x + 22} 84h14`} stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" />
                  )}
                  <g className={styles.pop} style={delay(150 + i * 450)}>
                    <circle cx={x} cy="84" r="20" fill={i === 3 ? "var(--primary)" : "var(--primary-subtle)"} stroke={INK} strokeWidth="2" />
                    <text x={x} y="91" textAnchor="middle" fontSize="19" fontWeight="700" fill={i === 3 ? "#fff" : INK}>{i + 1}</text>
                    <text x={x} y="124" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={INK}>{label(q.ar, q.en)}</text>
                  </g>
                </g>
              );
            })}
          </g>
        )}
      </svg>
    </div>
  );
}
