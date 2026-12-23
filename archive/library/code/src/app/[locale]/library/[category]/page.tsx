import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { CategoryView } from "@/components/library/category-view";
import { categories, getCategory } from "@/lib/library/catalog";
import { buildQuranRouteMetadata } from "@/lib/quran/metadata";

// "tafsir" has its own page (library/tafsir/page.tsx) because tafsir books live below it.
const ids = categories.map((c) => c.id).filter((id) => id !== "tafsir");

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => ids.map((category) => ({ locale, category })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; category: string }> }): Promise<Metadata> {
  const { locale, category } = await params;
  const c = getCategory(category);
  if (!c) return { title: "Not Found" };
  const t = await getTranslations({ locale, namespace: "library" });
  const siteName = (await getTranslations({ locale, namespace: "meta" }))("siteName");
  const title = locale === "en" ? c.en : c.ar;
  return buildQuranRouteMetadata({ locale, path: `/library/${c.id}`, title, description: t("metaCategory", { category: title }), siteName });
}

export default async function LibraryCategoryPage({ params }: { params: Promise<{ locale: string; category: string }> }) {
  const { locale, category } = await params;
  setRequestLocale(locale);
  if (!ids.includes(category as never)) notFound();
  return <CategoryView locale={locale} categoryId={category} />;
}
