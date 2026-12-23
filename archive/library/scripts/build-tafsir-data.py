#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Builds public/data/tafsir/<book>/<surah>.json.gz (+ src/lib/library/data/tafsir-index.json).

Source: https://github.com/spa5k/tafsir_api (MIT; the tafsir texts come from QUL / quran.com exports):
  git clone --depth 1 https://github.com/spa5k/tafsir_api.git /tmp/tafsir_api
  TAFSIR_SRC=/tmp/tafsir_api python3 scripts/build-tafsir-data.py

Each source file lists one entry per ayah; many tafsirs repeat the same commentary for every ayah of a group, so
consecutive identical entries are merged: payload = [[firstAyah, lastAyah, text], ...]. The wording is NOT altered.
"""
import gzip, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(os.environ.get("TAFSIR_SRC", "/tmp/tafsir_api"), "tafsir")
BOOKS = {  # our id -> source folder
    "muyassar": "ar-tafsir-muyassar",
    "jalalayn": "ar-tafsir-al-jalalayn",
    "saadi": "ar-tafsir-as-saadi",
    "mukhtasar": "ar-tafsir-al-mukhtasar",
    "ibnkathir": "ar-tafsir-ibn-kathir",
    "baghawi": "ar-tafsir-al-baghawi",
}
PART_CHARS = 90_000  # a reader page holds about this much commentary
AYAHS = json.load(open(os.path.join(ROOT, "src/lib/quran/data/meta.json"), encoding="utf-8"))["surahs"]
out_root = os.path.join(ROOT, "public", "data", "tafsir")
index = {}
for book, folder in BOOKS.items():
    index[book] = {}
    total_gz = 0
    for s in range(1, 115):
        rows = json.load(open(os.path.join(SRC, folder, f"{s}.json"), encoding="utf-8"))
        n_ayahs = AYAHS[s - 1]["ayahs"]
        groups = []
        for r in sorted(rows, key=lambda x: x["ayah"]):
            a, t = r["ayah"], (r.get("text") or "").strip()
            if not t: continue
            if not (1 <= a <= n_ayahs): raise SystemExit(f"{book} {s}:{a} out of range")
            if groups and groups[-1][2] == t and groups[-1][1] == a - 1: groups[-1][1] = a
            else: groups.append([a, a, t])
        if not groups: raise SystemExit(f"{book} surah {s} has no text")
        # reader parts: start ayah of every part (cut only between groups)
        parts, size = [groups[0][0]], 0
        for g in groups:
            if size and size + len(g[2]) > PART_CHARS:
                parts.append(g[0]); size = 0
            size += len(g[2])
        index[book][str(s)] = parts
        d = os.path.join(out_root, book); os.makedirs(d, exist_ok=True)
        data = gzip.compress(json.dumps(groups, ensure_ascii=False, separators=(",", ":")).encode("utf-8"), 9, mtime=0)
        open(os.path.join(d, f"{s}.json.gz"), "wb").write(data)
        total_gz += len(data)
    print(f"{book:10s} {total_gz/1e6:6.2f} MB gz")
os.makedirs(os.path.join(ROOT, "src/lib/library/data"), exist_ok=True)
json.dump(index, open(os.path.join(ROOT, "src/lib/library/data/tafsir-index.json"), "w"), separators=(",", ":"))
print("ok")
