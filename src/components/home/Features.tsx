"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { PhoneSlot } from "./phone/PhoneSlot";
import { usePhoneVariant } from "./phone/PhoneJourney";

const STEP = 2; // this section's place in the phone journey (see phone/screens.tsx)

// Order matches journeySteps[2] in phone/screens.tsx.
const features = [
  {
    id: "planner",
    label: "Planner",
    title: "Plan your entire day in seconds.",
    body: "Type your to-dos. AI fits them around your prayers.",
    cta: "Plan your today",
    phone: "left",
  },
  {
    id: "tracker",
    label: "Tracker",
    title: "Check off your tasks on time.",
    body: "See today's to-dos and tap to tick them off.",
    cta: "Get started",
    phone: "right",
  },
  {
    // DRAFT: no design yet for this tab, copy and layout are placeholders.
    id: "cycle",
    label: "Cycle",
    title: "Worship in sync with your cycle.",
    body: "Log your period and see which acts of worship fit each day.",
    cta: "Track your cycle",
    phone: "left",
  },
] as const;

// Panel content slides out to one side and the new one slides in from the other.
// Each line enters a little after the one above it.
const line =
  "transition-[opacity,translate] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-data-[state=active]:duration-700 group-data-[state=inactive]:opacity-0 motion-safe:group-data-[side=after]:translate-x-12 motion-safe:group-data-[side=before]:-translate-x-12";

export function Features() {
  const [active, setActive] = useState(0);
  const setPhoneVariant = usePhoneVariant();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  // The white pill sits behind the active tab and slides to the next one.
  useLayoutEffect(() => {
    const measure = () => {
      const el = tabs.current[active];
      if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure); // font swap or resize changes tab widths
    tabs.current.forEach((t) => t && ro.observe(t));
    return () => ro.disconnect();
  }, [active]);

  const select = (i: number, focus = false) => {
    setActive(i);
    setPhoneVariant(STEP, i);
    if (focus) tabs.current[i]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const last = features.length - 1;
    const next =
      e.key === "ArrowRight"
        ? active === last
          ? 0
          : active + 1
        : e.key === "ArrowLeft"
          ? active === 0
            ? last
            : active - 1
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  };

  const phoneLeft = features[active].phone === "left";

  return (
    <section
      id="features"
      aria-labelledby="features-heading"
      className="overflow-x-clip px-5 pt-10 pb-16 sm:px-8 lg:pt-[4.4375rem] lg:pb-[5.875rem]"
    >
      <h2 id="features-heading" className="sr-only">
        Features
      </h2>

      <Reveal className="flex justify-center">
        <div
          role="tablist"
          aria-label="HerDeen features"
          onKeyDown={onKeyDown}
          className="border-border relative flex gap-2 rounded-full border p-[5px] sm:gap-6"
        >
          <span
            aria-hidden="true"
            className="absolute top-[5px] bottom-[5px] left-0 rounded-full bg-white shadow-[0_3px_8px_rgb(0_0_0/0.1)] transition-[translate,width] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] data-[ready=false]:hidden"
            data-ready={pill !== null}
            style={pill ? { width: pill.w, translate: `${pill.x}px 0` } : undefined}
          />
          {features.map((f, i) => (
            <button
              key={f.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`feature-tab-${f.id}`}
              aria-selected={i === active}
              aria-controls={`feature-panel-${f.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => select(i)}
              className={`focus-visible:outline-primary relative h-10 rounded-full px-6 text-sm transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                i === active
                  ? `text-foreground font-medium ${pill ? "" : "bg-white shadow-[0_3px_8px_rgb(0_0_0/0.1)]"}`
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mx-auto mt-10 flex max-w-[48.5625rem] flex-col items-center lg:mt-[6.75rem] lg:flex-row lg:items-start lg:justify-between">
        {/* All panels share one grid cell, so switching never changes the height. */}
        <Reveal delay={100} className="grid w-full max-w-[23.75rem] lg:mt-[11.84rem]">
          {features.map((f, i) => (
            <div
              key={f.id}
              role="tabpanel"
              id={`feature-panel-${f.id}`}
              aria-labelledby={`feature-tab-${f.id}`}
              data-state={i === active ? "active" : "inactive"}
              data-side={i < active ? "before" : i > active ? "after" : undefined}
              inert={i !== active}
              className="group invisible col-start-1 row-start-1 transition-[visibility] duration-200 data-[state=active]:visible data-[state=active]:duration-0"
            >
              <h3
                className={`${line} text-[2.0625rem] leading-[2.625rem] font-semibold tracking-tight group-data-[state=active]:delay-[250ms] lg:text-[3.0625rem] lg:leading-[3.625rem]`}
              >
                {f.title}
              </h3>
              <p
                className={`${line} text-muted-foreground mt-[0.5625rem] text-base leading-[1.3125rem] group-data-[state=active]:delay-[325ms] lg:mt-6 lg:leading-6`}
              >
                {f.body}
              </p>
              <div
                className={`${line} mt-5 group-data-[state=active]:delay-[400ms] lg:mt-[1.4375rem]`}
              >
                <Link
                  href={site.appUrl}
                  tabIndex={i === active ? undefined : -1}
                  className="bg-primary text-primary-foreground inline-flex h-12 w-full items-center justify-center rounded-full px-8 text-base font-semibold transition-[box-shadow,filter,scale] duration-300 hover:shadow-[0_10px_24px_-8px_rgb(188_102_255/0.75)] hover:brightness-105 active:scale-[0.97] lg:w-auto"
                >
                  {f.cta}
                </Link>
              </div>
            </div>
          ))}
        </Reveal>

        <PhoneSlot
          step={STEP}
          variant={active}
          className={`mt-9 w-[13.125rem] shrink-0 lg:mt-0 lg:w-[18.0625rem] ${phoneLeft ? "lg:order-first" : ""}`}
        />
      </div>
    </section>
  );
}
