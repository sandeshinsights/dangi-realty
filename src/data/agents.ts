import type { Agent } from "@/lib/types";

// Contact details, title, service area, and languages were provided by the
// owner and are real.
// ⚠️ The bio and story below are PLACEHOLDER copy — have Kailas review and
// replace them before launch.
//
// Deliberately left unset until Kailas confirms them (see src/lib/types.ts):
//   designation   — only set to "REALTOR®" if he is a NAR member
//   licenseNumber — MA license number, should be shown on the site
export const agents: Agent[] = [
  {
    id: "kailas-jang-dangi",
    name: "Kailas Dangi",
    title: "Real Estate Professional",
    phone: "617-249-6653",
    email: "dangireal@gmail.com",
    bio: "Kailas helps buyers, sellers, and investors across Massachusetts, with deep roots in Everett, Malden, and Revere. Known for straight answers and steady follow-through, he guides clients through every step — from the first showing to the closing table.",
    story: [
      "I got into real estate for a simple reason: buying a home is the biggest financial decision most people ever make, and too many of them go through it without anyone in their corner who will give them a straight answer.",
      "I work across Everett, Malden, and Revere — the communities I know street by street — and with clients all over Massachusetts. Whether you are buying your first condo, selling the house you raised a family in, or adding a two-family to your portfolio, you get the same thing from me: honest numbers, quick responses, and no pressure to move faster than you are ready to.",
      "I work with clients in English, Hindi, Bengali, and Nepali, so the details never get lost in translation. If you are just starting to think about a move and want to talk it through with no obligation, that is exactly the conversation I like having.",
    ],
    // Home base first; he takes clients statewide (see SERVICE_AREA in src/lib/site.ts).
    areasServed: [
      "Everett",
      "Malden",
      "Revere",
      "Arlington",
      "Medford",
      "Chelsea",
      "Melrose",
    ],
    languages: ["English", "Hindi", "Bengali", "Nepali"],
    // Owner-supplied headshot. He sits on the right of the frame, so the round
    // avatars use the "face" crop — see src/components/agent-portrait.tsx.
    photo: "/kailas-dangi.jpg",
  },
];

export const primaryAgent = agents[0];

export function getAgent(id: string): Agent | undefined {
  return agents.find((a) => a.id === id);
}
