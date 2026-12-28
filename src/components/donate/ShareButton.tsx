"use client";

import { useState } from "react";
import { CheckIcon, ShareIcon, ShareLinkIcon } from "@/components/icons/DonationIcons";

/** Opens the device's share sheet, or copies the link where there isn't one. */
export function ShareButton({
  path,
  title,
  variant = "pill",
}: {
  path: string;
  title: string;
  /** "pill" next to a main button, "wide" to fill its row, "icon" beside social links. */
  variant?: "pill" | "wide" | "icon";
}) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = `${window.location.origin}${path}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Share sheet dismissed, or clipboard blocked by the browser.
    }
  };

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={share}
        className="bg-background hover:text-primary grid size-9 place-items-center rounded-full transition-colors duration-300"
      >
        {copied ? <CheckIcon className="size-4" /> : <ShareLinkIcon className="size-4" />}
        <span aria-live="polite" className="sr-only">
          {copied ? "Link copied" : "Share or copy link"}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={share}
      className={`border-primary text-primary hover:bg-primary/10 inline-flex items-center justify-center gap-2 rounded-full border px-6 text-base font-semibold transition-[background-color,scale] duration-300 active:scale-[0.97] ${
        variant === "wide" ? "h-13 shrink-0 lg:h-12 lg:flex-1" : "h-13"
      }`}
    >
      <span aria-live="polite">
        {copied ? "Link copied" : variant === "wide" ? "Share campaign" : "Share"}
      </span>
      {variant === "pill" &&
        (copied ? <CheckIcon className="size-5" /> : <ShareIcon className="size-5" />)}
    </button>
  );
}
