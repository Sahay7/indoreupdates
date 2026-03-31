import Link from "next/link";
import { CATEGORIES } from "@/lib/types";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-xl font-bold text-[var(--color-primary)]">Indore</span>
              <span className="text-xl font-light">Updates</span>
            </Link>
            <p className="text-sm text-[var(--color-muted)]">
              Your go-to source for the latest news, events, and updates from Indore city.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Categories</h3>
            <div className="flex flex-col gap-2">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/${cat.slug}`}
                  className="text-sm text-[var(--color-muted)] hover:text-[var(--color-foreground)] transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">About</h3>
            <p className="text-sm text-[var(--color-muted)]">
              Indore Updates is a community-driven news platform covering everything about
              Indore — from city developments to food, culture, sports, and more.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--color-border)] text-center text-sm text-[var(--color-muted)]">
          &copy; {new Date().getFullYear()} Indore Updates. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
