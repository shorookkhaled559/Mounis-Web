# Islamic library (`/library`)

The library shows **only what exists on this site**. Books without content are not shown as books and have no
outside links: they appear as plain "coming soon" titles on their section page.

## What is available now
- **Tafsir (read + search):** muyassar, jalalayn, saadi, mukhtasar, ibnkathir, baghawi. Data: `public/data/tafsir/<book>/<surah>.json.gz`
  (one small compressed file per surah) + `data/tafsir-index.json`, built by `scripts/build-tafsir-data.py` from
  https://github.com/spa5k/tafsir_api (MIT; texts exported from QUL). Texts are merged by passage, never edited.
- **Hadith books, the Mushaf, Hisn al-Muslim:** linked to their existing pages in the site.

## Adding a book
Edit `catalog.ts`; one `b(...)` line per book.
1. **A PDF**: copy the file to `public/library/pdf/<id>.pdf` and give the book
   `{ pdf: { url: "/library/pdf/<id>.pdf", sourceAr: "...", sourceEn: "..." } }`; then run `node scripts/check-library-pdfs.mjs`.
2. **A readable/searchable text**: build a page like the tafsir reader and give the book `{ read: "/your/route" }`.
A planned book (no `read`/`pdf`) turns into a real card the moment one of these is added.
Only publish what its licence or the rights holder's permission allows; this site earns from ads, so non-commercial licences (CC BY-NC) are not allowed.

## Code map
- `catalog.ts` (the list), `tafsir.ts` (server-only reader of the gz files), `normalize.ts` (Arabic search), tests in `library.test.ts`.
- Pages: `src/app/[locale]/library/**`, components: `src/components/library/**`, API: `/api/library/tafsir-search`.
- "Save as PDF" on tafsir pages opens the browser's print dialog (header/footer are hidden when printing).
