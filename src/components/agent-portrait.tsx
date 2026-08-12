import Image from "next/image";
import type { Agent } from "@/lib/types";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * How the headshot is framed:
 *
 * - "full" keeps the whole photo, biased toward the subject. Kailas stands on
 *   the right of the frame with the brokerage sign on the left, so a centred
 *   crop would slice into him — `object-[78%_center]` favours his side and
 *   trims the sign instead.
 * - "face" zooms to head-and-shoulders for the small round avatars, where the
 *   full frame would render his face just a few pixels wide. The transform
 *   origin is chosen so his face lands in the middle of the circle; see
 *   PHOTO_FOCUS below if the photo is ever replaced.
 */
type Crop = "full" | "face";

/**
 * Where the subject's face sits in the source image, as a fraction of width
 * and height. Update these two numbers (and nothing else) when a new headshot
 * is dropped in — the zoom maths below is derived from them.
 */
const PHOTO_FOCUS = { x: 0.75, y: 0.36 };
const FACE_ZOOM = 2.2;

// Solve O + S(F − O) = 0.5 for the transform origin O that centres the face.
const originX = (0.5 - FACE_ZOOM * PHOTO_FOCUS.x) / (1 - FACE_ZOOM);
const originY = (0.5 - FACE_ZOOM * PHOTO_FOCUS.y) / (1 - FACE_ZOOM);

const cropStyles: Record<Crop, { className: string; style?: React.CSSProperties }> = {
  full: { className: "object-cover", style: { objectPosition: "78% center" } },
  face: {
    className: "object-cover",
    style: {
      transform: `scale(${FACE_ZOOM})`,
      transformOrigin: `${(originX * 100).toFixed(1)}% ${(originY * 100).toFixed(1)}%`,
    },
  },
};

/**
 * Headshot when `agent.photo` is set, initials monogram until then.
 * Never fall back to a stock photo of a person for a real agent.
 */
export function AgentPortrait({
  agent,
  className = "",
  rounded = "rounded-full",
  sizes = "(max-width: 640px) 40vw, 320px",
  priority = false,
  crop = "full",
}: {
  agent: Agent;
  className?: string;
  rounded?: string;
  sizes?: string;
  priority?: boolean;
  crop?: Crop;
}) {
  if (agent.photo) {
    const framing = cropStyles[crop];
    return (
      <div className={`relative overflow-hidden bg-brass-tint ${rounded} ${className}`}>
        <Image
          src={agent.photo}
          alt={agent.name}
          fill
          sizes={sizes}
          priority={priority}
          className={framing.className}
          style={framing.style}
        />
      </div>
    );
  }

  return (
    <div
      className={`flex items-center justify-center bg-brass-tint font-display font-semibold text-brass-deep ${rounded} ${className}`}
      aria-label={agent.name}
    >
      <span className="text-[38%] leading-none">{initials(agent.name)}</span>
    </div>
  );
}
