import { describe, expect, it } from "vitest";
import { DEFAULT_RECITER_ID, RECITERS, getReciter, isReciterId } from "./audio";
import { TOTAL_AYAHS, surahs } from "./index";

describe("reciters", () => {
  it("have unique ids, names in both languages and at least one source", () => {
    expect(new Set(RECITERS.map((r) => r.id)).size).toBe(RECITERS.length);
    for (const r of RECITERS) {
      expect(r.ar.trim().length, r.id).toBeGreaterThan(2);
      expect(r.en.trim().length, r.id).toBeGreaterThan(2);
      expect(r.sources.length, r.id).toBeGreaterThan(0);
    }
    expect(isReciterId(DEFAULT_RECITER_ID)).toBe(true);
    expect(getReciter("unknown").id).toBe(RECITERS[0].id);
  });

  it("builds a valid https url for every ayah of every source (no spaces, no undefined)", () => {
    for (const r of RECITERS) {
      r.sources.forEach((src, i) => {
        for (const [surah, ayah] of [[1, 1], [2, 255], [36, 83], [114, 6]] as const) {
          const url = src(surah, ayah);
          expect(url.startsWith("https://"), `${r.id}#${i} ${url}`).toBe(true);
          expect(/\s|undefined|NaN/.test(url), `${r.id}#${i} ${url}`).toBe(false);
        }
      });
    }
    // the last ayah of the Quran maps to the last global file number
    expect(surahs.reduce((n, s) => n + s.ayahs, 0)).toBe(TOTAL_AYAHS);
  });

  it("adds Mahmoud Ali Al-Banna and Ahmed ibn Ali Al-Ajmi with the everyayah.com file layout", () => {
    const banna = getReciter("albanna");
    expect(banna.id).toBe("albanna");
    expect(banna.sources[0](2, 255)).toBe("https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/002255.mp3");
    expect(banna.sources[0](114, 6)).toBe("https://everyayah.com/data/mahmoud_ali_al_banna_32kbps/114006.mp3");

    const ajmi = getReciter("ajmi");
    expect(ajmi.id).toBe("ajmi");
    expect(ajmi.sources.length).toBe(3); // two everyayah sets + islamic.network fall back in order
    expect(ajmi.sources[0](1, 1)).toBe("https://everyayah.com/data/Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net/001001.mp3");
    expect(ajmi.sources[1](1, 1)).toBe("https://everyayah.com/data/Ahmed_ibn_Ali_al-Ajamy_64kbps_QuranExplorer.Com/001001.mp3");
    expect(ajmi.sources[2](2, 1)).toBe("https://cdn.islamic.network/quran/audio/128/ar.ahmedajamy/8.mp3");
  });
});
