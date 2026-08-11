"use client";

import { useState } from "react";
import { agents } from "@/data/agents";

// v1 has no backend: the form composes an email in the visitor's mail app.
// Swap the submit handler for an API route / form service when ready.
export function ContactForm() {
  const agent = agents[0];
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Website inquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(
      `${message}\n\n—\nName: ${name}\nPhone: ${phone}`
    );
    window.location.href = `mailto:${agent.email}?subject=${subject}&body=${body}`;
  }

  const inputClasses =
    "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-brass";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Name</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className={inputClasses}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium">Phone</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Optional"
            className={inputClasses}
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">
          How can we help?
        </span>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="I'm looking to buy / sell / rent…"
          className={inputClasses}
        />
      </label>
      <button
        type="submit"
        className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brass-deep"
      >
        Send message
      </button>
      <p className="text-xs text-muted">
        Sending opens your email app addressed to {agent.email}. Prefer to
        talk? Call{" "}
        <a href={`tel:${agent.phone}`} className="font-medium text-brass">
          {agent.phone}
        </a>
        .
      </p>
    </form>
  );
}
