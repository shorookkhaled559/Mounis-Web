# Archived: Islamic library section (`/library`)

The library section was removed from the site on 2026-12-23. Everything it used is kept here unchanged,
so it can be restored or reused. Nothing in this folder is built, linted, type-checked or served
(`archive` is excluded in `tsconfig.json` and `eslint.config.mjs`, and it is outside `public/`).

## Contents
| Folder | What | Was at |
| --- | --- | --- |
| `data/tafsir/` | 6 Arabic tafsirs, one `<surah>.json.gz` per surah (muyassar, jalalayn, saadi, mukhtasar, ibnkathir, baghawi) | `public/data/tafsir/` |
| `code/src/lib/library/` | catalog (108 books), tafsir reader logic, Arabic search normalizer, covers, tests, `data/tafsir-index.json` | `src/lib/library/` |
| `code/src/components/library/` | hub, shelves, covers, book card/modal, tafsir reader and search | `src/components/library/` |
| `code/src/app/[locale]/library/` | all library pages (hub, categories, tafsir book/surah/part) | `src/app/[locale]/library/` |
| `code/src/app/api/library/` | `/api/library/tafsir-search` route | `src/app/api/library/` |
| `scripts/` | `build-tafsir-data.py` (builds `data/tafsir`), `check-library-pdfs.mjs` | `scripts/` |
| `assets/library/background.png` | hero image | `public/library/` |
| `messages/{ar,en}.library.json` | the `library` namespace plus `nav.library` and `pages.library` | `src/messages/{ar,en}.json` |

The code snapshot includes work that had not been committed yet (book covers, shelves, featured books).

## Before reusing any of it
The source/licence review (see conversation of 2026-12-23) found open points: the tafsir texts came via
`spa5k/tafsir_api` ← QUL (per-resource licences, not verified); Arabic Jalalayn lacks 226 ayahs; QuranEnc's
terms apply to Muyassar and Mukhtasar (verbatim, credit publisher + version, no inappropriate ads).

## Restoring
Move each folder back to its "Was at" path, merge the message files back into `src/messages/*.json`,
re-add `library` to `src/lib/nav.ts`, `PAGE_PATHS` in `src/lib/page-metadata.ts` and `src/app/sitemap.ts`,
and remove the `/library/hadith` redirect from `next.config.ts`.
