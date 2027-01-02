"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import type { Testimonial } from "@/lib/testimonials";

const AUTOPLAY_MS = 6000;

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const [positions, setPositions] = useState(items.length);
  const paused = useRef(false);
  const visible = useRef(false);

  // One step = one card plus the gap.
  const measure = useCallback(() => {
    const el = track.current;
    const card = el?.querySelector("li");
    if (!el || !card) return null;
    const step =
      card.getBoundingClientRect().width + (parseFloat(getComputedStyle(el).columnGap) || 0);
    const perView = Math.max(
      1,
      Math.round((el.clientWidth - parseFloat(getComputedStyle(el).paddingLeft) + 1) / step),
    );
    return { el, step, last: Math.max(0, items.length - perView) };
  }, [items.length]);

  const go = useCallback(
    (i: number) => {
      const m = measure();
      if (!m) return;
      const target = i > m.last ? 0 : i < 0 ? m.last : i; // wrap around at the ends
      m.el.scrollTo({ left: Math.min(target * m.step, m.el.scrollWidth - m.el.clientWidth) });
    },
    [measure],
  );

  // Keep the dots in step with swipes, arrow clicks and resizes.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const sync = () => {
      const m = measure();
      if (!m) return;
      setPositions(m.last + 1);
      const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
      setIndex(atEnd ? m.last : Math.min(m.last, Math.round(el.scrollLeft / m.step)));
    };
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", sync);
      ro.disconnect();
    };
  }, [measure]);

  // Autoplay.
  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), {
      threshold: 0.5,
    });
    io.observe(el);
    const timer = setInterval(() => {
      if (paused.current || !visible.current || document.hidden) return;
      const m = measure();
      if (!m) return;
      const current =
        el.scrollLeft >= el.scrollWidth - el.clientWidth - 2
          ? m.last
          : Math.round(el.scrollLeft / m.step);
      go(current + 1);
    }, AUTOPLAY_MS);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [go, measure]);

  const pause = () => {
    paused.current = true;
  };
  const resume = () => {
    paused.current = false;
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="What Muslimahs say about HerDeen"
      onPointerEnter={pause}
      onPointerLeave={resume}
      onTouchStart={pause}
      onFocusCapture={pause}
      onBlurCapture={resume}
    >
      <ul
        ref={track}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 [scrollbar-width:none] gap-6 overflow-x-auto scroll-smooth px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((t, i) => (
          <li
            key={t.name}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}`}
            className="w-[17.5rem] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"
          >
            <Reveal delay={Math.min(i, 3) * 120} className="h-full">
              <Card t={t} />
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal delay={200} className="mt-8 flex items-center justify-center gap-4 lg:mt-20">
        <ArrowButton direction="left" onClick={() => go(index - 1)} />
        <div className="flex items-center gap-1">
          {Array.from({ length: positions }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              aria-current={i === index || undefined}
              className={`h-2.5 rounded-full transition-[width,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                i === index ? "w-6 bg-white" : "w-2.5 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
        <ArrowButton direction="right" onClick={() => go(index + 1)} />
      </Reveal>
    </div>
  );
}

function Card({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full min-h-[21.875rem] flex-col rounded-xl bg-white p-6 transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgb(60_0_110/0.45)]">
      <div className="flex gap-[0.3rem]" role="img" aria-label={`Rated ${t.rating} out of 5`}>
        {Array.from({ length: 5 }, (_, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            aria-hidden="true"
            className={`size-[1.375rem] ${i < t.rating ? "fill-[#ff8d28]" : "fill-[#e5e5e5]"}`}
          >
            <path d="M10.8 2.9a1.3 1.3 0 0 1 2.4 0l2 4.6 5 .5a1.3 1.3 0 0 1 .8 2.3l-3.8 3.4 1.1 4.9a1.3 1.3 0 0 1-2 1.4L12 17.4 7.7 20a1.3 1.3 0 0 1-2-1.4l1.1-4.9L3 10.3a1.3 1.3 0 0 1 .8-2.3l5-.5Z" />
          </svg>
        ))}
      </div>
      <blockquote className="text-muted-foreground mt-[2.1875rem] text-base leading-6">
        <p>&ldquo;{t.quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-auto flex items-center justify-between gap-4 pt-6">
        <div>
          <p className="text-foreground text-base leading-6 font-medium">{t.name}</p>
          <p className="text-muted-foreground text-sm leading-5">{t.role}</p>
        </div>
        {t.avatar ? (
          <Image
            src={t.avatar}
            alt=""
            width={41}
            height={41}
            className="size-[2.5625rem] shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="size-[2.5625rem] shrink-0 rounded-full bg-[#d9d9d9]"
          />
        )}
      </figcaption>
    </figure>
  );
}

function ArrowButton({ direction, onClick }: { direction: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "left" ? "Previous testimonial" : "Next testimonial"}
      className="hover:text-primary grid size-12 shrink-0 place-items-center rounded-full border border-white text-white transition-[background-color,color,scale] duration-300 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-6"
        aria-hidden="true"
      >
        {direction === "left" ? (
          <path d="M20 12H4m0 0 6-6m-6 6 6 6" />
        ) : (
          <path d="M4 12h16m0 0-6-6m6 6-6 6" />
        )}
      </svg>
    </button>
  );
}
