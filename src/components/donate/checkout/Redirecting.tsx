"use client";

import { useEffect } from "react";
import { LockIcon, MosqueIcon, ShieldIcon } from "@/components/icons/DonationIcons";
import type { Campaign } from "@/lib/campaigns";
import { describeSchedule, naira, processingFee, type Schedule } from "@/lib/donation";

export function Redirecting({
  campaign,
  amount,
  schedule,
  url,
}: {
  campaign: Campaign;
  amount: number;
  schedule: Schedule;
  url: string;
}) {
  // Long enough to read where you're being sent, short enough not to feel like waiting.
  useEffect(() => {
    const timer = setTimeout(() => window.location.assign(url), 1500);
    return () => clearTimeout(timer);
  }, [url]);

  return (
    <section className="border-border mx-auto max-w-[35rem] rounded-3xl border px-5 py-10 text-center lg:mt-6 lg:rounded-[1.75rem] lg:p-12">
      <div className="text-primary relative mx-auto grid size-34 place-items-center">
        <svg
          aria-hidden="true"
          viewBox="0 0 136 136"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          className="absolute inset-0 animate-spin [animation-duration:1.6s]"
        >
          <circle cx="68" cy="68" r="65" strokeOpacity="0.1" />
          <path d="M68 3a65 65 0 0 1 32.5 121.3" />
        </svg>
        <span className="bg-primary/10 grid size-25 place-items-center rounded-full">
          <LockIcon className="size-11" />
        </span>
      </div>

      <h1
        tabIndex={-1}
        className="text-foreground mt-9 text-2xl leading-[1.25] font-semibold tracking-tight outline-none lg:text-[2.5rem] lg:leading-[1.25]"
      >
        Taking you to <br />
        secure payment
      </h1>
      <p className="text-muted-foreground mt-3 text-base">Hold on, this takes a few seconds.</p>

      <div className="bg-background mt-9 flex items-center gap-4 rounded-[1.125rem] p-4 text-left lg:px-5">
        <span className="text-primary grid size-11 shrink-0 place-items-center rounded-full bg-white">
          <MosqueIcon className="size-5.5" />
        </span>
        <div className="flex-1 text-sm">
          <p className="text-foreground font-medium">{campaign.title}</p>
          <p className="text-muted-foreground">{describeSchedule(schedule)}</p>
        </div>
        <p className="text-primary text-base font-semibold lg:text-xl">
          {naira(amount + processingFee(amount))}
        </p>
      </div>

      <p className="text-muted-foreground mt-9 flex items-center justify-center gap-2 text-sm">
        <ShieldIcon className="size-4" />
        Secured by
        <span className="border-border text-foreground rounded-full border px-3 py-1.5 font-semibold">
          Paystack
        </span>
      </p>

      <p className="text-muted-foreground mt-9 text-base">
        Not redirected?{" "}
        <a href={url} className="text-primary font-medium">
          Continue to payment
        </a>
      </p>
    </section>
  );
}
