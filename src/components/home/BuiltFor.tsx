"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { Reveal } from "@/components/ui/Reveal";
import { DuaIcon, QiblaIcon, QuranIcon, SalahIcon } from "@/components/icons/FeatureIcons";
import { PhoneSlot } from "./phone/PhoneSlot";

type Feature = {
  title: string;
  text: string;
  icon: React.ReactNode;
  card: string; // card background
  circle: string; // icon circle background + icon colour
};

const left: Feature[] = [
  {
    title: "Read & Listen",
    text: "Recite, listen and read tafsir anywhere.",
    icon: <QuranIcon />,
    card: "bg-pink-soft",
    circle: "bg-white text-secondary",
  },
  {
    title: "Never Miss Salah",
    text: "Adhan alerts and Maliki joint-prayer times.",
    icon: <SalahIcon />,
    card: "bg-white",
    circle: "bg-pink-tint text-muted-foreground",
  },
];

const right: Feature[] = [
  {
    title: "Accurate Qibla",
    text: "Find the Qibla instantly, wherever you are.",
    icon: <QiblaIcon />,
    card: "bg-white",
    circle: "bg-lilac-tint text-muted-foreground",
  },
  {
    title: "Mindful Dhikr",
    text: "Morning and evening adhkar with a tap counter.",
    icon: <DuaIcon />,
    card: "bg-lilac-soft",
    circle: "bg-white text-lilac",
  },
];

function FeatureCard({ feature, side }: { feature: Feature; side: "left" | "right" }) {
  return (
    <article
      data-feature-card={side}
      className={`group relative z-20 rounded-xl p-6 pb-8 transition-shadow duration-500 hover:shadow-[0_18px_40px_-24px_rgba(19,24,28,0.25)] xl:z-0 xl:flex xl:items-start xl:gap-6 xl:py-7 ${feature.card} ${
        side === "left" ? "xl:-mr-8 xl:pr-16" : "xl:-ml-8 xl:pl-[3.875rem]"
      }`}
    >
      <div
        data-feature-icon
        className={`grid size-[3.75rem] shrink-0 place-items-center rounded-full ${feature.circle}`}
      >
        <span className="transition-transform duration-500 ease-out group-hover:scale-110 group-hover:-rotate-12">
          {feature.icon}
        </span>
      </div>
      <div className="mt-[1.375rem] xl:mt-0">
        <h3 className="text-foreground text-xl leading-7 font-semibold">{feature.title}</h3>
        <p className="text-muted-foreground mt-1 max-w-[17.5rem] text-sm leading-[1.65rem] text-pretty">
          {feature.text}
        </p>
      </div>
    </article>
  );
}

export function BuiltFor() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: cards slide in from the sides as the phone lands and stop against it.
      mm.add("(min-width: 1280px) and (prefers-reduced-motion: no-preference)", () => {
        const slot = section.current!.querySelector("[data-phone-slot]");
        const leftCards = gsap.utils.toArray<HTMLElement>('[data-feature-card="left"]');
        const rightCards = gsap.utils.toArray<HTMLElement>('[data-feature-card="right"]');
        const icons = gsap.utils.toArray<HTMLElement>("[data-feature-icon]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: slot,
            start: "top 80%",
            end: "center center",
            scrub: 0.8,
          },
        });
        tl.from(leftCards, { x: -260, opacity: 0, stagger: 0.18, ease: "power3.out" }, 0)
          .from(rightCards, { x: 260, opacity: 0, stagger: 0.18, ease: "power3.out" }, 0.25)
          .from(
            icons,
            { scale: 0.4, rotation: -25, opacity: 0, stagger: 0.12, ease: "back.out(2)" },
            0.35,
          );
      });

      // Mobile / tablet: cards fade up one by one as they come into view.
      mm.add("(max-width: 1279px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-feature-card]").forEach((card) => {
          const icon = card.querySelector("[data-feature-icon]");
          gsap
            .timeline({ scrollTrigger: { trigger: card, start: "top 88%", once: true } })
            .from(card, { y: 48, opacity: 0, duration: 0.8, ease: "power3.out" })
            .from(
              icon,
              { scale: 0.4, rotation: -25, opacity: 0, duration: 0.6, ease: "back.out(2)" },
              0.2,
            );
        });
      });
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      aria-labelledby="built-for-heading"
      className="overflow-x-clip px-5 pt-14 pb-16 lg:px-[9.38rem] lg:pt-24 xl:pb-24"
    >
      <Reveal>
        <h2
          id="built-for-heading"
          className="text-foreground text-center text-[2rem] leading-[1.1] font-semibold tracking-tight lg:text-5xl xl:leading-[1.15]"
        >
          Built for Muslimahs,
          <br />
          by Muslimahs
        </h2>
      </Reveal>

      <div className="mx-auto mt-6 grid max-w-xl gap-4 sm:max-w-none sm:grid-cols-2 xl:mt-[5.3rem] xl:grid-cols-[1fr_19.75rem_1fr] xl:gap-0">
        <div className="flex flex-col gap-4 xl:col-start-1 xl:row-start-1 xl:pt-[5.875rem]">
          {left.map((f) => (
            <FeatureCard key={f.title} feature={f} side="left" />
          ))}
        </div>
        <div className="flex flex-col gap-4 xl:col-start-3 xl:row-start-1 xl:pt-[20.3rem]">
          {right.map((f) => (
            <FeatureCard key={f.title} feature={f} side="right" />
          ))}
        </div>
        <PhoneSlot
          step={1}
          className="relative z-[1] mt-5 w-[13.125rem] justify-self-center sm:col-span-2 xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:mt-0 xl:w-full"
        />
      </div>
    </section>
  );
}
