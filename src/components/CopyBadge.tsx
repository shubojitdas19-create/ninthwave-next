"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyBadgeProps {
  label: string;
  value: string;
}

export default function CopyBadge({ label, value }: CopyBadgeProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={`Copy ${label}`}
      className="inline-flex items-center gap-1.5 rounded-md border border-teal/15 bg-navy/70 px-2.5 py-1 text-[11px] font-mono-tech text-storm transition-colors hover:border-teal/40 hover:text-cloud cursor-pointer"
    >
      {copied ? (
        <>
          <Check className="h-3 w-3 text-gold" />
          <span className="text-gold">Copied</span>
        </>
      ) : (
        <>
          <Copy className="h-3 w-3 text-teal" />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
