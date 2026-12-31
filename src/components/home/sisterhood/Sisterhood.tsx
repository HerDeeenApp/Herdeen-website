import Link from "next/link";
import { Fragment } from "react";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/site";
import { SisterhoodVideo } from "./SisterhoodVideo";

// TODO: swap in the Sisterhood video (public/videos/). The about video stands in for now.
const video = { src: "/videos/herdeen-about.mp4", poster: undefined };

// TODO: keep these up to date (or load them from the admin panel later).
const stats = [
  { target: 1000, compact: true, suffix: "+", label: "Downloads" },
  { target: 4.9, decimals: 1, star: true, label: "App Store rating" },
  { target: 1000, compact: true, suffix: "+", label: "Active sisters" },
];

export function Sisterhood() {
  return (
    <section
      aria-labelledby="sisterhood-heading"
      className="bg-secondary text-ink overflow-x-clip px-5 pt-10 pb-12 sm:px-8 lg:pt-[6.1875rem] lg:pb-[4.9rem]"
    >
      <div className="mx-auto flex max-w-[30rem] flex-col items-center text-center lg:max-w-[40rem]">
        <Reveal as="div">
          <p className="text-xl leading-[1.4] font-semibold lg:text-2xl">The HerDeen Sisterhood</p>
        </Reveal>
        <Reveal delay={100}>
          <h2
            id="sisterhood-heading"
            className="mt-[1.125rem] text-[2.0625rem] leading-[1.14] font-semibold tracking-tight lg:mt-4 lg:text-[3.0625rem] lg:leading-[3.5rem]"
          >
            You don&rsquo;t have to <br />
            balance it all alone.
          </h2>
        </Reveal>
        <Reveal delay={200}>
          <p className="mx-auto mt-4 max-w-[27.5rem] text-base leading-6 lg:mt-5">
            Join thousands of Muslimahs sharing routines, tips and reminders.
          </p>
        </Reveal>
        <Reveal delay={300} className="w-full lg:w-auto">
          <Link
            href={site.appUrl}
            className="bg-ink mt-4 inline-flex h-[2.9375rem] w-full items-center justify-center rounded-full px-8 text-base font-semibold text-white transition-[box-shadow,filter,scale] duration-300 hover:shadow-[0_10px_24px_-8px_rgb(17_11_44/0.6)] hover:brightness-125 active:scale-[0.97] lg:mt-5 lg:w-auto"
          >
            Get started
          </Link>
        </Reveal>
      </div>

      <Reveal delay={150} className="mx-auto mt-8 max-w-[65rem] lg:mt-12">
        <SisterhoodVideo
          src={video.src}
          poster={video.poster}
          label="The HerDeen Sisterhood: Muslimahs sharing routines, tips and reminders"
        />
      </Reveal>

      <div className="mx-auto mt-10 flex max-w-[60.3rem] flex-col items-center lg:mt-[4.375rem] lg:flex-row lg:justify-between">
        {stats.map((s, i) => (
          <Fragment key={s.label}>
            {i > 0 && (
              <Reveal
                delay={i * 150}
                className="bg-ink my-9 h-px w-full shrink-0 lg:my-0 lg:h-[7.375rem] lg:w-px"
              >
                <span aria-hidden="true" />
              </Reveal>
            )}
            <Reveal delay={i * 150} className="flex flex-col items-center">
              <p className="flex items-center gap-3 text-[2.3125rem] leading-none font-semibold tracking-tight tabular-nums lg:gap-3 lg:text-[3.9375rem]">
                <CountUp
                  target={s.target}
                  decimals={s.decimals}
                  compact={s.compact}
                  suffix={s.suffix}
                />
                {s.star && (
                  <svg
                    viewBox="0 0 24 24"
                    className="size-[0.95em] fill-current"
                    aria-hidden="true"
                  >
                    <path d="m12 1.8 3 7.1 7.7.6-5.9 5 1.8 7.5L12 18l-6.6 4 1.8-7.5-5.9-5 7.7-.6Z" />
                  </svg>
                )}
              </p>
              <p className="mt-5 text-base lg:mt-[1.1875rem] lg:text-xl">{s.label}</p>
            </Reveal>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
