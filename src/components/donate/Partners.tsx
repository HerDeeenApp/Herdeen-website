import Link from "next/link";
import { ArrowUpRightIcon, DonorsIcon } from "@/components/icons/DonationIcons";
import { Reveal } from "@/components/ui/Reveal";
import { campaigns, type Campaign } from "@/lib/campaigns";
import { CampaignCard } from "./CampaignCard";

// An example of what a partner's campaign could look like, on top of a small pile of cards.
const example: Campaign = {
  slug: "",
  title: "Your cause here",
  organiser: { name: "Your organisation" },
  category: "Partner",
  image: "/images/donate/water.jpg",
  imageAlt: "",
  listed: false,
  progress: { raised: 1_200_000, goal: 2_000_000, donors: 312 },
  about: "",
};
const pile = [
  { campaign: { ...example, image: "/images/donate/mosque.jpg" }, rotate: "" },
  { campaign: campaigns[1], rotate: "rotate-6" },
  { campaign: example, rotate: "rotate-12" },
];

export function Partners() {
  return (
    <section
      aria-labelledby="partners-heading"
      className="bg-primary text-primary-foreground overflow-hidden px-5 py-22 lg:py-24.5"
    >
      <div className="mx-auto flex max-w-[50.5rem] flex-col gap-16 lg:flex-row-reverse lg:items-center lg:justify-between">
        <Reveal className="lg:w-[30.125rem]">
          <p className="inline-flex h-7.25 items-center gap-1.5 rounded-full bg-white/20 px-3 text-sm font-medium">
            <DonorsIcon className="size-4" />
            For partners
          </p>
          <h2
            id="partners-heading"
            className="mt-5 text-[2.25rem] leading-[1.2] font-semibold tracking-tight lg:text-[3.75rem]"
          >
            Have a cause? <br />
            Post it on HerDeen.
          </h2>
          <p className="mt-2 text-base">Reach 1K+ active sisters.</p>
          <Link
            href="/contact"
            className="text-primary mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-base font-semibold transition-[box-shadow,scale] duration-300 hover:shadow-[0_10px_24px_-8px_rgb(0_0_0/0.35)] active:scale-[0.97]"
          >
            Contact us
            <ArrowUpRightIcon className="size-5" />
          </Link>
        </Reveal>

        {/* Decorative: full-size cards shrunk to 65%, so they always match the real ones. */}
        <Reveal
          delay={120}
          className="relative mx-auto h-[18.875rem] w-[14.75rem] shrink-0 lg:mx-0"
        >
          <div aria-hidden="true" inert>
            {pile.map(({ campaign, rotate }, i) => (
              <div key={i} className={`absolute inset-0 ${rotate}`}>
                <div className="h-[29.0625rem] w-[22.75rem] origin-top-left scale-[0.649] rounded-3xl shadow-[6px_6px_16px_rgb(0_0_0/0.16)]">
                  <CampaignCard campaign={campaign} />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
