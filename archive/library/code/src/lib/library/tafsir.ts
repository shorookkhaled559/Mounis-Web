/**
 * Server-side access to the bundled tafsir books (public/data/tafsir/<book>/<surah>.json.gz, built by
 * scripts/build-tafsir-data.py). Only server components / route handlers may import this module.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import zlib from "node:zlib";
import indexJson from "./data/tafsir-index.json";
import { normalizeQuery, normalizeWithMap } from "./normalize";

const gunzip = promisify(zlib.gunzip);

export const TAFSIR_DIR = path.join(process.cwd(), "public/data/tafsir");
export const TAFSIR_IDS = ["muyassar", "jalalayn", "saadi", "mukhtasar", "ibnkathir", "baghawi"] as const;
export type TafsirId = (typeof TAFSIR_IDS)[number];

/** [firstAyah, lastAyah, text]: one commentary passage that covers a run of ayahs. */
export type TafsirGroup = [number, number, string];

export interface TafsirBookInfo {
  id: TafsirId;
  /** catalog id in catalog.ts */
  catalogId: string;
  ar: string;
  en: string;
  authorAr: string;
  authorEn: string;
  source: string;
}

const index = indexJson as unknown as Record<TafsirId, Record<string, number[]>>;

export function isTafsirId(id: string): id is TafsirId {
  return (TAFSIR_IDS as readonly string[]).includes(id);
}

/** Start ayah of every reader part of a surah (always begins with the first commentary passage). */
export function getParts(book: TafsirId, surah: number): number[] {
  return index[book]?.[String(surah)] ?? [];
}

export function partCount(book: TafsirId, surah: number): number {
  return getParts(book, surah).length;
}

/** The (1-based) reader part that contains the commentary of `ayah`. */
export function partOfAyah(book: TafsirId, surah: number, ayah: number): number {
  const parts = getParts(book, surah);
  let part = 1;
  for (let i = 0; i < parts.length; i++) if (parts[i] <= ayah) part = i + 1;
  return part;
}

/** The passages that belong to part `part` of a surah. */
export function passagesOfPart(groups: TafsirGroup[], parts: number[], part: number): TafsirGroup[] {
  if (part < 1 || part > parts.length) return [];
  const from = parts[part - 1];
  const to = part < parts.length ? parts[part] : Infinity;
  return groups.filter((g) => g[0] >= from && g[0] < to);
}

// A few parsed surahs are kept in memory (the biggest, al-Baqarah of Ibn Kathir, is ~2 MB of text).
const cache = new Map<string, TafsirGroup[]>();
const CACHE_MAX = 8;

export async function readSurah(book: TafsirId, surah: number): Promise<TafsirGroup[] | null> {
  if (!isTafsirId(book) || !Number.isInteger(surah) || surah < 1 || surah > 114) return null;
  const key = `${book}/${surah}`;
  const hit = cache.get(key);
  if (hit) {
    cache.delete(key);
    cache.set(key, hit);
    return hit;
  }
  try {
    const raw = await fs.readFile(path.join(TAFSIR_DIR, book, `${surah}.json.gz`));
    const groups = JSON.parse((await gunzip(raw)).toString("utf8")) as TafsirGroup[];
    cache.set(key, groups);
    if (cache.size > CACHE_MAX) cache.delete(cache.keys().next().value as string);
    return groups;
  } catch {
    return null;
  }
}

export interface TafsirHit {
  surah: number;
  from: number;
  to: number;
  part: number;
  before: string;
  match: string;
  after: string;
}

export interface TafsirSearchResult {
  hits: TafsirHit[];
  truncated: boolean;
}

export const TAFSIR_MIN_QUERY = 3;
const CONTEXT = 70;

/** Finds `query` (Arabic, diacritics ignored) in one tafsir, surah by surah, in mushaf order. */
export async function searchTafsir(book: TafsirId, rawQuery: string, limit = 20): Promise<TafsirSearchResult> {
  const q = normalizeQuery(rawQuery.slice(0, 60));
  if (q.length < TAFSIR_MIN_QUERY) return { hits: [], truncated: false };
  const hits: TafsirHit[] = [];
  for (let surah = 1; surah <= 114; surah++) {
    const groups = await readSurah(book, surah);
    if (!groups) continue;
    for (const [from, to, text] of groups) {
      const { norm, map } = normalizeWithMap(text);
      const at = norm.indexOf(q);
      if (at === -1) continue;
      if (hits.length >= limit) return { hits, truncated: true };
      const start = map[at];
      const end = map[at + q.length - 1] + 1;
      const flat = (s: string) => s.replace(/\s+/g, " ");
      hits.push({
        surah,
        from,
        to,
        part: partOfAyah(book, surah, from),
        before: flat(text.slice(Math.max(0, start - CONTEXT), start)),
        match: flat(text.slice(start, end)),
        after: flat(text.slice(end, end + CONTEXT)),
      });
    }
  }
  return { hits, truncated: false };
}
