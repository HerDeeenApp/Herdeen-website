import Image from "next/image";

export type Screen = { key: string; src: string; alt: string };

const screens = {
  home: {
    key: "home",
    src: "/images/screens/Home.png",
    alt: "HerDeen home screen showing today's Hijri date, the next prayer time, quick links to Salah, Adhkar, Quran and Tasbih, morning adhkar and today's tasks",
  },
  profile: { key: "profile", src: "/images/screens/Profile.png", alt: "HerDeen profile screen" },
  planner: {
    key: "planner",
    src: "/images/screens/Planner.png",
    alt: "HerDeen planner screen with today's tasks listed by time",
  },
  tracker: {
    key: "tracker",
    src: "/images/screens/Solah.png",
    alt: "HerDeen tracker screen showing today's five prayers marked prayed, upcoming or not prayed",
  },
  cycle: {
    key: "cycle",
    src: "/images/screens/Cycle.png",
    alt: "HerDeen My Cycle screen showing the period calendar and worship suggestions for the day",
  },
} satisfies Record<string, Screen>;

/**
 * The screens the traveling phone shows, one entry per <PhoneSlot step>.
 * A step with several screens (like the features tabs) shows one at a time,
 * picked with the slot's `variant`.
 */
export const journeySteps: Screen[][] = [
  [screens.home],
  [screens.profile],
  [screens.planner, screens.tracker, screens.cycle],
];

// Where the full export sits relative to the phone body
const EXPORT = { width: 555, height: 992, bodyX: 69, bodyY: 40, bodyW: 395, bodyH: 832 };
const imageBox = {
  left: `${(-EXPORT.bodyX / EXPORT.bodyW) * 100}%`,
  top: `${(-EXPORT.bodyY / EXPORT.bodyH) * 100}%`,
  width: `${(EXPORT.width / EXPORT.bodyW) * 100}%`,
  height: `${(EXPORT.height / EXPORT.bodyH) * 100}%`,
};

export function PhoneScreen({ screen, priority = false }: { screen: Screen; priority?: boolean }) {
  return (
    <div className="absolute" style={imageBox}>
      <Image
        src={screen.src}
        alt={screen.alt}
        fill
        sizes="(min-width: 1024px) 560px, (min-width: 640px) 410px, 330px"
        priority={priority}
        className="object-contain"
      />
    </div>
  );
}

/** All screens of a step stacked; only the active one shows (crossfades on change). */
export function StepScreens({
  step,
  variant = 0,
  priority = false,
}: {
  step: number;
  variant?: number;
  priority?: boolean;
}) {
  const list = journeySteps[step] ?? [];
  return list.map((screen, i) => (
    <div
      key={screen.key}
      data-active={i === variant}
      aria-hidden={i !== variant || undefined}
      className="absolute inset-0 opacity-0 transition-opacity duration-500 ease-out data-[active=true]:opacity-100"
    >
      <PhoneScreen screen={screen} priority={priority && i === variant} />
    </div>
  ));
}
