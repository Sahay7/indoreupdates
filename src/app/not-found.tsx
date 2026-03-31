import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-24 text-center">
      <h1 className="text-6xl font-bold text-[var(--color-primary)]">404</h1>
      <p className="mt-4 text-xl text-[var(--color-muted)]">Page not found</p>
      <Link
        href="/"
        className="inline-block mt-8 px-6 py-3 bg-[var(--color-primary)] text-white rounded-lg hover:bg-[var(--color-primary-dark)] transition-colors"
      >
        Go Home
      </Link>
    </div>
  );
}
