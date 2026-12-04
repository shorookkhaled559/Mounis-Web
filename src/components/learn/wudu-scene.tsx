"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { WuduScene } from "@/lib/learn/wudu";
import styles from "./learn.module.css";

const SKIN = "#e9c9a0";
const INK = "var(--primary-deep)";

function Tap({ flowing }: { flowing: boolean }) {
  return (
    <g>
      <path d="M92 6h24v8h-10v6h-8v-6H92z" fill="var(--primary-deep)" />
      <rect x="104" y="20" width="4" height="4" fill="var(--primary-deep)" />
      {flowing &&
        [0, 0.35, 0.7].map((d, i) => (
          <ellipse key={i} className={styles.drop} style={{ ["--d" as string]: `${d}s` }} cx={106 + (i - 1) * 4} cy="32" rx="2.6" ry="3.6" fill="#5bb8e8" />
        ))}
    </g>
  );
}

function Hand({ x = 0, y = 0, rotate = 0 }: { x?: number; y?: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x="-15" y="0" width="30" height="26" rx="9" fill={SKIN} />
      {[-12, -4, 4, 12].map((dx, i) => (
        <rect key={dx} x={dx - 3} y={-22 + (i === 1 || i === 2 ? -4 : 0)} width="6" height={24 + (i === 1 || i === 2 ? 4 : 0)} rx="3" fill={SKIN} />
      ))}
      <rect x="-22" y="6" width="9" height="5.5" rx="2.7" fill={SKIN} transform="rotate(-25 -18 8)" />
    </g>
  );
}

function Head({ children, wiped = false }: { children?: ReactNode; wiped?: boolean }) {
  return (
    <g>
      <ellipse cx="106" cy="108" rx="34" ry="40" fill={SKIN} />
      <path d="M72 100c0-26 14-40 34-40s34 14 34 40c-8-14-20-20-34-20s-26 6-34 20z" fill={wiped ? "#6b4a2f" : "#4a3322"} />
      {children}
    </g>
  );
}

function Scene({ scene }: { scene: WuduScene }) {
  switch (scene) {
    case "intention":
      return (
        <g>
          <g className={styles.spinSlow} style={{ transformOrigin: "106px 98px" }}>
            <path d="M106 52l9 22 23-9-9 23 22 9-22 9 9 23-23-9-9 22-9-22-23 9 9-23-22-9 22-9-9-23 23 9z" fill="none" stroke={INK} strokeWidth="2.5" />
          </g>
          <circle cx="106" cy="98" r="20" fill="var(--primary-subtle)" />
          <text x="106" y="104" textAnchor="middle" fontSize="13" fill={INK} fontWeight="700">بسم الله</text>
          {[0, 0.8].map((d) => (
            <circle key={d} className={styles.ripple} style={{ ["--d" as string]: `${d}s` }} cx="106" cy="98" r="34" fill="none" stroke="var(--primary)" strokeWidth="2" />
          ))}
        </g>
      );
    case "hands":
      return (
        <g>
          <g className={styles.wash}>
            <Hand x={88} y={78} rotate={-8} />
            <Hand x={124} y={78} rotate={8} />
          </g>
          <ellipse cx="106" cy="132" rx="34" ry="8" fill="#5bb8e8" opacity="0.35" />
        </g>
      );
    case "mouth":
      return (
        <Head>
          <ellipse cx="106" cy="132" rx="9" ry="5" fill="#b8605a" />
          <g className={styles.wash}>
            <Hand x={106} y={148} rotate={0} />
          </g>
          {[0, 0.5].map((d) => (
            <circle key={d} className={styles.ripple} style={{ ["--d" as string]: `${d}s` }} cx="106" cy="132" r="14" fill="none" stroke="#5bb8e8" strokeWidth="2" />
          ))}
        </Head>
      );
    case "face":
      return (
        <Head>
          <ellipse cx="106" cy="112" rx="26" ry="30" fill="#5bb8e8" opacity="0.28" className={styles.wash} />
          {[0, 0.4, 0.8].map((d) => (
            <circle key={d} className={styles.ripple} style={{ ["--d" as string]: `${d}s` }} cx="106" cy="114" r="26" fill="none" stroke="#5bb8e8" strokeWidth="2" />
          ))}
        </Head>
      );
    case "arms":
      return (
        <g>
          <rect x="52" y="86" width="100" height="26" rx="13" fill={SKIN} />
          <circle cx="56" cy="99" r="15" fill={SKIN} stroke="#c9a678" strokeWidth="2" />
          <rect x="148" y="82" width="22" height="34" rx="10" fill={SKIN} />
          <rect x="52" y="90" width="100" height="18" rx="9" fill="#5bb8e8" opacity="0.3" className={styles.wash} />
          {[0, 0.45, 0.9].map((d) => (
            <ellipse key={d} className={styles.drop} style={{ ["--d" as string]: `${d}s` }} cx={80 + d * 60} cy="76" rx="2.6" ry="3.6" fill="#5bb8e8" />
          ))}
        </g>
      );
    case "head":
      return (
        <Head wiped>
          <g className={styles.wipe}>
            <Hand x={106} y={56} rotate={90} />
          </g>
        </Head>
      );
    case "ears":
      return (
        <Head>
          <ellipse cx="70" cy="110" rx="7" ry="13" fill={SKIN} stroke="#c9a678" strokeWidth="2" />
          <ellipse cx="142" cy="110" rx="7" ry="13" fill={SKIN} stroke="#c9a678" strokeWidth="2" />
          {[70, 142].map((cx, i) => (
            <circle key={cx} className={styles.ripple} style={{ ["--d" as string]: `${i * 0.4}s` }} cx={cx} cy="110" r="14" fill="none" stroke="#5bb8e8" strokeWidth="2" />
          ))}
        </Head>
      );
    case "feet":
      return (
        <g>
          <g className={styles.wash}>
            <path d="M80 70c0-12 8-20 18-20s16 8 16 20v38c0 18 22 18 34 22 8 3 6 14-4 14H88c-16 0-24-12-24-28z" fill={SKIN} />
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={i} cx={96 + i * 11} cy="138" r="5.5" fill={SKIN} stroke="#c9a678" strokeWidth="1.5" />
            ))}
          </g>
          <ellipse cx="106" cy="150" rx="44" ry="9" fill="#5bb8e8" opacity="0.35" />
        </g>
      );
    case "dua":
      return (
        <g>
          <path d="M106 50l8 22 24-6-14 20 22 14-26 3 2 26-16-18-16 18 2-26-26-3 22-14-14-20 24 6z" fill="var(--accent)" opacity="0.9" className={styles.floatY} />
          <circle cx="106" cy="98" r="14" fill="var(--primary-subtle)" />
          {[0, 0.7].map((d) => (
            <circle key={d} className={styles.ripple} style={{ ["--d" as string]: `${d}s` }} cx="106" cy="98" r="40" fill="none" stroke="var(--primary)" strokeWidth="2" />
          ))}
        </g>
      );
  }
}

export function WuduStage({ scene, repeat }: { scene: WuduScene; repeat?: number }) {
  const [tick, setTick] = useState(0);
  const n = repeat ?? 0;

  // the parent re-mounts this component (key) on every step, so tick starts at 0
  useEffect(() => {
    if (n < 2) return;
    const id = setInterval(() => setTick((t) => (t + 1) % n), 1400);
    return () => clearInterval(id);
  }, [n]);

  const flowing = scene !== "intention" && scene !== "dua" && scene !== "head";

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
      <svg viewBox="0 0 212 170" className="h-full max-h-[17rem] w-full" role="img" aria-label={scene}>
        {flowing && <Tap flowing />}
        <Scene scene={scene} />
      </svg>
      {n > 0 && (
        <div className="flex items-center gap-2" aria-hidden="true" dir="ltr">
          {Array.from({ length: n }, (_, i) => (
            <span
              key={i}
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all duration-300 ${
                i === tick ? "scale-125 bg-primary text-primary-foreground" : i < tick ? "bg-primary-subtle text-primary-deep" : "bg-surface-raised text-ink-muted"
              }`}
            >
              {i + 1}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
