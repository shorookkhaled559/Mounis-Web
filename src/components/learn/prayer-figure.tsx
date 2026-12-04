"use client";

import { useEffect, useRef, useState } from "react";
import { computeJoints, easeInOut, lerpPose, POSES, type PoseParams } from "@/lib/learn/pose";
import type { PoseKey } from "@/lib/learn/prayer";

const DURATION = 900;

/**
 * Faceless side-view figure (facing the Qibla, to the right) that glides from one
 * prayer posture to the next. Poses are tweened in JS so the limbs stay connected.
 */
export function PrayerFigure({ pose, qiblaLabel }: { pose: PoseKey; qiblaLabel: string }) {
  const [current, setCurrent] = useState<PoseParams>(POSES[pose]);
  const currentRef = useRef<PoseParams>(POSES[pose]);

  useEffect(() => {
    const target = POSES[pose];
    const from = currentRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = reduce ? 1 : Math.min(1, (now - start) / DURATION);
      const next = lerpPose(from, target, easeInOut(t));
      currentRef.current = next;
      setCurrent(next);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [pose]);

  const j = computeJoints(current);
  const seg = (a: [number, number], b: [number, number], w: number, c = "var(--primary-deep)") => (
    <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w} strokeLinecap="round" />
  );

  return (
    <svg viewBox="-80 -150 190 170" className="h-full w-full" role="img" aria-label={pose}>
      {/* ground + prayer mat */}
      <rect x="-70" y="1" width="150" height="6" rx="3" fill="var(--primary-subtle)" />
      <rect x="-62" y="1" width="134" height="3" rx="1.5" fill="var(--primary)" opacity="0.55" />
      {/* Qibla marker */}
      <g transform="translate(86 -34)" opacity="0.9">
        <rect x="-9" y="-9" width="18" height="18" rx="2" fill="#18321f" />
        <rect x="-9" y="-3" width="18" height="2.5" fill="#c8a951" />
        <text y="22" textAnchor="middle" fontSize="7" fill="var(--ink-muted)">{qiblaLabel}</text>
      </g>
      {/* far leg + arm first (lighter), then near ones */}
      {seg(j.knee, j.ankle, 7, "var(--primary)")}
      {seg(j.ankle, j.toe, 5, "var(--primary)")}
      {seg(j.pelvis, j.knee, 8.5)}
      {seg(j.knee, j.ankle, 7)}
      {seg(j.ankle, j.toe, 5)}
      {seg(j.pelvis, j.neck, 15, "var(--primary-deep)")}
      {seg(j.shoulder, j.elbow, 6.5, "var(--primary)")}
      {seg(j.elbow, j.hand, 5.5, "var(--primary)")}
      <circle cx={j.head[0]} cy={j.head[1]} r="9" fill="var(--primary-deep)" />
      <circle cx={j.hand[0]} cy={j.hand[1]} r="3.4" fill="var(--primary-light)" />
    </svg>
  );
}
