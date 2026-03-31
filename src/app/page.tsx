import Link from "next/link";
import { getAllArticles, getFeaturedArticles } from "@/lib/articles";
import { ArticleCard } from "@/components/ArticleCard";
import { CATEGORIES } from "@/lib/types";

export default function HomePage() {
  const articles = getAllArticles();
  const featured = getFeaturedArticles();
  const latest = articles.slice(0, 6);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold">
          Stay Updated with{" "}
          <span className="text-[var(--color-primary)]">Indore</span>
        </h1>
        <p className="mt-4 text-lg text-[var(--color-muted)] max-w-2xl mx-auto">
          Your daily dose of news, events, food, culture, and everything happening in the cleanest city of India.
        </p>
      </section>

      {/* Featured Articles */}
      {featured.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Featured</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featured.slice(0, 3).map((article, i) => (
              <ArticleCard key={article.id} article={article} featured={i === 0} />
            ))}
          </div>
        </section>
      )}

      {/* Latest Articles */}
      {latest.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Latest Updates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latest.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>
      )}

      {/* Empty State */}
      {articles.length === 0 && (
        <section className="text-center py-16">
          <p className="text-xl text-[var(--color-muted)]">No articles yet.</p>
          <Link
            href="/admin"
            className="inline-block mt-4 px-6 py-3 bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-primary-dark)] transition-colors"
          >
            Create your first article
          </Link>
        </section>
      )}

      {/* Categories */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Browse by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/${cat.slug}`}
              className="p-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-card)] hover:bg-[var(--color-card-hover)] hover:shadow-md transition-all text-center"
            >
              <h3 className="font-semibold">{cat.name}</h3>
              <p className="mt-1 text-sm text-[var(--color-muted)]">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
