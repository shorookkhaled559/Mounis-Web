import type { CSSProperties } from "react";
import styles from "./learn.module.css";

const COLORS = ["#4f9d2f", "#8fbd24", "#f5c542", "#e8f3df", "#287a38", "#ffb84d"];

// deterministic "random" so the markup is stable (no Math.random in render)
const frac = (i: number, k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;

export function Confetti({ count = 36 }: { count?: number }) {
  return (
    <div className={styles.confetti} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          style={
            {
              "--x": `${Math.round(frac(i, 1) * 100)}%`,
              "--s": `${6 + Math.round(frac(i, 2) * 8)}px`,
              "--c": COLORS[i % COLORS.length],
              "--d": `${Math.round(frac(i, 3) * 400)}ms`,
              "--drift": `${Math.round((frac(i, 4) - 0.5) * 160)}px`,
              "--r": `${360 + Math.round(frac(i, 5) * 540)}deg`,
              "--fall": `${360 + Math.round(frac(i, 6) * 160)}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
