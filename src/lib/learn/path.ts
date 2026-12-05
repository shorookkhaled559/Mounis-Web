import type { L10n } from "./types";
import type { Progress } from "./progress";

export interface PathNode {
  id: string;
  kind: "lesson" | "quiz" | "soon";
  /** route under /learn */
  topic: string;
  title: L10n;
  /** quiz id (for kind "quiz") or lesson id (for kind "lesson") */
  ref?: string;
}

export interface PathLevel {
  id: "beginner" | "intermediate" | "advanced";
  title: L10n;
  blurb: L10n;
  nodes: PathNode[];
}

export const PATH: PathLevel[] = [
  {
    id: "beginner",
    title: { ar: "المبتدئ", en: "Beginner" },
    blurb: { ar: "أساسيات العبادة اليومية.", en: "The basics of daily worship." },
    nodes: [
      { id: "n-wudu", kind: "lesson", topic: "wudu", ref: "wudu", title: { ar: "درس الوضوء", en: "Wudu lesson" } },
      { id: "n-quiz-wudu", kind: "quiz", topic: "quizzes", ref: "quiz-wudu", title: { ar: "اختبار الوضوء", en: "Wudu quiz" } },
      { id: "n-prayer", kind: "lesson", topic: "prayer", ref: "prayer", title: { ar: "درس الصلاة", en: "Prayer lesson" } },
      { id: "n-quiz-prayer", kind: "quiz", topic: "quizzes", ref: "quiz-prayer", title: { ar: "اختبار الصلاة", en: "Prayer quiz" } },
      { id: "n-quiz-pillars", kind: "quiz", topic: "quizzes", ref: "quiz-pillars", title: { ar: "أركان الإسلام", en: "Pillars of Islam" } },
    ],
  },
  {
    id: "intermediate",
    title: { ar: "المتوسط", en: "Intermediate" },
    blurb: { ar: "فهم القرآن وعقيدتك.", en: "Understanding the Qur'an and your creed." },
    nodes: [
      { id: "n-tajweed", kind: "lesson", topic: "tajweed", ref: "tajweed", title: { ar: "درس التجويد", en: "Tajweed lesson" } },
      { id: "n-quiz-tajweed", kind: "quiz", topic: "quizzes", ref: "quiz-tajweed", title: { ar: "اختبار التجويد", en: "Tajweed quiz" } },
      { id: "n-arabic", kind: "soon", topic: "arabic", title: { ar: "العربية لفهم القرآن", en: "Arabic for the Qur'an" } },
      { id: "n-aqeedah", kind: "lesson", topic: "aqeedah", ref: "aqeedah", title: { ar: "أساسيات العقيدة", en: "Foundations of belief" } },
      { id: "n-quiz-aqeedah", kind: "quiz", topic: "quizzes", ref: "quiz-aqeedah", title: { ar: "اختبار العقيدة", en: "Belief quiz" } },
    ],
  },
  {
    id: "advanced",
    title: { ar: "المتقدم", en: "Advanced" },
    blurb: { ar: "التعمق في السيرة والتطبيق.", en: "Going deeper into the Sirah and practice." },
    nodes: [{ id: "n-sirah", kind: "soon", topic: "sirah", title: { ar: "السيرة النبوية", en: "The Prophet's biography" } }],
  },
];

export function isNodeDone(node: PathNode, p: Progress): boolean {
  if (node.kind === "lesson") return !!node.ref && p.lessons.includes(node.ref);
  if (node.kind === "quiz") return !!node.ref && (p.quizzes[node.ref] ?? -1) >= 0;
  return false;
}

/** A level opens once every available (non-"soon") node of the previous level is done. */
export function isLevelUnlocked(levelIndex: number, p: Progress): boolean {
  if (levelIndex <= 0) return true;
  const prev = PATH[levelIndex - 1];
  const needed = prev.nodes.filter((n) => n.kind !== "soon");
  // a level with no published content yet cannot unlock the one after it
  if (needed.length === 0) return false;
  return isLevelUnlocked(levelIndex - 1, p) && needed.every((n) => isNodeDone(n, p));
}

export function levelProgress(level: PathLevel, p: Progress): { done: number; total: number } {
  const real = level.nodes.filter((n) => n.kind !== "soon");
  return { done: real.filter((n) => isNodeDone(n, p)).length, total: real.length };
}
