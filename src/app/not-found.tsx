import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start px-4 py-24 sm:px-6">
      <p className="text-sm font-medium uppercase tracking-wider text-brass">404</p>
      <h1 className="mt-2 font-display text-4xl font-semibold">
        This page has moved on
      </h1>
      <p className="mt-3 max-w-md text-ink-soft">
        Like a good listing, it didn&apos;t stay on the market long. Head back
        home or browse what&apos;s available now.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/"
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brass-deep"
        >
          Go home
        </Link>
        <Link
          href="/listings"
          className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-brass hover:text-brass"
        >
          View listings
        </Link>
      </div>
    </div>
  );
}
