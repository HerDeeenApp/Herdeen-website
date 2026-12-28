import { io } from "next/cache";
import Link from "next/link";
import { CheckIcon, RepeatIcon } from "@/components/icons/DonationIcons";
import type { Campaign } from "@/lib/campaigns";
import { describeSchedule, formatDate, naira, nextGiftDate } from "@/lib/donation";
import type { Receipt } from "@/lib/payments";
import { ShareButton } from "../ShareButton";

// Confetti around the tick, measured from its 224×144 box in the design.
const dots = [
  { x: 17, y: 37, r: 5, color: "fill-secondary" },
  { x: 36, y: 106, r: 4, color: "fill-accent" },
  { x: 196.5, y: 26.5, r: 4.5, color: "fill-primary" },
  { x: 208, y: 103, r: 6, color: "fill-secondary" },
  { x: 55, y: 5, r: 3, color: "fill-primary" },
  { x: 175, y: 135, r: 3, color: "fill-accent" },
  { x: 5, y: 75, r: 3, color: "fill-primary" },
  { x: 219, y: 65, r: 3, color: "fill-accent" },
];

export async function Success({ campaign, receipt }: { campaign: Campaign; receipt: Receipt }) {
  const { amount, fee, schedule, email, reference } = receipt;
  await io(); // today’s date must be read per visit, never prerendered
  const next = nextGiftDate(schedule, new Date());
  const rows = [
    { label: "Amount", value: `${naira(amount)} + ${naira(fee)} fee` },
    { label: "Campaign", value: campaign.title },
    ...(next
      ? [
          {
            label: "Repeats",
            value: (
              <span className="bg-primary/10 text-primary inline-flex h-7.25 items-center gap-1.5 rounded-full px-2.5">
                <RepeatIcon className="size-3.5 shrink-0" />
                {describeSchedule(schedule)}
              </span>
            ),
          },
          { label: "Next gift", value: formatDate(next, true) },
        ]
      : []),
    { label: "Reference", value: reference },
  ];

  return (
    <section className="border-border mx-auto max-w-[37.5rem] rounded-3xl border px-5 py-10 text-center lg:mt-6 lg:rounded-[1.75rem] lg:p-12">
      <div className="relative mx-auto grid h-26 w-40 place-items-center lg:h-36 lg:w-56">
        <svg aria-hidden="true" viewBox="0 0 224 144" className="absolute inset-0">
          {dots.map((d) => (
            <circle key={`${d.x}-${d.y}`} cx={d.x} cy={d.y} r={d.r} className={d.color} />
          ))}
        </svg>
        <span className="rise-in bg-primary/10 grid size-25 place-items-center rounded-full lg:size-35">
          <span className="bg-primary grid size-17 place-items-center rounded-full text-white lg:size-24">
            <CheckIcon className="size-9 lg:size-12" />
          </span>
        </span>
      </div>

      <h1 className="text-foreground mt-9 text-2xl leading-[1.25] font-semibold tracking-tight lg:text-[2.5rem] lg:leading-[1.25]">
        Jazakallahu khairan!
      </h1>
      <p className="text-muted-foreground mt-3 text-base">
        Your gift is planted. May Allah multiply it.
      </p>

      <dl className="bg-background mt-9 space-y-5 rounded-[1.25rem] px-4 py-6 text-sm lg:px-6">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex items-center justify-between gap-4">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-foreground text-right font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="text-muted-foreground mt-8 flex items-center justify-center gap-2 text-sm">
        <CheckIcon className="text-success size-4 shrink-0" />
        <span className="min-w-0 break-words">Receipt sent to {email}</span>
      </p>

      <div className="mt-8 flex flex-col-reverse gap-3 lg:flex-row">
        <ShareButton path={`/donate/${campaign.slug}`} title={campaign.title} variant="wide" />
        <Link
          href="/donate#campaigns"
          className="bg-primary text-primary-foreground inline-flex h-13 items-center justify-center rounded-full text-base font-semibold transition-[box-shadow,filter,scale] duration-300 hover:shadow-[0_10px_24px_-8px_rgb(188_102_255/0.75)] hover:brightness-105 active:scale-[0.97] lg:h-12 lg:flex-1"
        >
          More campaigns
        </Link>
      </div>

      {next && (
        <p className="text-muted-foreground mt-9 text-sm">
          Manage or cancel your recurring gift from the link in your email.
        </p>
      )}
    </section>
  );
}
