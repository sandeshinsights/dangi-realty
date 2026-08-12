import type { Agent } from "@/lib/types";

// Contact details were provided by the owner. The bio is placeholder copy —
// have Kailas review/replace it before launch.
export const agents: Agent[] = [
  {
    id: "kailas-jang-dangi",
    name: "Kailas Jang Dangi",
    title: "Real Estate Agent",
    phone: "617-249-6653",
    email: "dangireal@gmail.com",
    bio: "Kailas helps buyers, sellers, and investors across the Greater Boston area, with deep roots in Everett and Malden. Known for straight answers and steady follow-through, he guides clients through every step — from the first showing to the closing table.",
    areasServed: ["Everett", "Malden", "Medford", "Revere", "Chelsea", "Melrose"],
  },
];

export function getAgent(id: string): Agent | undefined {
  return agents.find((a) => a.id === id);
}
