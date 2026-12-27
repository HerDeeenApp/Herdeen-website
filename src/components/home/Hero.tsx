import Link from "next/link";
import type { CSSProperties } from "react";
import { site } from "@/lib/site";
import { PhoneSlot } from "./phone/PhoneSlot";
import Image from "next/image";

const delay = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Image
        src="/images/doodles.svg"
        alt=""
        fill
        priority
        className="-z-10 object-cover object-top"
      />

      <div className="mx-auto flex max-w-3xl flex-col items-center px-5 pt-12 pb-20 text-center sm:pt-16 lg:pt-20 lg:pb-[8.4rem]">
        <p className="rise-in text-muted-foreground text-sm sm:text-base" style={delay(0)}>
          An app that understands your flow
        </p>

        <h1
          className="rise-in text-foreground mt-3 text-[2.4rem] leading-[1.18] font-semibold tracking-tight text-balance sm:text-5xl lg:mt-4 lg:text-[3.5rem] lg:leading-[1.25]"
          style={delay(100)}
        >
          Structure your deen <br className="hidden sm:block" />
          and dunya, every day
        </h1>

        <Link
          href={site.appUrl}
          className="rise-in bg-primary text-primary-foreground mt-7 inline-flex h-[3.1rem] items-center rounded-full px-10 text-base font-semibold transition-[box-shadow,filter,scale] duration-300 hover:shadow-[0_10px_24px_-8px_rgb(188_102_255/0.75)] hover:brightness-105 active:scale-[0.97] lg:mt-8 lg:h-[2.95rem] lg:px-9 lg:text-[0.94rem]"
          style={delay(200)}
        >
          Download the app
        </Link>

        <PhoneSlot
          step={0}
          priority
          className="mt-9 w-[14.5rem] sm:w-[18rem] lg:mt-[8.2rem] lg:w-[24.5rem]"
        />
      </div>
    </section>
  );
}
