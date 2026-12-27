"use client";

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { PHONE_WIDTH, PhoneMockup } from "./PhoneMockup";
import { StepScreens, journeySteps } from "./screens";

type SetVariant = (step: number, variant: number) => void;
const VariantContext = createContext<SetVariant>(() => {});

/**
 * For sections whose phone changes (like the features tabs): call it with the
 * step and the screen to show. If the section's layout moved the slot too, the
 * phone glides to the new spot.
 */
export const usePhoneVariant = () => useContext(VariantContext);

export function PhoneJourney({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const phone = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const relayout = useRef<(() => void) | null>(null);
  const [variants, setVariants] = useState<number[]>(() => journeySteps.map(() => 0));

  const setVariant = useCallback<SetVariant>((step, variant) => {
    setVariants((v) => (v[step] === variant ? v : v.map((x, i) => (i === step ? variant : x))));
  }, []);

  useGSAP(
    () => {
      const root = container.current!;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const slots = gsap.utils
          .toArray<HTMLElement>("[data-phone-slot]", root)
          .sort((a, b) => Number(a.dataset.phoneSlot) - Number(b.dataset.phoneSlot));
        const screens = gsap.utils.toArray<HTMLElement>("[data-journey-screen]", root);
        if (!slots.length) return;

        // Where a slot is, relative to this wrapper (stays correct while scrolling).
        const place = (slot: HTMLElement) => {
          const r = slot.getBoundingClientRect();
          const c = root.getBoundingClientRect();
          return { x: r.left - c.left, y: r.top - c.top, scale: r.width / PHONE_WIDTH };
        };
        const at = (i: number) => ({
          x: () => place(slots[i]).x,
          y: () => place(slots[i]).y,
          scale: () => place(slots[i]).scale,
        });

        gsap.set(phone.current, { ...at(0), transformOrigin: "0 0" });
        gsap.set(screens.slice(1), { opacity: 0 });
        root.dataset.journey = "on";

        slots.slice(1).forEach((slot, i) => {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: slot,
              start: "top bottom", // next slot starts entering the screen
              end: "center center", // next slot is centred
              scrub: 0.8,
              invalidateOnRefresh: true,
            },
          });
          // Fly to the next slot.
          tl.fromTo(
            phone.current,
            at(i),
            { ...at(i + 1), ease: "power2.inOut", duration: 1, immediateRender: i === 0 },
            0,
          );
          // Tilt a little mid-flight, then settle.
          tl.to(tilt.current, { rotation: i % 2 ? 5 : -5, duration: 0.5, ease: "sine.inOut" }, 0);
          tl.to(tilt.current, { rotation: 0, duration: 0.5, ease: "sine.inOut" }, 0.5);
          // Swap the screen while it's moving.
          if (screens[i + 1]) {
            tl.fromTo(
              screens[i + 1],
              { opacity: 0 },
              { opacity: 1, duration: 0.3, ease: "none", immediateRender: false },
              0.35,
            );
            // Each image has its own frame + shadow: hide the old one once covered,
            // otherwise the two shadows stack and look darker.
            tl.fromTo(
              screens[i],
              { opacity: 1 },
              { opacity: 0, duration: 0.01, immediateRender: false },
              0.65,
            );
          }
        });

        // A slot moved without scrolling (e.g. a tab flipped the layout):
        // re-measure, then glide from where the phone was to where it now belongs.
        relayout.current = () => {
          const el = phone.current!;
          const read = () => ({
            x: Number(gsap.getProperty(el, "x")),
            y: Number(gsap.getProperty(el, "y")),
            scale: Number(gsap.getProperty(el, "scale")),
          });
          const from = read();
          ScrollTrigger.refresh();
          const to = read();
          const dx = to.x - from.x;
          if (Math.abs(dx) < 1 && Math.abs(to.y - from.y) < 1) return;
          gsap.fromTo(el, from, { ...to, duration: 0.85, ease: "power3.inOut" });
          gsap.to(tilt.current, {
            keyframes: { rotation: [0, Math.sign(dx) * 4, 0] },
            duration: 0.85,
            ease: "sine.inOut",
          });
        };

        return () => {
          relayout.current = null;
          delete root.dataset.journey;
        };
      });
    },
    { scope: container },
  );

  // Runs after the commit, when the section's new layout is on the page.
  const first = useRef(true);
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    relayout.current?.();
  }, [variants]);

  return (
    <VariantContext.Provider value={setVariant}>
      <div ref={container} className="relative">
        {children}
        <div
          ref={phone}
          aria-hidden="true"
          style={{ width: PHONE_WIDTH }}
          className="journey-phone pointer-events-none absolute top-0 left-0 z-10"
        >
          <div ref={tilt}>
            <div className="rise-in" style={{ "--rise-delay": "350ms" } as React.CSSProperties}>
              <PhoneMockup>
                {journeySteps.map((list, step) => (
                  <div key={list[0].key} data-journey-screen className="absolute inset-0">
                    <StepScreens step={step} variant={variants[step]} />
                  </div>
                ))}
              </PhoneMockup>
            </div>
          </div>
        </div>
      </div>
    </VariantContext.Provider>
  );
}
