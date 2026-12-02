"use client";

import { useState } from "react";
import Image from "next/image";
import { Container } from "@/components/ui/container";
import { HadithCollectionCard } from "@/components/sections/hadith-collection-card";
import { HadithSearch } from "@/components/sections/hadith-search";
import { Search } from "lucide-react";
import type { CollectionSummary } from "@/types/hadith";

interface HadithPageClientProps {
  collections: CollectionSummary[];
  locale: string;
}

export function HadithPageClient({ collections, locale }: HadithPageClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const isArabic = locale === "ar";

  // Filter collections based on search query
  const filteredCollections = collections.filter((collection) => {
    if (!searchQuery.trim()) return true;
    
    const query = searchQuery.toLowerCase();
    const nameAr = collection.name_ar.toLowerCase();
    const nameEn = collection.name_en.toLowerCase();
    const authorAr = collection.author_ar.toLowerCase();
    const authorEn = collection.author_en.toLowerCase();
    
    return (
      nameAr.includes(query) ||
      nameEn.includes(query) ||
      authorAr.includes(query) ||
      authorEn.includes(query)
    );
  });

  // Group filtered collections by type
  const primaryCollections = filteredCollections.filter((c) => c.type === "primary");
  const compilationCollections = filteredCollections.filter((c) => c.type === "compilation");
  const duaCollections = filteredCollections.filter((c) => c.type === "dua");

  return (
    <>
      {/* Hero Section */}
      <div className="relative overflow-hidden min-h-[40svh] sm:min-h-[50svh] md:min-h-[60svh] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="/hadiths/hadith.png"
            alt=""
            fill
            priority
            className="object-cover object-bottom"
          />
        </div>

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/20" />
        
        {/* Content */}
        <Container className="relative z-10 py-8 md:py-12">
          <div className="max-w-3xl mx-auto">
            {/* Breadcrumb */}
            <nav aria-label="breadcrumb" className={`my-4 flex items-center gap-2 text-sm text-white/90 ${isArabic ? 'justify-end flex-row-reverse' : 'justify-start'}`}>
              <span className="font-medium text-white">{isArabic ? 'الأحاديث' : 'Hadiths'}</span>
              <span aria-hidden="true">•</span>
              <span>{isArabic ? 'الرئيسية' : 'Home'}</span>
            </nav>

            {/* Title */}
            <h1 className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 drop-shadow-lg ${isArabic ? 'text-right' : 'text-left'}`}>
              {isArabic ? 'الأحاديث' : 'Hadiths'}
            </h1>

            {/* Description */}
            <p className={`text-lg md:text-xl text-white/95 mb-8 drop-shadow-md ${isArabic ? 'text-right' : 'text-left'}`}>
              {isArabic 
                ? 'مجموعة مختارة من الأحاديث النبوية الشريفة من أشهر المصادر'
                : 'A curated collection of authentic prophetic hadiths from renowned sources'}
            </p>

            {/* Search Box */}
            <div className="relative">
              <Search aria-hidden="true" className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isArabic ? 'ابحث عن كتاب أو مؤلف ...' : 'Find a book or author...'}
                className="w-full rounded-lg border border-border bg-surface py-4 ps-12 pe-4 text-ink shadow-md placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-8 space-y-10">
        {/* Search inside the hadith texts (the box above only filters the list of books) */}
        <HadithSearch locale={locale} options={collections} />

        {/* No Results Message */}
        {filteredCollections.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg text-ink-muted">
              {isArabic ? 'لا توجد نتائج للبحث' : 'No results found'}
            </p>
          </div>
        )}

        {/* Primary Collections */}
        {primaryCollections.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {locale === "ar" ? "الكتب الستة والمسانيد" : "Primary Collections"}
            </h2>
            <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent pb-4">
              <div className="flex gap-4" style={{ width: 'max-content' }}>
                {primaryCollections.map((collection) => (
                  <div key={collection.id} className="w-[180px] flex-shrink-0">
                    <HadithCollectionCard
                      collection={collection}
                      locale={locale}
                      variant="primary"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Compilation Collections */}
        {compilationCollections.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {locale === "ar" ? "المختارات والمجاميع" : "Compilation Collections"}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {compilationCollections.map((collection) => (
                <HadithCollectionCard
                  key={collection.id}
                  collection={collection}
                  locale={locale}
                />
              ))}
            </div>
          </section>
        )}

        {/* Du'a Collections */}
        {duaCollections.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-ink mb-4">
              {locale === "ar" ? "مجاميع الأدعية" : "Du'a Collections"}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {duaCollections.map((collection) => (
                <HadithCollectionCard
                  key={collection.id}
                  collection={collection}
                  locale={locale}
                />
              ))}
            </div>
          </section>
        )}
      </Container>
    </>
  );
}
