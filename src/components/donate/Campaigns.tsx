"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRightIcon } from "@/components/icons/DonationIcons";
import { Reveal } from "@/components/ui/Reveal";
import { campaigns, categories, featuredCampaign, type Category } from "@/lib/campaigns";
import { CampaignCard, categoryIcons } from "./CampaignCard";
import { ShareButton } from "./ShareButton";

const listed = campaigns.filter((c) => c.listed && c !== featuredCampaign);
const filters = ["All", ...categories] as const;

function FeaturedCampaign() {
  const { slug, title, about, image, imageAlt } = featuredCampaign;

  return (
    <article className="border-border flex flex-col overflow-hidden rounded-3xl border xl:min-h-[27rem] xl:flex-row">
      <div className="relative h-50 shrink-0 sm:h-80 xl:h-auto xl:w-[31.875rem]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1280px) 32rem, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 pb-6 xl:p-15 xl:pb-13">
        <h3 className="text-foreground text-2xl leading-[1.3] font-semibold tracking-tight xl:text-[2.5rem] xl:leading-[1.25]">
          <Link href={`/donate/${slug}`}>{title}</Link>
        </h3>
        <p className="text-muted-foreground mt-3 text-base xl:text-xl xl:leading-[1.875rem]">
          {about}
        </p>
        <div className="mt-6 flex flex-wrap gap-3 xl:mt-auto">
          <Link
            href={`/donate/${slug}/give`}
            className="bg-primary text-primary-foreground inline-flex h-13 items-center gap-2 rounded-full px-6 text-base font-semibold transition-[box-shadow,filter,scale] duration-300 hover:shadow-[0_10px_24px_-8px_rgb(188_102_255/0.75)] hover:brightness-105 active:scale-[0.97]"
          >
            Support HerDeen
            <ArrowUpRightIcon className="size-5" />
          </Link>
          <ShareButton path={`/donate/${slug}`} title={title} />
        </div>
      </div>
    </article>
  );
}

export function Campaigns() {
  const [filter, setFilter] = useState<"All" | Category>("All");
  const shown = listed.filter((c) => filter === "All" || c.category === filter);

  return (
    <section
      id="campaigns"
      aria-labelledby="campaigns-heading"
      className="scroll-mt-16 overflow-x-clip px-5 py-14 lg:px-[9.38rem] lg:py-25"
    >
      <Reveal className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <h2
            id="campaigns-heading"
            className="text-foreground text-2xl leading-tight font-semibold tracking-tight lg:text-[2rem]"
          >
            Active campaigns
          </h2>
          <p className="text-muted-foreground mt-2 text-base">
            Pick a cause. Give in under a minute.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter campaigns"
          className="-mx-5 flex [scrollbar-width:none] gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0"
        >
          {filters.map((f) => {
            const Icon = f === "All" ? null : categoryIcons[f];
            return (
              <button
                key={f}
                type="button"
                aria-pressed={f === filter}
                onClick={() => setFilter(f)}
                className={`focus-visible:outline-primary flex h-[2.6875rem] shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 ${
                  f === filter
                    ? "bg-primary text-primary-foreground border-transparent"
                    : "border-border text-muted-foreground hover:text-foreground bg-white"
                }`}
              >
                {Icon && <Icon className="size-4" />}
                {f}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* The key replays the fade when the filter changes. */}
      <div key={filter} className="mt-6 flex flex-col gap-6 lg:mt-8 lg:gap-8">
        {filter === "All" && (
          <Reveal>
            <FeaturedCampaign />
          </Reveal>
        )}

        {/* Swipeable row on small screens, three columns on desktop. */}
        <Reveal>
          <ul className="-mx-5 flex snap-x scroll-px-5 [scrollbar-width:none] gap-4 overflow-x-auto px-5 lg:-mx-[9.38rem] lg:scroll-px-[9.38rem] lg:px-[9.38rem] xl:mx-0 xl:grid xl:grid-cols-3 xl:gap-6 xl:px-0">
            {shown.map((c) => (
              <li key={c.slug} className="w-72 shrink-0 snap-start sm:w-80 xl:w-auto">
                <CampaignCard campaign={c} />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
