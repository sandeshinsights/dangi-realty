import type { Metadata } from "next";
import { PageHeader } from "@/components/section-heading";
import { TestimonialEmptyState, TestimonialGrid } from "@/components/testimonial-list";
import { primaryAgent } from "@/data/agents";
import { testimonials } from "@/data/testimonials";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "What clients say about working with Kailas Dangi across Everett, Malden, Revere, and Massachusetts.",
};

export default function TestimonialsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
      <PageHeader
        eyebrow="Client reviews"
        title="What clients say"
        intro="Real reviews from people who bought or sold with me — published with their permission."
      />

      <div className="mt-10">
        {testimonials.length > 0 ? (
          <TestimonialGrid testimonials={testimonials} />
        ) : (
          <TestimonialEmptyState agentName={primaryAgent.name.split(" ")[0]} />
        )}
      </div>
    </div>
  );
}
