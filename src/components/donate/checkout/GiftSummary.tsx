"use client";

import Image from "next/image";
import { CalendarIcon } from "@/components/icons/DonationIcons";
import type { Campaign } from "@/lib/campaigns";
import {
  describeSchedule,
  formatDate,
  naira,
  nextGiftDate,
  processingFee,
  type Schedule,
} from "@/lib/donation";

export function GiftSummary({
  campaign,
  amount,
  schedule,
}: {
  campaign: Campaign;
  amount: number;
  schedule: Schedule;
}) {
  const fee = processingFee(amount);
  // Only read the clock once a repeating gift is chosen, so the page itself can be prerendered.
  const next = schedule.every === "once" ? null : nextGiftDate(schedule, new Date());
  const rows = [
    { label: "Gift", value: naira(amount) },
    { label: "Frequency", value: describeSchedule(schedule) },
    { label: "Fee covered", value: naira(fee) },
  ];

  return (
    <aside
      aria-label="Your gift"
      className="border-border overflow-hidden rounded-3xl border bg-white"
    >
      <div className="relative h-35 lg:h-37.5">
        <Image
          src={campaign.image}
          alt=""
          fill
          loading="eager"
          sizes="(min-width: 1024px) 24rem, 100vw"
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <h2 className="text-foreground text-base leading-7 font-semibold lg:text-xl">
          {campaign.title}
        </h2>
        <p className="text-muted-foreground text-sm">by {campaign.organiser.name}</p>

        <dl className="border-border mt-5 space-y-4.5 border-y py-4.5">
          {rows.map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground text-sm">{label}</dt>
              <dd className="text-foreground text-right text-base font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4.5 flex items-center justify-between gap-4">
          <span className="text-foreground text-sm font-medium">Total today</span>
          <span className="text-primary text-base font-semibold lg:text-xl">
            {naira(amount + fee)}
          </span>
        </p>

        {next && (
          <p className="bg-accent/10 text-accent mt-4 inline-flex h-7.25 items-center gap-1.5 rounded-full px-3 text-xs font-medium">
            <CalendarIcon className="size-3.5" />
            Next gift: {formatDate(next)}
          </p>
        )}
      </div>
    </aside>
  );
}
