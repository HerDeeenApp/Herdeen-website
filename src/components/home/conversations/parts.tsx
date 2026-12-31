import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

export const buttonClass =
  "bg-primary text-primary-foreground inline-flex h-[3rem] items-center justify-center gap-2 rounded-full px-8 text-base font-semibold transition-[box-shadow,filter,scale] duration-300 hover:shadow-[0_10px_24px_-8px_rgb(188_102_255/0.75)] hover:brightness-105 active:scale-[0.97]";

const badgeTones = {
  green: "bg-[#28A7451A] text-[#28A745]",
  red: "bg-[#EF44441A] text-[#EF4444]",
};

export function Badge({ tone, children }: { tone: keyof typeof badgeTones; children: ReactNode }) {
  return (
    <span
      className={`inline-flex h-9 items-center rounded-full px-3.5 text-base ${badgeTones[tone]}`}
    >
      {children}
    </span>
  );
}

export function Title({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h3
      id={id}
      className="text-foreground mt-6 text-[1.75rem] leading-[1.27] font-semibold text-balance lg:mt-10 lg:text-[2.5rem]"
    >
      {children}
    </h3>
  );
}

export function Row({
  image,
  imageSide,
  children,
}: {
  image: ReactNode;
  imageSide: "left" | "right";
  children: ReactNode;
}) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-x-15">
      <Reveal from={imageSide} className={imageSide === "right" ? "lg:order-last" : ""}>
        {image}
      </Reveal>
      <Reveal delay={150}>{children}</Reveal>
    </div>
  );
}

export function Picture({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="group relative aspect-square overflow-hidden rounded-[1.25rem]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 490px, 100vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
      />
    </div>
  );
}
