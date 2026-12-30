"use client";

import { useEffect, useRef, useState } from "react";

export function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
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
        setCount(Math.round(target * eased));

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

  return (
    <>
      <span ref={ref} aria-hidden="true">
        {count}
        {suffix}
      </span>
      <span className="sr-only">
        {target}
        {suffix}
      </span>
    </>
  );
}
