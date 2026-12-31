"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Counts from 0 to `target` the first time it scrolls into view.
 * `decimals` for numbers like 4.9; `compact` shows 1000+ as "1K" (counting up through 250, 730…).
 */
export function CountUp({
  target,
  suffix = "",
  decimals = 0,
  compact = false,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
  compact?: boolean;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = requestAnimationFrame(() => setCount(target));
      return () => cancelAnimationFrame(frame);
    }

    let frame = 0;
    let startTime: number | undefined;
    let observer: IntersectionObserver | undefined;

    const animate = () => {
      observer?.disconnect();

      const step = (time: number) => {
        startTime ??= time;
        const progress = Math.min((time - startTime) / 1400, 1);
        const eased = 1 - (1 - progress) ** 3;
        setCount(target * eased);

        if (progress < 1) frame = requestAnimationFrame(step);
      };

      frame = requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) animate();
        },
        { threshold: 0.6 },
      );
      observer.observe(element);
    } else {
      animate();
    }

    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  const format = (n: number) => {
    if (compact && n >= 1000) {
      const k = n / 1000;
      return `${Number.isInteger(k) ? k : k.toFixed(1)}K`;
    }
    return n.toFixed(decimals);
  };
  // Round down while counting so it never shows the final value early.
  const shown = count >= target ? target : Math.floor(count * 10 ** decimals) / 10 ** decimals;

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {format(shown)}
        {suffix}
      </span>
      <span className="sr-only">
        {format(target)}
        {suffix}
      </span>
    </>
  );
}
