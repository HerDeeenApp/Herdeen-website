import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import {
  DonorsIcon,
  OrganisationIcon,
  PartnerIcon,
  RamadanIcon,
  SadaqahIcon,
} from "@/components/icons/DonationIcons";
import type { Campaign, Category } from "@/lib/campaigns";
import { nairaShort } from "@/lib/donation";

export const categoryIcons: Record<Category, ComponentType<{ className?: string }>> = {
  Sadaqah: SadaqahIcon,
  Ramadan: RamadanIcon,
  Partner: PartnerIcon,
};

export function CampaignCard({ campaign }: { campaign: Campaign }) {
  const { slug, title, organiser, category, image, imageAlt } = campaign;
  const { raised, goal, donors } = campaign.progress ?? { raised: 0, goal: 1, donors: 0 };
  const Icon = categoryIcons[category];
  const percent = Math.min(100, Math.round((raised / goal) * 100));

  return (
    <article className="group border-border relative flex h-full flex-col overflow-hidden rounded-3xl border bg-white">
      <div className="relative h-55 shrink-0 overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 1280px) 30vw, 23rem"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <p className="text-primary absolute top-4 left-4 flex h-[2.0625rem] items-center gap-1.5 rounded-full bg-white px-3 text-sm font-medium">
          <Icon className="size-4" />
          {category}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-foreground text-xl leading-7 font-semibold">
          {/* The link covers the whole card; the Donate button sits above it. */}
          <Link href={`/donate/${slug}`} className="after:absolute after:inset-0">
            {title}
          </Link>
        </h3>
        <p className="text-muted-foreground mt-3 flex items-center gap-1.5 text-sm">
          <OrganisationIcon className="size-4 shrink-0" />
          by {organiser.name}
        </p>

        <div
          role="progressbar"
          aria-label={`Raised for ${title}`}
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          className="bg-border mt-4 h-2 overflow-hidden rounded-full"
        >
          <div className="bg-primary h-full rounded-full" style={{ width: `${percent}%` }} />
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <p className="text-muted-foreground">
            <span className="text-foreground text-base font-semibold">{nairaShort(raised)}</span> of{" "}
            {nairaShort(goal)}
          </p>
          <p className="text-primary font-semibold">{percent}%</p>
        </div>

        <div className="border-border mt-4 flex items-center justify-between border-t pt-4">
          <p className="text-muted-foreground flex items-center gap-1.5 text-sm">
            <DonorsIcon className="size-4 shrink-0" />
            {donors.toLocaleString("en")} donors
          </p>
          <Link
            href={`/donate/${slug}/give`}
            aria-label={`Donate to ${title}`}
            className="bg-primary text-primary-foreground relative z-10 inline-flex h-8 items-center rounded-full px-3 text-xs font-medium transition-[box-shadow,filter,scale] duration-300 hover:shadow-[0_10px_24px_-8px_rgb(188_102_255/0.75)] hover:brightness-105 active:scale-[0.97]"
          >
            Donate
          </Link>
        </div>
      </div>
    </article>
  );
}
