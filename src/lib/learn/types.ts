export type L10n = { ar: string; en: string };

/** Pick the text for the current locale (falls back to Arabic). */
export function tx(v: L10n, locale: string): string {
  return locale === "en" ? v.en : v.ar;
}

export const TOPIC_SLUGS = [
  "prayer",
  "wudu",
  "tajweed",
  "arabic",
  "aqeedah",
  "sirah",
  "quizzes",
  "paths",
] as const;

export type TopicSlug = (typeof TOPIC_SLUGS)[number];

export function isTopicSlug(v: string): v is TopicSlug {
  return (TOPIC_SLUGS as readonly string[]).includes(v);
}

export interface Topic {
  slug: TopicSlug;
  /** "ready" topics have real content; "soon" ones show the preview page */
  status: "ready" | "soon";
  title: L10n;
  blurb: L10n;
  /** emoji-free icon key, resolved to a Lucide icon in the UI */
  icon: "prayer" | "wudu" | "tajweed" | "arabic" | "aqeedah" | "sirah" | "quizzes" | "paths";
  /** what the finished topic will cover (shown on "soon" pages) */
  outline?: L10n[];
}
