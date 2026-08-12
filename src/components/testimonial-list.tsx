import Link from "next/link";
import type { Testimonial } from "@/lib/types";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-sm">
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="text-brass/40"
        fill="currentColor"
      >
        <path d="M9.5 5C6.5 6.8 5 9.6 5 13.4V19h6v-6H8.2c0-2.3.9-4 2.8-5.2L9.5 5Zm9 0C15.5 6.8 14 9.6 14 13.4V19h6v-6h-2.8c0-2.3.9-4 2.8-5.2L18.5 5Z" />
      </svg>
      <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">
        {testimonial.quote}
      </blockquote>
      <figcaption className="mt-5 border-t border-line pt-4">
        <span className="block font-medium">{testimonial.author}</span>
        {testimonial.context && (
          <span className="block text-sm text-muted">{testimonial.context}</span>
        )}
      </figcaption>
    </figure>
  );
}

/**
 * Renders nothing while there are no real reviews yet — a testimonial section
 * with invented quotes would be worse than no section at all.
 */
export function TestimonialGrid({ testimonials }: { testimonials: Testimonial[] }) {
  if (testimonials.length === 0) return null;

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((testimonial) => (
        <TestimonialCard key={testimonial.id} testimonial={testimonial} />
      ))}
    </div>
  );
}

export function TestimonialEmptyState({ agentName }: { agentName: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-surface p-10 text-center sm:p-14">
      <p className="font-display text-2xl font-semibold">Reviews are on the way</p>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
        {agentName} is gathering written reviews from recent clients rather than
        posting anything he can&apos;t attribute. If you&apos;ve worked with him
        and would like to share your experience, he&apos;d be glad to hear it.
      </p>
      <Link
        href="/contact"
        className="mt-6 inline-block rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brass-deep"
      >
        Share your experience
      </Link>
    </div>
  );
}
