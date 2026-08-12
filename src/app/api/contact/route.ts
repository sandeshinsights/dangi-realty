import { primaryAgent } from "@/data/agents";

/**
 * Contact / lead intake.
 *
 * Sends the inquiry to the agent's inbox through Resend (https://resend.com),
 * called over plain HTTPS so the project stays dependency-free.
 *
 * Required environment variables:
 *   RESEND_API_KEY     — API key from the Resend dashboard
 *   CONTACT_FROM_EMAIL — verified sender, e.g. "Website <leads@yourdomain.com>"
 *   CONTACT_TO_EMAIL   — optional; defaults to the agent's email
 *
 * With no API key configured the route answers 503 `not_configured`, and the
 * form falls back to opening the visitor's mail client. Nothing silently
 * disappears either way.
 */

const RESEND_ENDPOINT = "https://api.resend.com/emails";

/** Simple per-IP throttle. Best-effort only — resets when the instance does. */
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT_MAX;
}

const TOPIC_LABELS: Record<string, string> = {
  buying: "Buying a home",
  selling: "Selling a home",
  renting: "Renting",
  valuation: "Home valuation request",
  consultation: "Consultation request",
  other: "General question",
};

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
  topic?: unknown;
  propertyAddress?: unknown;
  /** Honeypot — real people never see this field, bots fill it in. */
  company?: unknown;
}

function asString(value: unknown, maxLength: number): string {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function looksLikeEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return Response.json(
      { error: "rate_limited", message: "Too many messages. Please try again in a minute." },
      { status: 429 }
    );
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: pretend it worked so bots do not learn anything.
  if (asString(payload.company, 100)) {
    return Response.json({ ok: true });
  }

  const name = asString(payload.name, 120);
  const email = asString(payload.email, 200);
  const phone = asString(payload.phone, 40);
  const message = asString(payload.message, 5000);
  const propertyAddress = asString(payload.propertyAddress, 200);
  const topicKey = asString(payload.topic, 40);
  const topic = TOPIC_LABELS[topicKey] ?? TOPIC_LABELS.other;

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Please enter your name.";
  if (!message) fieldErrors.message = "Please tell me a little about what you need.";
  if (!email && !phone) {
    fieldErrors.email = "Add an email or a phone number so I can reply.";
  } else if (email && !looksLikeEmail(email)) {
    fieldErrors.email = "That email address doesn't look right.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return Response.json({ error: "invalid", fieldErrors }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || primaryAgent.email;

  if (!apiKey || !from) {
    return Response.json(
      {
        error: "not_configured",
        message: "Email delivery isn't set up yet on this site.",
      },
      { status: 503 }
    );
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email || "—"],
    ["Phone", phone || "—"],
    ["Topic", topic],
  ];
  if (propertyAddress) rows.push(["Property", propertyAddress]);

  const text = [
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    message,
  ].join("\n");

  const html = `
    <div style="font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#1b2431;line-height:1.6">
      <h2 style="margin:0 0 16px;font-size:18px">New website inquiry</h2>
      <table style="border-collapse:collapse;margin-bottom:20px;font-size:14px">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:2px 16px 2px 0;color:#66707d">${label}</td><td style="padding:2px 0"><strong>${escapeHtml(value)}</strong></td></tr>`
          )
          .join("")}
      </table>
      <div style="white-space:pre-wrap;border-left:3px solid #96743f;padding-left:14px;font-size:15px">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `${topic} — ${name}`,
        text,
        html,
        ...(email && looksLikeEmail(email) ? { reply_to: email } : {}),
      }),
    });

    if (!response.ok) {
      const detail = await response.text();
      console.error("Resend rejected the message:", response.status, detail);
      return Response.json({ error: "send_failed" }, { status: 502 });
    }
  } catch (error) {
    console.error("Contact form send failed:", error);
    return Response.json({ error: "send_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
