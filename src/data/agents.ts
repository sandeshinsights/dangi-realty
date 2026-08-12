import type { Agent } from "@/lib/types";

// Contact details were provided by the owner and are real.
// ⚠️ The bio, story, and languages below are PLACEHOLDER copy — have Kailas
// review and replace them before launch.
//
// Deliberately left unset until Kailas confirms them (see src/lib/types.ts):
//   designation   — only set to "REALTOR®" if he is a NAR member
//   licenseNumber — MA license number, should be shown on the site
export const agents: Agent[] = [
  {
    id: "kailas-jang-dangi",
    name: "Kailas Dangi",
    title: "Real Estate Agent",
    phone: "617-249-6653",
    email: "dangireal@gmail.com",
    bio: "Kailas helps buyers, sellers, and investors across the Greater Boston area, with deep roots in Everett and Malden. Known for straight answers and steady follow-through, he guides clients through every step — from the first showing to the closing table.",
    story: [
      "I got into real estate for a simple reason: buying a home is the biggest financial decision most people ever make, and too many of them go through it without anyone in their corner who will give them a straight answer.",
      "I work across Everett, Malden, and the surrounding communities — the neighborhoods I know street by street. Whether you are buying your first condo, selling the house you raised a family in, or adding a two-family to your portfolio, you get the same thing from me: honest numbers, quick responses, and no pressure to move faster than you are ready to.",
      "If you are just starting to think about a move and want to talk it through with no obligation, that is exactly the conversation I like having.",
    ],
    areasServed: ["Everett", "Malden", "Medford", "Revere", "Chelsea", "Melrose"],
    languages: ["English", "Nepali"],
    // Owner-supplied headshot. He sits on the right of the frame, so the round
    // avatars use the "face" crop — see src/components/agent-portrait.tsx.
    photo: "/kailas-dangi.jpg",
  },
];

export const primaryAgent = agents[0];

export function getAgent(id: string): Agent | undefined {
  return agents.find((a) => a.id === id);
}
