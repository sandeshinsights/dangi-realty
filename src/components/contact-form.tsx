"use client";

import { useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { primaryAgent } from "@/data/agents";

export type ContactFormVariant = "general" | "valuation" | "consultation";

const VARIANT_CONFIG: Record<
  ContactFormVariant,
  { topic: string; messageLabel: string; messagePlaceholder: string; submitLabel: string }
> = {
  general: {
    topic: "other",
    messageLabel: "How can I help?",
    messagePlaceholder: "I'm looking to buy / sell / rent…",
    submitLabel: "Send message",
  },
  valuation: {
    topic: "valuation",
    messageLabel: "Anything I should know about the property?",
    messagePlaceholder:
      "Recent updates, condition, when you're hoping to sell — whatever you think matters.",
    submitLabel: "Request my home valuation",
  },
  consultation: {
    topic: "consultation",
    messageLabel: "What would you like to talk about?",
    messagePlaceholder:
      "A quick call about getting started, timing, financing — and when you're usually free.",
    submitLabel: "Schedule a consultation",
  },
};

const TOPIC_OPTIONS = [
  { value: "buying", label: "Buying a home" },
  { value: "selling", label: "Selling a home" },
  { value: "renting", label: "Renting" },
  { value: "valuation", label: "What's my home worth?" },
  { value: "consultation", label: "Schedule a consultation" },
  { value: "other", label: "Something else" },
];

type Status = "idle" | "sending" | "sent" | "fallback";

const inputClasses =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-brass";

export function ContactForm({ variant = "general" }: { variant?: ContactFormVariant }) {
  const config = VARIANT_CONFIG[variant];
  const agent = primaryAgent;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(config.topic);
  const [propertyAddress, setPropertyAddress] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState(""); // honeypot

  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  const subject = `${TOPIC_OPTIONS.find((t) => t.value === topic)?.label ?? "Website inquiry"} — ${
    name || "website visitor"
  }`;
  const emailBody = [
    message,
    "",
    "—",
    `Name: ${name}`,
    email ? `Email: ${email}` : "",
    phone ? `Phone: ${phone}` : "",
    propertyAddress ? `Property: ${propertyAddress}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const mailtoHref = `mailto:${agent.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(emailBody)}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    agent.email
  )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("sending");
    setFieldErrors({});
    setFormError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          topic,
          propertyAddress,
          message,
          company,
        }),
      });

      if (response.ok) {
        setStatus("sent");
        return;
      }

      const data = await response.json().catch(() => ({}));

      if (data.error === "invalid" && data.fieldErrors) {
        setFieldErrors(data.fieldErrors);
        setStatus("idle");
        return;
      }

      if (data.error === "rate_limited") {
        setFormError(data.message ?? "Too many messages. Please try again in a minute.");
        setStatus("idle");
        return;
      }

      // not_configured / send_failed / anything else: hand the visitor a
      // working alternative rather than a dead end.
      setStatus("fallback");
    } catch {
      setStatus("fallback");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-brass/30 bg-brass-tint p-6 sm:p-8">
        <p className="font-display text-2xl font-semibold text-brass-deep">
          Thanks, {name.split(" ")[0] || "and talk soon"}.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          Your message is on its way to {agent.name}. He replies to most
          inquiries within one business day — often much sooner.
        </p>
        <p className="mt-4 text-sm text-ink-soft">
          Need an answer right now? Call{" "}
          <a href={`tel:${agent.phone}`} className="font-medium text-brass-deep underline">
            {agent.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  if (status === "fallback") {
    return (
      <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <p className="font-display text-xl font-semibold">
          Let&apos;s get this to {agent.name.split(" ")[0]} another way
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          The form couldn&apos;t send just now. Your message is saved below —
          pick whichever of these is easiest, or call and skip the typing.
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={`tel:${agent.phone}`}
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brass-deep"
          >
            Call {agent.phone}
          </a>
          <a
            href={mailtoHref}
            className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-brass hover:text-brass"
          >
            Open my email app
          </a>
          <a
            href={gmailHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-brass hover:text-brass"
          >
            Open in Gmail
          </a>
        </div>

        <div className="mt-6 rounded-xl border border-line bg-paper p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm">
              <span className="text-muted">Email </span>
              <span className="font-medium">{agent.email}</span>
            </p>
            <CopyButton value={agent.email} label="Copy address" copiedLabel="Address copied" />
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="text-sm text-muted">Your message</p>
            <CopyButton value={emailBody} label="Copy message" copiedLabel="Message copied" />
          </div>
          <pre className="mt-3 whitespace-pre-wrap break-words text-sm leading-relaxed text-ink-soft">
            {emailBody}
          </pre>
        </div>

        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-medium text-brass hover:text-brass-deep"
        >
          ← Back to the form
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Name</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            autoComplete="name"
            aria-invalid={Boolean(fieldErrors.name)}
            className={inputClasses}
          />
          {fieldErrors.name && (
            <span className="mt-1.5 block text-xs text-brass-deep">{fieldErrors.name}</span>
          )}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={Boolean(fieldErrors.email)}
            className={inputClasses}
          />
          {fieldErrors.email && (
            <span className="mt-1.5 block text-xs text-brass-deep">{fieldErrors.email}</span>
          )}
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Phone</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Optional"
            autoComplete="tel"
            className={inputClasses}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">I&apos;m interested in</span>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className={inputClasses}
          >
            {TOPIC_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {(variant === "valuation" || topic === "valuation") && (
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Property address</span>
          <input
            type="text"
            value={propertyAddress}
            onChange={(e) => setPropertyAddress(e.target.value)}
            placeholder="123 Main Street, Everett, MA"
            autoComplete="street-address"
            className={inputClasses}
          />
        </label>
      )}

      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">{config.messageLabel}</span>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={config.messagePlaceholder}
          aria-invalid={Boolean(fieldErrors.message)}
          className={inputClasses}
        />
        {fieldErrors.message && (
          <span className="mt-1.5 block text-xs text-brass-deep">{fieldErrors.message}</span>
        )}
      </label>

      {/* Honeypot — hidden from people, catnip for bots. */}
      <div className="hidden" aria-hidden="true">
        <label>
          Company
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </label>
      </div>

      {formError && (
        <p role="alert" className="text-sm text-brass-deep">
          {formError}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={sending}
          className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brass-deep disabled:cursor-not-allowed disabled:opacity-60"
        >
          {sending ? "Sending…" : config.submitLabel}
        </button>
        <p className="text-xs text-muted">
          Or call{" "}
          <a href={`tel:${agent.phone}`} className="font-medium text-brass">
            {agent.phone}
          </a>
          . No spam, ever.
        </p>
      </div>
    </form>
  );
}
