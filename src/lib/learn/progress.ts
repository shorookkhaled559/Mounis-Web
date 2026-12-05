// Learner progress: pure helpers (parsing, points, ranks). Stored by the UI in localStorage.
import { QUIZZES } from "./quizzes";

export interface Progress {
  /** ids of finished lessons */
  lessons: string[];
  /** best number of correct answers per quiz id */
  quizzes: Record<string, number>;
}

export const EMPTY_PROGRESS: Progress = { lessons: [], quizzes: {} };
export const PROGRESS_KEY = "mounis-learn-v1";

export const LESSON_POINTS = 50;
export const POINTS_PER_CORRECT = 10;
export const PERFECT_BONUS = 25;

const LESSON_IDS = ["wudu", "prayer", "aqeedah", "tajweed"];

/** Validate whatever came out of localStorage; never trust it. */
export function parseProgress(raw: string | null | undefined): Progress {
  if (!raw) return EMPTY_PROGRESS;
  try {
    const v = JSON.parse(raw) as unknown;
    if (!v || typeof v !== "object") return EMPTY_PROGRESS;
    const o = v as Record<string, unknown>;
    const lessons = Array.isArray(o.lessons)
      ? Array.from(new Set(o.lessons.filter((x): x is string => typeof x === "string" && LESSON_IDS.includes(x))))
      : [];
    const quizzes: Record<string, number> = {};
    if (o.quizzes && typeof o.quizzes === "object") {
      for (const q of QUIZZES) {
        const n = (o.quizzes as Record<string, unknown>)[q.id];
        if (typeof n === "number" && Number.isInteger(n) && n >= 0 && n <= q.questions.length) quizzes[q.id] = n;
      }
    }
    return { lessons, quizzes };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function withLesson(p: Progress, id: string): Progress {
  return p.lessons.includes(id) ? p : { ...p, lessons: [...p.lessons, id] };
}

/** Only the best score counts, so repeating a quiz can never farm points. */
export function withQuizScore(p: Progress, id: string, correct: number): Progress {
  const prev = p.quizzes[id] ?? -1;
  return correct > prev ? { ...p, quizzes: { ...p.quizzes, [id]: correct } } : p;
}

export function quizPoints(quizId: string, correct: number): number {
  const quiz = QUIZZES.find((q) => q.id === quizId);
  if (!quiz) return 0;
  return correct * POINTS_PER_CORRECT + (correct === quiz.questions.length ? PERFECT_BONUS : 0);
}

export function totalPoints(p: Progress): number {
  const lessons = p.lessons.length * LESSON_POINTS;
  const quizzes = Object.entries(p.quizzes).reduce((sum, [id, n]) => sum + quizPoints(id, n), 0);
  return lessons + quizzes;
}

export const RANKS = [
  { key: "beginner", min: 0 },
  { key: "learner", min: 80 },
  { key: "diligent", min: 180 },
  { key: "proficient", min: 300 },
] as const;

export type RankKey = (typeof RANKS)[number]["key"];

export function rankOf(points: number): { key: RankKey; index: number; next: number | null; pct: number } {
  let index = 0;
  RANKS.forEach((r, i) => {
    if (points >= r.min) index = i;
  });
  const next = RANKS[index + 1]?.min ?? null;
  const base = RANKS[index].min;
  const pct = next === null ? 100 : Math.round(((points - base) / (next - base)) * 100);
  return { key: RANKS[index].key, index, next, pct };
}

/** Stars for a quiz result: 3 for 100%, 2 for 80%+, 1 for 50%+, else 0. */
export function starsFor(correct: number, total: number): 0 | 1 | 2 | 3 {
  if (total <= 0) return 0;
  const r = correct / total;
  if (r === 1) return 3;
  if (r >= 0.8) return 2;
  if (r >= 0.5) return 1;
  return 0;
}
