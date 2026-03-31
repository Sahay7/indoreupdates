import Link from "next/link";
import Image from "next/image";
import { Article } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function ArticleCard({ article, featured = false }: { article: Article; featured?: boolean }) {
  return (
    <Link
      href={`/${article.category}/${article.slug}`}
      className={`group block rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] overflow-hidden hover:shadow-lg transition-all ${
        featured ? "md:col-span-2 md:grid md:grid-cols-2" : ""
      }`}
    >
      <div className={`relative ${featured ? "h-64 md:h-full" : "h-48"} overflow-hidden`}>
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
        />
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 text-xs font-semibold bg-[var(--color-primary)] text-white rounded-full">
            {article.category.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className={`font-bold group-hover:text-[var(--color-primary)] transition-colors ${featured ? "text-xl md:text-2xl" : "text-lg"}`}>
          {article.title}
        </h3>
        <p className="mt-2 text-sm text-[var(--color-muted)] line-clamp-2">
          {article.excerpt}
        </p>
        <div className="mt-4 flex items-center gap-3 text-xs text-[var(--color-muted)]">
          <span>{article.author}</span>
          <span>&middot;</span>
          <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
        </div>
      </div>
    </Link>
  );
}
