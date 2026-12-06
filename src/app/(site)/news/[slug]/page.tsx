import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Calendar, Clock, Eye, User } from "lucide-react";
import { ArticleCard, CategoryBadge } from "@/components/news/article-card";
import { BookmarkButton } from "@/components/news/bookmark-button";
import { CommentsSection } from "@/components/news/comments-section";
import { ReaderControls } from "@/components/news/reader-controls";
import { ReadingProgress } from "@/components/news/reading-progress";
import { SectionHeading } from "@/components/news/section-heading";
import { ShareButtons } from "@/components/news/share-buttons";
import { ViewCounter } from "@/components/news/view-counter";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Container } from "@/components/shared/container";
import { JsonLd } from "@/components/shared/json-ld";
import { WithParams } from "@/components/shared/with-params";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/site";
import {
  getAllPublishedSlugs,
  getArticleBySlug,
  getRelatedArticles,
} from "@/db/queries";
import { formatPersianDate, formatPersianNumber, toPersianDigits } from "@/lib/persian";
import { absoluteUrl } from "@/lib/url";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllPublishedSlugs();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "خبر پیدا نشد", robots: { index: false } };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/news/${article.slug}` },
    openGraph: {
      type: "article",
      url: `/news/${article.slug}`,
      title: article.title,
      description: article.excerpt,
      publishedTime: article.publishedAt
        ? new Date(article.publishedAt).toISOString()
        : undefined,
      modifiedTime: new Date(article.updatedAt).toISOString(),
      authors: [article.author.name],
      section: article.category.title,
      tags: article.tags.map((t) => t.title),
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
    },
  };
}

async function ArticleContent({ slug }: { slug: string }) {
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const related = await getRelatedArticles(article.id, article.categoryId, 3);
  const url = absoluteUrl(`/news/${article.slug}`);
  const published = article.publishedAt ? new Date(article.publishedAt) : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: article.coverImage ? [absoluteUrl(article.coverImage)] : undefined,
    datePublished: published?.toISOString(),
    dateModified: new Date(article.updatedAt).toISOString(),
    articleSection: article.category.title,
    inLanguage: "fa-IR",
    author: { "@type": "Person", name: article.author.name },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ReadingProgress targetId="article-body" />
      <ViewCounter slug={article.slug} />

      <article>
        <Container className="reader-narrow max-w-4xl pt-6 lg:pt-10">
          <Breadcrumbs
            items={[
              { title: article.category.title, href: `/category/${article.category.slug}` },
              { title: article.title },
            ]}
          />

          <header className="mt-6 flex flex-col items-start gap-4">
            <CategoryBadge slug={article.category.slug} title={article.category.title} />
            <h1 className="text-3xl font-black leading-[1.7] sm:text-4xl">
              {article.title}
            </h1>
            <p className="text-lg leading-9 text-muted-foreground">{article.excerpt}</p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y py-3 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <User className="size-4" aria-hidden />
                {article.author.name}
              </span>
              {published && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="size-4" aria-hidden />
                  <time dateTime={published.toISOString()}>
                    {formatPersianDate(published, "full")}
                  </time>
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <Clock className="size-4" aria-hidden />
                {toPersianDigits(article.readingTime)} دقیقه مطالعه
              </span>
              <span className="flex items-center gap-1.5">
                <Eye className="size-4" aria-hidden />
                {formatPersianNumber(article.views)} بازدید
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <BookmarkButton slug={article.slug} />
              <ReaderControls />
            </div>
          </header>

          {article.coverImage && (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl bg-muted">
              <Image
                src={article.coverImage}
                alt={article.coverAlt || article.title}
                fill
                priority
                sizes="(min-width: 1024px) 896px, 100vw"
                className="object-cover"
              />
            </div>
          )}

          <div
            id="article-body"
            className="article-body mt-10"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {article.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold">برچسب‌ها:</span>
              {article.tags.map((t) => (
                <Link
                  key={t.slug}
                  href={`/tag/${t.slug}`}
                  className="rounded-full border px-3 py-1 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {t.title}
                </Link>
              ))}
            </div>
          )}

          <Separator className="my-8" />
          <ShareButtons url={url} title={article.title} />

          <div className="reader-hide mt-8 flex items-center gap-4 rounded-2xl border bg-card p-5">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary/10 text-xl font-black text-primary">
              {article.author.name.charAt(0)}
            </span>
            <div>
              <p className="font-bold">{article.author.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{article.authorBio}</p>
            </div>
          </div>

          <Suspense fallback={null}>
            <CommentsSection articleId={article.id} />
          </Suspense>
        </Container>
      </article>

      {related.length > 0 && (
        <Container className="reader-hide mt-16">
          <SectionHeading title="خبرهای مرتبط" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </Container>
      )}
    </>
  );
}

export default function ArticlePage({ params }: Props) {
  return (
    <WithParams params={params}>
      {({ slug }) => <ArticleContent slug={slug} />}
    </WithParams>
  );
}