import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { CategoryView } from "@/components/library/category-view";
import { getCategory } from "@/lib/library/catalog";
import { buildQuranRouteMetadata } from "@/lib/quran/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = getCategory("tafsir")!;
  const t = await getTranslations({ locale, namespace: "library" });
  const siteName = (await getTranslations({ locale, namespace: "meta" }))("siteName");
  const title = locale === "en" ? c.en : c.ar;
  return buildQuranRouteMetadata({ locale, path: "/library/tafsir", title, description: t("metaCategory", { category: title }), siteName });
}

export default async function TafsirCategoryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <CategoryView locale={locale} categoryId="tafsir" />;
}
