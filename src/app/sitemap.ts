import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { articles } from "@/lib/data/articles";
import { getCollectionIds } from "@/lib/hadith";
import { getSiteUrl } from "@/lib/page-metadata";
import { surahs } from "@/lib/quran";
import { categoryIds } from "@/lib/adhkar/data";
import { availableOf, categories as libraryCategories } from "@/lib/library/catalog";
import { TAFSIR_IDS } from "@/lib/library/tafsir";

const staticPaths = [
  "",
  "/prayer",
  "/zakat",
  "/hadith",
  "/this-day",
  "/fatwas",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/cookies",
  "/articles",
  "/quran",
  "/thought",
  "/library",
  "/library/tafsir",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const collectionIds = await getCollectionIds();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of routing.locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        changeFrequency: path === "" ? "daily" : "weekly",
        priority: path === "" ? 1 : 0.6,
      });
    }
    for (const id of collectionIds) {
      entries.push({
        url: `${siteUrl}/${locale}/hadith/${id}`,
        changeFrequency: "yearly",
        priority: 0.5,
      });
    }
    for (const surah of surahs) {
      entries.push({
        url: `${siteUrl}/${locale}/quran/${surah.n}`,
        changeFrequency: "yearly",
        priority: 0.5,
      });
    }
    for (const c of libraryCategories) {
      if (c.id === "tafsir" || availableOf(c.id).length === 0) continue; // empty sections are "coming soon" pages: keep them out of the sitemap
      entries.push({ url: `${siteUrl}/${locale}/library/${c.id}`, changeFrequency: "monthly", priority: 0.6 });
    }
    for (const book of TAFSIR_IDS) {
      entries.push({ url: `${siteUrl}/${locale}/library/tafsir/${book}`, changeFrequency: "yearly", priority: 0.6 });
    }
    for (const id of categoryIds) {
      entries.push({
        url: `${siteUrl}/${locale}/thought/${id}`,
        changeFrequency: "yearly",
        priority: 0.5,
      });
    }
    for (const article of articles) {
      entries.push({
        url: `${siteUrl}/${locale}/articles/${article.slug}`,
        lastModified: article.publishedAt,
        changeFrequency: "monthly",
        priority: 0.5,
      });
    }
  }

  return entries;
}
