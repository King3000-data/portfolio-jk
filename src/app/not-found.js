import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-sm text-accent">404 · no matching rows</p>
        <h1 className="mt-3 font-display text-4xl font-bold sm:text-6xl">This page isn&apos;t in the dataset.</h1>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-[var(--fg)] px-6 py-3 font-semibold text-[var(--bg)]">
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
