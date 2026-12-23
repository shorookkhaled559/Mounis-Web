import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { surahs } from "@/lib/quran";
import { availableBooks, availableOf, booksOf, catalog, categories, getCategory, isAvailable, plannedOf, readableBooks } from "./catalog";
import { normalizeQuery, normalizeWithMap } from "./normalize";
import {
  TAFSIR_IDS,
  TAFSIR_DIR,
  getParts,
  isTafsirId,
  partCount,
  partOfAyah,
  passagesOfPart,
  readSurah,
  searchTafsir,
} from "./tafsir";

describe("catalog", () => {
  it("has a large, well-formed catalog", () => {
    expect(catalog.length).toBeGreaterThanOrEqual(100);
    expect(new Set(catalog.map((b) => b.id)).size).toBe(catalog.length);
    for (const b of catalog) {
      expect(getCategory(b.category), b.id).toBeDefined();
      for (const field of [b.ar, b.en, b.authorAr, b.authorEn, b.descAr, b.descEn]) expect(field.trim().length, b.id).toBeGreaterThan(2);
      if (b.died) expect(/^\d{2,4}( \/ \d{2,4}| أو \d{2,4})?$/.test(b.died), `${b.id} died`).toBe(true);
    }
  });

  it("covers every category requested (available now or planned)", () => {
    for (const c of categories) expect(booksOf(c.id).length, c.id).toBeGreaterThanOrEqual(4);
    expect(categories.map((c) => c.id)).toEqual(expect.arrayContaining(["aqidah", "fiqh", "sira", "prophets", "companions", "tafsir"]));
  });

  it("only shows books that are available on this site; the rest are planned titles without links", () => {
    expect(availableBooks().length).toBeGreaterThanOrEqual(22);
    expect(availableBooks().length + categories.reduce((n, c) => n + plannedOf(c.id).length, 0)).toBe(catalog.length);
    for (const c of categories) {
      for (const bk of availableOf(c.id)) expect(isAvailable(bk), bk.id).toBe(true);
      for (const bk of plannedOf(c.id)) expect(bk.read === undefined && bk.pdf === undefined, bk.id).toBe(true);
    }
    // nothing in the catalog sends the reader to another site
    const json = JSON.stringify(catalog);
    expect(/https?:\/\//.test(json)).toBe(false);
  });

  it("every in-site book points at a route that exists", () => {
    expect(readableBooks().length).toBeGreaterThanOrEqual(20);
    for (const b of readableBooks()) {
      const read = b.read!;
      expect(read.startsWith("/"), b.id).toBe(true);
      const hadith = /^\/hadith\/([a-z0-9-]+)$/.exec(read);
      const tafsir = /^\/library\/tafsir\/([a-z0-9-]+)$/.exec(read);
      if (hadith) expect(existsSync(path.join(process.cwd(), "public/data/hadiths", `${hadith[1]}.json`)), b.id).toBe(true);
      else if (tafsir) expect(isTafsirId(tafsir[1]), b.id).toBe(true);
      else expect(["/quran", "/thought"], b.id).toContain(read);
    }
  });

  it("PDFs are hosted on this site and the files exist", () => {
    for (const bk of catalog) {
      if (!bk.pdf) continue;
      expect(/^\/library\/pdf\/[A-Za-z0-9._-]+\.pdf$/.test(bk.pdf.url), `${bk.id} url`).toBe(true);
      expect(existsSync(path.join(process.cwd(), "public", bk.pdf.url)), `${bk.id} file`).toBe(true);
      expect(bk.pdf.sourceAr.length).toBeGreaterThan(2);
      expect(bk.pdf.sourceEn.length).toBeGreaterThan(2);
    }
  });
});

describe("normalizeWithMap", () => {
  it("drops marks, unifies letters and keeps a map to the original text", () => {
    const text = "ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَٰلَمِينَ";
    const { norm, map } = normalizeWithMap(text);
    expect(norm).toBe("الحمد لله رب العلمين");
    expect(map).toHaveLength(norm.length);
    expect(text[map[0]]).toBe("ٱ");
    expect(text[map[norm.indexOf("لله")]]).toBe("ل");
  });
  it("treats punctuation, digits and line breaks as one separator and trims", () => {
    expect(normalizeWithMap("  قال: «الله» —  أكبر\n\nجداً. ").norm).toBe("قال الله اكبر جدا");
    expect(normalizeWithMap("{1 ـ 6} هذه").norm).toBe("هذه");
  });
  it("normalises queries the same way as texts", () => {
    expect(normalizeQuery("الرَّحْمَٰنِ")).toBe("الرحمن");
    expect(normalizeQuery("القرآن")).toBe(normalizeWithMap("ٱلْقُرْءَانِ").norm);
    expect(normalizeQuery("")).toBe("");
  });
});

describe("bundled tafsir data", () => {
  it("has every surah of every book, consistent with the Quran's ayah counts", { timeout: 120_000 }, async () => {
    for (const book of TAFSIR_IDS) {
      for (const s of surahs) {
        expect(existsSync(path.join(TAFSIR_DIR, book, `${s.n}.json.gz`)), `${book} ${s.n}`).toBe(true);
        const groups = await readSurah(book, s.n);
        expect(groups, `${book} ${s.n}`).not.toBeNull();
        let prevEnd = 0;
        for (const [a, b, text] of groups!) {
          expect(text.trim().length, `${book} ${s.n}:${a}`).toBeGreaterThan(0);
          expect(a >= 1 && b >= a && b <= s.ayahs, `${book} ${s.n}:${a}-${b}`).toBe(true);
          expect(a, `${book} ${s.n}:${a} order`).toBeGreaterThan(prevEnd);
          prevEnd = b;
        }
        // reader parts partition the passages exactly once
        const parts = getParts(book, s.n);
        expect(parts.length).toBe(partCount(book, s.n));
        expect(parts[0]).toBe(groups![0][0]);
        const seen = parts.flatMap((_, i) => passagesOfPart(groups!, parts, i + 1));
        expect(seen).toHaveLength(groups!.length);
      }
    }
  });

  it("finds the part of an ayah", async () => {
    const parts = getParts("ibnkathir", 2);
    expect(parts.length).toBeGreaterThan(10);
    expect(partOfAyah("ibnkathir", 2, parts[0])).toBe(1);
    expect(partOfAyah("ibnkathir", 2, parts[3])).toBe(4);
    expect(partOfAyah("ibnkathir", 2, 286)).toBe(parts.length);
    expect(partCount("muyassar", 1)).toBe(1);
    expect(isTafsirId("../etc")).toBe(false);
    expect(await readSurah("muyassar", 0)).toBeNull();
    expect(await readSurah("muyassar", 115)).toBeNull();
    expect(await readSurah("nope" as never, 1)).toBeNull();
  });

  it("searches a tafsir with diacritics ignored and returns the original wording", async () => {
    const query = "الحمد لله رب العالمين";
    const r = await searchTafsir("jalalayn", query);
    expect(r.hits.length).toBeGreaterThan(0);
    for (const h of r.hits) {
      // the highlighted text is the ORIGINAL wording (with its marks) and still equals the query once normalised
      expect(normalizeQuery(h.match)).toBe(normalizeQuery(query));
      expect(h.part).toBeGreaterThanOrEqual(1);
      expect(h.to).toBeGreaterThanOrEqual(h.from);
    }
    const order = r.hits.map((h) => h.surah * 1000 + h.from);
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(r.hits.some((h) => /[\u064B-\u0652]/.test(h.match))).toBe(true);
    const exact = await searchTafsir("jalalayn", "اللَّهِ");
    expect(exact.hits.length).toBe(20);
    expect(exact.truncated).toBe(true);
  });

  it("ignores too-short or empty queries", async () => {
    for (const q of ["", "  ", "ال", "12", "a"]) expect((await searchTafsir("muyassar", q)).hits).toEqual([]);
  });
});
