import Link from "next/link";

export function SectionHeading({
  eyebrow,
  title,
  href,
  linkLabel = "See all",
}: {
  eyebrow: string;
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="text-sm font-medium uppercase tracking-wider text-brass">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">{title}</h2>
      </div>
      {href && (
        <Link
          href={href}
          className="hidden shrink-0 text-sm font-medium text-brass hover:text-brass-deep sm:block"
        >
          {linkLabel} →
        </Link>
      )}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div>
      <p className="text-sm font-medium uppercase tracking-wider text-brass">{eyebrow}</p>
      <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">{title}</h1>
      {intro && <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{intro}</p>}
    </div>
  );
}
