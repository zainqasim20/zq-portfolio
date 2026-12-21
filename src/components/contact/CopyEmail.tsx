"use client";

import { useState } from "react";

export default function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
      <a href={`mailto:${email}`} className={`link-u [overflow-wrap:anywhere] ${className}`} data-cursor="Write">
        {email}
      </a>
      <button
        type="button"
        className="t-label rounded-full border border-line-strong px-3 py-2 text-fg-2 transition-colors hover:border-fg hover:text-fg"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            window.location.href = `mailto:${email}`;
          }
        }}
      >
        <span aria-live="polite">{copied ? "Copied ✓" : "Copy email"}</span>
      </button>
    </div>
  );
}
