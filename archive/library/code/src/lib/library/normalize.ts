/**
 * Arabic search normalisation that remembers where every kept character came from, so a match found in the
 * normalised text can be shown with its original diacritics (see searchTafsir).
 * Same letter rules as lib/quran/arabic.ts: marks removed, alef/ya/ta-marbuta/hamza variants unified.
 */
export interface Normalized {
  norm: string;
  /** map[i] = index in the original text of norm[i] */
  map: number[];
}

function isMark(c: number): boolean {
  return (
    (c >= 0x0610 && c <= 0x061a) ||
    (c >= 0x064b && c <= 0x065f) ||
    c === 0x0670 ||
    (c >= 0x06d6 && c <= 0x06ed) ||
    (c >= 0x08d3 && c <= 0x08ff) ||
    c === 0x0640 ||
    c === 0x200c ||
    c === 0x200d
  );
}

export function normalizeWithMap(text: string): Normalized {
  let norm = "";
  const map: number[] = [];
  let lastSpace = true; // swallow leading spaces
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    if (isMark(c)) continue;
    let out: string;
    if (c === 0x0623 || c === 0x0625 || c === 0x0622 || c === 0x0671) out = "ا"; // أ إ آ ٱ
    else if (c === 0x0649) out = "ي"; // ى
    else if (c === 0x0629) out = "ه"; // ة
    else if (c === 0x0624) out = "و"; // ؤ
    else if (c === 0x0626) out = "ي"; // ئ
    else if (c === 0x0621) continue; // ء
    else if (c >= 0x0621 && c <= 0x064a) out = text[i];
    else {
      // anything that is not an Arabic letter (spaces, punctuation, digits, Latin) acts as a separator
      if (!lastSpace) {
        norm += " ";
        map.push(i);
        lastSpace = true;
      }
      continue;
    }
    norm += out;
    map.push(i);
    lastSpace = false;
  }
  if (norm.endsWith(" ")) {
    norm = norm.slice(0, -1);
    map.pop();
  }
  return { norm, map };
}

export function normalizeQuery(query: string): string {
  return normalizeWithMap(query).norm;
}
