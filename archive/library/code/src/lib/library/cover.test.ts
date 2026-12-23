import { describe, expect, it } from "vitest";
import { availableBooks, catalog, categories, isAvailable } from "./catalog";
import { COVER_TEXT, FEATURED_IDS, coverTheme, coverTitle, hashId, titleSize } from "./cover";

/** relative luminance + contrast ratio (WCAG) so cover text is always readable */
function lum(hex: string): number {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const contrast = (a: string, b: string) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);

describe("book covers", () => {
  it("are deterministic: the same book always gets the same cover", () => {
    for (const b of catalog) expect(coverTheme(b)).toEqual(coverTheme(b));
    expect(hashId("quran")).toBe(hashId("quran"));
    expect(hashId("a")).not.toBe(hashId("b"));
  });

  it("have readable text on every colour of every section", () => {
    for (const c of categories) {
      const themes = catalog.filter((b) => b.category === c.id).map((b) => coverTheme(b));
      for (const t of themes) {
        expect(/^#[0-9a-f]{6}$/i.test(t.from) && /^#[0-9a-f]{6}$/i.test(t.to) && /^#[0-9a-f]{6}$/i.test(t.accent), c.id).toBe(true);
        expect(contrast(COVER_TEXT, t.from), `${c.id} ${t.from}`).toBeGreaterThanOrEqual(7);
        expect(contrast(COVER_TEXT, t.to), `${c.id} ${t.to}`).toBeGreaterThanOrEqual(7);
        expect(contrast(t.accent, t.to), `${c.id} accent`).toBeGreaterThanOrEqual(4.5);
        expect([0, 1, 2]).toContain(t.pattern);
      }
    }
  });

  it("use a short printed title in both languages for every book", () => {
    for (const b of catalog) {
      for (const locale of ["ar", "en"]) {
        const title = coverTitle(b, locale);
        expect(title.trim().length, `${b.id} ${locale}`).toBeGreaterThan(2);
        expect(title.includes("("), `${b.id} ${locale}`).toBe(false);
      }
    }
    // every book that can be opened has a hand-written short name that fits the cover
    for (const b of availableBooks()) {
      expect(coverTitle(b, "ar").length, b.id).toBeLessThanOrEqual(22);
      expect(coverTitle(b, "en").length, b.id).toBeLessThanOrEqual(24);
    }
  });

  it("print short titles bigger than long ones", () => {
    expect(titleSize("صحيح مسلم")).toBeGreaterThan(titleSize("المختصر في التفسير"));
    expect(titleSize("x".repeat(60))).toBeLessThanOrEqual(1);
  });

  it("feature only books that can be read on the site", () => {
    expect(FEATURED_IDS.length).toBeGreaterThanOrEqual(3);
    for (const id of FEATURED_IDS) {
      const b = catalog.find((x) => x.id === id);
      expect(b, id).toBeDefined();
      expect(isAvailable(b!) && Boolean(b!.read), id).toBe(true);
    }
  });
});
