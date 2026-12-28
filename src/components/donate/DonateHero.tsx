import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { SproutIcon } from "@/components/icons/DonationIcons";
import { site } from "@/lib/site";

const delay = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties;

// The arc of photos, measured on the design's 1440px canvas. Each photo is cut to
// its own shape (`path`, in the photo's own pixels) and everything scales together.
const ARC = { w: 1440, h: 437 };
const photos = [
  {
    image: "mosque",
    x: -166.3,
    y: 1.0,
    w: 235.1,
    h: 261.5,
    path: "M150.1 0.6C151.2 1.4 153.5 2.9 156.7 4.9C163.2 9 173.9 15.5 188.7 23.5C228.2 45 246.7 93.1 227.5 133.8L193.4 205.8C170.4 254.5 112.4 276.4 65.1 250.7C45.4 239.9 30 230.8 19.1 223.9C13.7 220.5 9.4 217.7 6.2 215.5C4.6 214.4 3.2 213.5 2.2 212.8C1.7 212.5 1.2 212.1 0.8 211.9C0.7 211.8 0.6 211.7 0.5 211.6L0.3 211.5L0.2 211.5L0.2 211.4L0.1 211.4L0 211.3C-0 211.2 -0.1 211.2 74.8 105.8C149.7 0.5 149.7 0.4 149.7 0.4L149.6 0.3L149.5 0.3L149.5 0.2C149.4 0.2 149.3 0.1 149.2 0.1L149.1 0C149.2 0 149.5 0.3 150.1 0.6Z",
  },
  {
    image: "iftar",
    x: 38.5,
    y: 83.9,
    w: 207.1,
    h: 255.0,
    path: "M49.8 249.5C0.6 231.7 -11.6 179.2 10.8 131.9L48.2 52.9C66.2 14.9 90.9 -10 130.6 3.9C178 20.4 222.4 81.3 202 127.2L166.4 207.2C148.1 248.1 92 264.7 49.8 249.5Z",
  },
  {
    image: "iftar",
    x: 235.0,
    y: 145.9,
    w: 272.5,
    h: 266.1,
    path: "M74.2 250.5C14.4 238.1 -16.2 173.1 8.7 117.3L33.9 60.6C53.7 16.2 102.3 -7.2 150 1.9C160.8 4 171.9 6 183.1 7.9C240.4 17.6 281 71 270.9 128.2L260.9 185.1C251.7 237.1 203.6 273.3 151.5 264.8C124.8 260.5 99 255.7 74.2 250.5Z",
  },
  {
    image: "groceries",
    x: 520.6,
    y: 176.2,
    w: 358.1,
    h: 259.9,
    path: "M90.3 257.7C32.2 255 -8.6 201 1.5 143.7L11.9 84.7C21 33.6 67.6 -1.8 119.5 0.1C141.7 0.9 164.4 1.3 187.7 1.3C205.6 1.3 223.2 1.1 240.4 0.7C291.6 -0.6 337.2 34.7 346.1 85.1L356.6 144.3C366.8 202.3 325 256.6 266.2 258.6C240.7 259.5 214.5 259.9 187.7 259.9C154.3 259.9 121.9 259.2 90.3 257.7Z",
  },
  {
    image: "water",
    x: 892.6,
    y: 151.7,
    w: 262.0,
    h: 264.7,
    path: "M119.3 263.8C67.7 271 20.6 235 11.6 183.6L1.5 126.8C-8.7 68.9 33.1 15 91.3 6.5C102.4 4.9 113.3 3.2 124 1.4C177.2 -7.3 229.7 24.1 243.5 76.2L258.6 133.4C273.1 187.9 239.6 243.8 184 253.6C163.1 257.2 141.5 260.6 119.3 263.8Z",
  },
  {
    image: "iftar",
    x: 1155.4,
    y: 97.2,
    w: 233.1,
    h: 254.9,
    path: "M145.6 250.1C91.2 267.5 33.4 235.7 18.8 180.6L3.6 123.4C-10 72.2 15.6 20.7 66 4.8C115.7 -10.7 175.2 12.2 197.5 59.2L223.7 114.5C248.2 166.2 223.3 225.1 168.8 242.6C161.1 245.1 153.3 247.6 145.6 250.1Z",
  },
  {
    image: "ramadan",
    x: 1365.8,
    y: 1.7,
    w: 240.5,
    h: 264.5,
    path: "M8.3 143.6C-12.8 99 7.9 46.5 51.2 22.9C65.7 14.9 76.1 8.6 82.4 4.6C85.5 2.6 87.6 1.2 88.7 0.5C89.1 0.2 89.3 0.1 89.4 0L89.3 0.1L89.2 0.1L89.1 0.2L89 0.3L88.9 0.3L88.8 0.4C88.8 0.4 88.8 0.5 120.8 44.6L208.6 165.6C240.6 209.8 240.6 209.8 240.5 209.9L240.5 209.9L240.4 209.9L240.2 210.1C240 210.2 239.9 210.3 239.7 210.5C239.3 210.8 238.8 211.1 238.3 211.5C237.2 212.2 235.8 213.2 234.2 214.3C231 216.5 226.6 219.4 221.1 222.9C210.2 229.8 194.8 239.1 175 249.9C172.6 251.2 170.1 252.6 167.5 253.9C120 279.4 62.1 257.1 39 208.4L8.3 143.6Z",
  },
];

const pct = (value: number, total: number) => `${((value / total) * 100).toFixed(3)}%`;

export function DonateHero() {
  return (
    <section className="overflow-hidden pt-12 pb-13 lg:pt-18 lg:pb-20">
      <div className="flex flex-col items-center px-5 text-center">
        <p
          className="rise-in bg-primary/10 text-primary flex h-[2.3125rem] items-center gap-1.5 rounded-full px-3.5 text-sm font-medium"
          style={delay(0)}
        >
          <SproutIcon className="size-4" />
          Sadaqah never decreases wealth
        </p>

        <h1
          className="rise-in text-foreground mt-6 text-[2.25rem] leading-[1.2] font-semibold tracking-tight lg:mt-4 lg:text-[3.75rem]"
          style={delay(100)}
        >
          Plant seeds for <br className="hidden lg:block" />
          the Akhirah.
        </h1>

        <Link
          href={site.donateUrl}
          className="rise-in bg-primary text-primary-foreground mt-6 inline-flex h-10 items-center rounded-full px-6 text-base font-semibold transition-[box-shadow,filter,scale] duration-300 hover:shadow-[0_10px_24px_-8px_rgb(188_102_255/0.75)] hover:brightness-105 active:scale-[0.97] lg:mt-4"
          style={delay(200)}
        >
          Donate now
        </Link>
      </div>

      {/* Decorative: the same photos are described in the campaign cards below. */}
      <div
        aria-hidden="true"
        className="relative left-1/2 w-[max(100%,46.8rem)] -translate-x-1/2 lg:-mt-[3.4vw]"
        style={{ aspectRatio: `${ARC.w} / ${ARC.h}` }}
      >
        {photos.map((p, i) => (
          <div
            key={i}
            className="rise-in absolute"
            style={{
              left: pct(p.x, ARC.w),
              top: pct(p.y, ARC.h),
              width: pct(p.w, ARC.w),
              height: pct(p.h, ARC.h),
              // Middle photo first, then outwards.
              ...delay(300 + Math.abs(i - 3) * 100),
            }}
          >
            <svg className="absolute size-0">
              <clipPath id={`donate-photo-${i}`} clipPathUnits="objectBoundingBox">
                <path d={p.path} transform={`scale(${1 / p.w} ${1 / p.h})`} />
              </clipPath>
            </svg>
            <div className="relative size-full" style={{ clipPath: `url(#donate-photo-${i})` }}>
              <Image
                src={`/images/donate/${p.image}.jpg`}
                alt=""
                fill
                loading="eager"
                sizes="(min-width: 1024px) 30vw, 24rem"
                className="object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
