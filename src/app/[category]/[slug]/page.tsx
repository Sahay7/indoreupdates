import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getAllArticles, getArticleBySlug } from "@/lib/articles";
import { formatDate } from "@/lib/utils";
import { CATEGORIES } from "@/lib/types";
import type { Metadata } from "next";

type Props = { params: Promise<{ category: string; slug: string }> };

export function generateStaticParams() {
  const articles = getAllArticles();
  return articles.map((a) => ({ category: a.category, slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      images: [{ url: article.image }],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.image],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { category, slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.category !== category) notFound();

  const cat = CATEGORIES.find((c) => c.slug === category);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: article.image,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: { "@type": "Person", name: article.author },
    publisher: {
      "@type": "Organization",
      name: "Indore Updates",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <div className="flex items-center gap-2 text-sm text-[var(--color-muted)] mb-4">
            <Link href="/" className="hover:text-[var(--color-foreground)]">Home</Link>
            <span>/</span>
            <Link href={`/${category}`} className="hover:text-[var(--color-foreground)]">
              {cat?.name ?? category}
            </Link>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold">{article.title}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-[var(--color-muted)]">
            <span>By {article.author}</span>
            <span>&middot;</span>
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
          </div>
          {article.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs bg-[var(--color-card)] border border-[var(--color-border)] rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="relative h-64 md:h-96 rounded-xl overflow-hidden mb-8">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 800px"
          />
        </div>

        <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: article.content }} />
      </article>
    </>
  );
}
