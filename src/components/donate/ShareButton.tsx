"use client";

import { useState } from "react";
import { CheckIcon, ShareIcon } from "@/components/icons/DonationIcons";

/** Opens the device's share sheet, or copies the page link where there isn't one. */
export function ShareButton() {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = `${window.location.origin}/donate`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "Donate to HerDeen", url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Share sheet dismissed, or clipboard blocked by the browser.
    }
  };

  return (
    <button
      type="button"
      onClick={share}
      className="border-primary text-primary hover:bg-primary/10 inline-flex h-13 items-center gap-2 rounded-full border px-6 text-base font-semibold transition-[background-color,scale] duration-300 active:scale-[0.97]"
    >
      <span aria-live="polite">{copied ? "Link copied" : "Share"}</span>
      {copied ? <CheckIcon className="size-5" /> : <ShareIcon className="size-5" />}
    </button>
  );
}
