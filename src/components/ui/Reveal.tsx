"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const offsets: Record<string, Record<string, string>> = {
  below: {},
  left: { "--reveal-x": "-48px", "--reveal-y": "0px" },
  right: { "--reveal-x": "48px", "--reveal-y": "0px" },
};

/**
 * Fades its children up the first time they scroll into view.
 * Styles live in globals.css (.reveal). `delay` (ms) staggers neighbouring items.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
  from = "below",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
  /** Direction it moves in from. */
  from?: "below" | "left" | "right";
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // No negative margin: items at the very bottom of the page must still be able to trigger.
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      data-visible={visible}
      className={`reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms`, ...offsets[from] } as unknown as CSSProperties}
    >
      {children}
    </Tag>
  );
}
