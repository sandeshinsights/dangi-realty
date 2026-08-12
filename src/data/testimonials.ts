import type { Testimonial } from "@/lib/types";

// ⚠️ EMPTY ON PURPOSE. Client reviews must be real and published with the
// client's permission — never write placeholder testimonials, even as filler.
//
// To add one, paste the review as the client wrote it:
//   { id: "j-r-everett", author: "Jessica R.", context: "Buyer, Everett",
//     quote: "…", date: "2026-03-14" }
//
// Good sources: Zillow, Google Business Profile, or a short note asked for
// after closing. Sections that render testimonials hide themselves while this
// array is empty, so the site stays honest until real reviews come in.
export const testimonials: Testimonial[] = [];
