import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
  CheckIcon,
  ClockIcon,
  DonorsIcon,
  FacebookIcon,
  HeartIcon,
  LockIcon,
  MosqueIcon,
  RehalIcon,
  WhatsAppIcon,
} from "@/components/icons/DonationIcons";
import type { Campaign } from "@/lib/campaigns";
import { naira, schedulePhrase } from "@/lib/donation";
import { site } from "@/lib/site";
import { CampaignUpdates } from "./CampaignUpdates";
import { ShareButton } from "./ShareButton";

const card = "border-border overflow-hidden rounded-3xl border bg-white";

async function getTimeLeft(endsOn: string) {
  "use cache";
  cacheLife("hours");
  const days = Math.ceil((Date.parse(endsOn) - Date.now()) / 86_400_000);
  if (days < 0) return "Ended";
  if (days === 0) return "Last day";
  return `${days} ${days === 1 ? "day" : "days"} left`;
}

async function TimeLeft({ endsOn }: { endsOn: string }) {
  return <>{await getTimeLeft(endsOn)}</>;
}

function Organiser({ organiser }: { organiser: Campaign["organiser"] }) {
  return (
    <div className="mt-3 flex items-center gap-3.5">
      <span className="bg-primary/10 text-primary grid size-12 shrink-0 place-items-center rounded-full">
        <MosqueIcon className="size-6" />
      </span>
      <div className="flex-1">
        <p className="text-foreground flex items-center gap-2 text-base font-medium">
          {organiser.name}
          {organiser.verified && (
            <span className="bg-primary grid size-3.5 place-items-center rounded-full text-white">
              <CheckIcon className="size-2.5" />
            </span>
          )}
        </p>
        <p className="text-muted-foreground text-xs leading-5">
          {organiser.verified ? "Verified organiser" : "Organiser"}
        </p>
      </div>
      {organiser.website && (
        <a
          href={organiser.website}
          className="border-border text-muted-foreground hover:text-foreground flex size-9.5 items-center justify-center gap-1.5 rounded-full border text-sm transition-colors duration-300 lg:h-10.5 lg:w-auto lg:px-4"
        >
          <span className="sr-only lg:not-sr-only">Website</span>
          <ArrowUpRightIcon className="size-4" />
        </a>
      )}
    </div>
  );
}

function GiveCard({ campaign }: { campaign: Campaign }) {
  const { slug, progress, endsOn } = campaign;
  const percent = progress ? Math.min(100, Math.round((progress.raised / progress.goal) * 100)) : 0;

  return (
    <section aria-label="Donate" className={`${card} p-5 lg:p-7`}>
      {progress && (
        <div className="border-border mb-8 border-b pb-8">
          <p className="text-foreground text-2xl leading-10 font-semibold tracking-tight lg:text-[2rem]">
            {naira(progress.raised)}
          </p>
          <p className="text-muted-foreground text-sm">raised of {naira(progress.goal)} goal</p>
          <div
            role="progressbar"
            aria-label="Raised so far"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            className="bg-border mt-5 h-2.5 overflow-hidden rounded-full"
          >
            <div className="bg-primary h-full rounded-full" style={{ width: `${percent}%` }} />
          </div>
          <div className="text-muted-foreground mt-5 flex gap-5 text-sm">
            <p className="flex items-center gap-1.5">
              <DonorsIcon className="size-4" />
              {progress.donors.toLocaleString("en")} donors
            </p>
            {endsOn && (
              <p className="flex items-center gap-1.5">
                <ClockIcon className="size-4" />
                <TimeLeft endsOn={endsOn} />
              </p>
            )}
          </div>
        </div>
      )}
      <Link
        href={`/donate/${slug}/give`}
        className="bg-primary text-primary-foreground flex h-12 items-center justify-center gap-2 rounded-full text-base font-semibold transition-[box-shadow,filter,scale] duration-300 hover:shadow-[0_10px_24px_-8px_rgb(188_102_255/0.75)] hover:brightness-105 active:scale-[0.97]"
      >
        Donate now
        <ArrowUpRightIcon className="size-5" />
      </Link>
      <p className="text-muted-foreground mt-8 flex items-center justify-center gap-1.5 text-xs">
        <LockIcon className="size-3.5" />
        Secure checkout · No account needed
      </p>
    </section>
  );
}

function ShareCard({ campaign }: { campaign: Campaign }) {
  const path = `/donate/${campaign.slug}`;
  const url = encodeURIComponent(site.url + path);
  const text = encodeURIComponent(`${campaign.title}: ${site.url}${path}`);
  const links = [
    { label: "Share on WhatsApp", href: `https://wa.me/?text=${text}`, Icon: WhatsAppIcon },
    {
      label: "Share on Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      Icon: FacebookIcon,
    },
  ];

  return (
    <section
      aria-labelledby="share-heading"
      className={`${card} text-foreground flex h-17.5 items-center justify-center gap-2.5`}
    >
      <h2 id="share-heading" className="text-base font-medium">
        Share
      </h2>
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="bg-background hover:text-primary grid size-9 place-items-center rounded-full transition-colors duration-300"
        >
          <Icon className="size-4" />
        </a>
      ))}
      <ShareButton path={path} title={campaign.title} variant="icon" />
    </section>
  );
}

function RecentDonors({ donors }: { donors: NonNullable<Campaign["recentDonors"]> }) {
  return (
    <section aria-labelledby="donors-heading" className={`${card} p-5 lg:p-6`}>
      <h2 id="donors-heading" className="text-foreground text-base font-medium">
        Recent donors
      </h2>
      <ul className="mt-5 space-y-5">
        {donors.map((d, i) => (
          <li key={i} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="bg-background text-foreground grid size-10 shrink-0 place-items-center rounded-full text-sm font-semibold"
            >
              {d.name ? d.name[0] : <HeartIcon className="size-4.5" />}
            </span>
            <div className="flex-1">
              <p className="text-foreground text-sm font-medium">{d.name ?? "Anonymous"}</p>
              <p className="text-muted-foreground mt-0.5 text-xs">
                {naira(d.amount)} ·{" "}
                {d.schedule.every === "month" ? "monthly" : schedulePhrase(d.schedule)}
              </p>
            </div>
            <p className="text-muted-foreground text-sm">{d.when}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CampaignDetails({ campaign }: { campaign: Campaign }) {
  const { title, organiser, image, imageAlt, about, quote, updates, recentDonors } = campaign;

  return (
    <div className="bg-white px-5 pt-5 pb-14 lg:px-[9.38rem] lg:pt-8 lg:pb-25">
      <nav aria-label="Breadcrumb" className="text-sm">
        <ol className="flex items-center gap-2">
          <li>
            <Link
              href="/donate#campaigns"
              className="text-muted-foreground hover:text-primary flex items-center gap-2 whitespace-nowrap transition-colors duration-300"
            >
              <ArrowLeftIcon className="size-4.5" />
              All campaigns
            </Link>
          </li>
          <li aria-hidden="true" className="text-muted-foreground">
            /
          </li>
          <li aria-current="page" className="text-foreground truncate font-medium">
            {title}
          </li>
        </ol>
      </nav>

      {/* One column on small screens, ordered with order-*. On desktop the two wrappers become
          real columns and each keeps its own order. */}
      <div className="mt-4 flex flex-col gap-6 lg:mt-7 xl:grid xl:grid-cols-[minmax(0,1fr)_26.25rem] xl:items-start xl:gap-12">
        <div className="contents xl:flex xl:flex-col xl:gap-9">
          <header className="rise-in order-1">
            <div className="relative h-52.5 overflow-hidden rounded-3xl sm:h-87.5">
              <Image
                src={image}
                alt={imageAlt}
                fill
                preload
                sizes="(min-width: 1280px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <h1 className="text-foreground mt-6 text-[2rem] leading-[1.2] font-semibold tracking-tight lg:mt-9 lg:text-5xl lg:leading-[1.2]">
              {title}
            </h1>
            <Organiser organiser={organiser} />
          </header>

          <section aria-labelledby="about-heading" className={`${card} order-3`}>
            <h2
              id="about-heading"
              className="text-foreground border-border border-b px-6 py-5.5 text-xl leading-8 font-semibold"
            >
              About
            </h2>
            <p className="text-muted-foreground p-6 text-base">{about}</p>
            {quote && (
              <blockquote className="bg-primary/10 text-foreground flex flex-col gap-5 p-6 text-base font-medium sm:flex-row sm:items-center lg:py-8">
                <RehalIcon className="text-primary size-7 shrink-0" />
                {quote}
              </blockquote>
            )}
          </section>

          {updates && (
            <section aria-labelledby="updates-heading" className={`${card} order-4`}>
              <h2
                id="updates-heading"
                className="text-foreground px-6 py-5.5 text-xl leading-8 font-semibold"
              >
                Recent Updates
              </h2>
              <CampaignUpdates updates={updates} />
            </section>
          )}
        </div>

        <div className="contents xl:flex xl:flex-col xl:gap-5">
          <div className="order-2">
            <GiveCard campaign={campaign} />
          </div>
          <div className="order-5">
            <ShareCard campaign={campaign} />
          </div>
          {recentDonors && (
            <div className="order-6">
              <RecentDonors donors={recentDonors} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
