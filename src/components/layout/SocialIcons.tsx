// Outline icons matching the footer design (20px, 1.5px stroke, currentColor).

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "size-5",
  "aria-hidden": true,
};

export function InstagramIcon() {
  return (
    <svg {...base}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.25" cy="6.75" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function LinkedInIcon() {
  return (
    <svg {...base}>
      <circle cx="5" cy="4.5" r="1.75" />
      <path d="M3.5 9h3v11.5h-3zM10 9h2.8v1.6c.6-1 1.9-1.9 3.7-1.9 3 0 4 1.9 4 4.9v6.9h-3v-6.3c0-1.5-.4-2.7-1.9-2.7S13 12.7 13 14.2v6.3h-3z" />
    </svg>
  );
}

export function XIcon() {
  return (
    <svg {...base}>
      <path d="M4 4l6.5 8.6L4.3 20M20 4l-6.1 7.1M4 4h4.5L20 20h-4.5z" />
    </svg>
  );
}

export function SubstackIcon() {
  return (
    <svg {...base}>
      <path d="M5 3.5h14M5 7.25h14M5 11h14v9.5l-7-4-7 4z" />
    </svg>
  );
}
