import Image from "next/image";


export const phoneScreens: { key: string; src: string; alt: string }[] = [
  {
    key: "home",
    src: "/images/screens/Home.png",
    alt: "HerDeen home screen showing today's Hijri date, the next prayer time, quick links to Salah, Adhkar, Quran and Tasbih, morning adhkar and today's tasks",
  },
  {
    key: "built-for",
    src: "/images/screens/Profile.png",
    alt: "HerDeen profile screen",
  },
  // Also exported, ready for the next sections:
  // { key: "solah", src: "/images/screens/Solah.png", alt: "HerDeen Salah screen" },
  // { key: "planner", src: "/images/screens/Planner.png", alt: "HerDeen planner screen" },
  // { key: "cycle", src: "/images/screens/Cycle.png", alt: "HerDeen My Cycle screen" },
];

// Where the full export sits relative to the phone body 
const EXPORT = { width: 555, height: 992, bodyX: 69, bodyY: 40, bodyW: 395, bodyH: 832 };
const imageBox = {
  left: `${(-EXPORT.bodyX / EXPORT.bodyW) * 100}%`,
  top: `${(-EXPORT.bodyY / EXPORT.bodyH) * 100}%`,
  width: `${(EXPORT.width / EXPORT.bodyW) * 100}%`,
  height: `${(EXPORT.height / EXPORT.bodyH) * 100}%`,
};

export function PhoneScreen({ index, priority = false }: { index: number; priority?: boolean }) {
  const screen = phoneScreens[index];
  if (!screen) return null;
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
