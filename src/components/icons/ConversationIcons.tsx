// Line icons for the Muslimah Conversations section: 24 grid, 1.5 stroke, currentColor.

type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export function SpotifyIcon({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9.25" />
      <path d="M7.5 9.6c3-.9 6.3-.6 9 .9M8 12.6c2.4-.7 5-.4 7.2.8M8.6 15.4c1.8-.5 3.7-.3 5.3.6" />
    </svg>
  );
}

export function CalendarIcon({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M16 2.75v3M8 2.75v3M3.75 9.25h16.5" />
      <rect x="3.75" y="4.25" width="16.5" height="16.5" rx="3" />
      <path
        d="M8 13.25h.01M12 13.25h.01M16 13.25h.01M8 17h.01M12 17h.01M16 17h.01"
        strokeWidth={2}
      />
    </svg>
  );
}

export function LocationIcon({ className = "size-5" }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 21.25s-7-5.6-7-11.25a7 7 0 0 1 14 0c0 5.65-7 11.25-7 11.25Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
