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

      <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-15 text-center lg:py-[4.89rem]">
        <p className="rise-in text-muted-foreground text-[1.25rem] sm:text-base" style={delay(0)}>
          An app that understands your flow
        </p>

        <h1
          className="rise-in text-foreground mt-3 text-[2.25rem] leading-[1.18] font-semibold tracking-tight text-balance lg:text-[3.75rem] lg:leading-[1.25]"
          style={delay(100)}
        >
          Structure your deen <br className="hidden sm:block" />
          and dunya, every day
        </h1>

        <Link
          href={site.appUrl}
          className="rise-in bg-primary text-primary-foreground mt-6 inline-flex h-12 items-center rounded-full px-8 text-base font-semibold transition-[box-shadow,filter,scale] duration-300 hover:shadow-[0_10px_24px_-8px_rgb(188_102_255/0.75)] hover:brightness-105 active:scale-[0.97] lg:mt-8"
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
