"use client";

import { useEffect, useState } from "react";

/**
 * Copies text to the clipboard with visible confirmation. Used anywhere a
 * visitor might otherwise be stuck — e.g. an email address on a machine with
 * no mail client configured, where a mailto: link does nothing at all.
 */
export function CopyButton({
  value,
  label = "Copy",
  copiedLabel = "Copied",
  className = "",
}: {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      // Clipboard blocked (insecure context, permissions) — select it instead
      // so the visitor can copy manually.
      window.prompt("Copy this:", value);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className={`rounded-full border border-line px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-brass hover:text-brass ${className}`}
    >
      {copied ? copiedLabel : label}
    </button>
  );
}
