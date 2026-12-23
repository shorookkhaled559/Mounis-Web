import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { ZakatStyleHero } from "@/components/sections/zakat-style-hero";
import { LibraryHub } from "@/components/library/library-hub";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, "library");
}

export default async function LibraryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "library" });
  const isArabic = locale === "ar";

  return (
    <div className="min-h-screen bg-background">
      <ZakatStyleHero
        title={t("title")}
        description={t("subtitle")}
        breadcrumb={isArabic ? "المكتبة" : "Library"}
        locale={locale}
        imageSrc="/library/background.png"
        imagePosition="bottom"
      />
      <LibraryHub locale={locale} />
    </div>
  );
}
