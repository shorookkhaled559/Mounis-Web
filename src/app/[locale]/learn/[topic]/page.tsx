import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { buildAlternates } from "@/lib/page-metadata";
import { getTopic } from "@/lib/learn/topics";
import { TOPIC_SLUGS, isTopicSlug, tx } from "@/lib/learn/types";
import { Container } from "@/components/ui/container";
import { ComingSoon } from "@/components/learn/coming-soon";
import { AqeedahLesson, PrayerLesson, TajweedLesson, WuduLesson } from "@/components/learn/lessons";
import { PathMap } from "@/components/learn/path-map";
import { QuizzesView } from "@/components/learn/quizzes-view";
import { ProgressSummary } from "@/components/learn/progress-summary";
import { TopicIcon } from "@/components/learn/topic-icon";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => TOPIC_SLUGS.map((topic) => ({ locale, topic })));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; topic: string }>;
}): Promise<Metadata> {
  const { locale, topic } = await params;
  if (!isTopicSlug(topic)) return {};
  const data = getTopic(topic);
  return {
    title: tx(data.title, locale),
    description: tx(data.blurb, locale),
    alternates: buildAlternates(locale, `/learn/${topic}`),
  };
}

export default async function LearnTopicPage({
  params,
}: {
  params: Promise<{ locale: string; topic: string }>;
}) {
  const { locale, topic } = await params;
  if (!isTopicSlug(topic)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "learn" });
  const data = getTopic(topic);

  return (
    <div>
      <section className="bg-gradient-to-br from-[#287a38] via-[#4f9d2f] to-[#91c83a] py-10 text-white sm:py-14">
        <Container>
          <div className="grid items-center gap-6 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <Link href="/learn" className="mb-3 inline-block text-sm text-white/85 underline-offset-4 hover:underline">
                {t("backToLearn")}
              </Link>
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-white/20">
                  <TopicIcon icon={data.icon} />
                </span>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl">{tx(data.title, locale)}</h1>
              </div>
              <p className="mt-4 max-w-2xl text-lg text-white/90">{tx(data.blurb, locale)}</p>
            </div>
            <ProgressSummary compact />
          </div>
        </Container>
      </section>

      <Container className="py-10 sm:py-14">
        {topic === "wudu" && <WuduLesson />}
        {topic === "prayer" && <PrayerLesson />}
        {topic === "aqeedah" && <AqeedahLesson />}
        {topic === "tajweed" && <TajweedLesson />}
        {topic === "quizzes" && <QuizzesView />}
        {topic === "paths" && <PathMap />}
        {data.status === "soon" && <ComingSoon topic={data} locale={locale} />}
      </Container>
    </div>
  );
}
