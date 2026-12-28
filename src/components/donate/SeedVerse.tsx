import { SproutIcon } from "@/components/icons/DonationIcons";
import { Reveal } from "@/components/ui/Reveal";

export function SeedVerse() {
  return (
    <section className="lg:border-border px-5 py-13 text-center lg:border-b lg:py-25">
      <Reveal className="mx-auto flex max-w-[47rem] flex-col items-center">
        <div className="bg-primary/10 text-primary grid size-16 place-items-center rounded-full">
          <SproutIcon className="size-8" />
        </div>
        <h2 className="text-muted-foreground mt-5 text-base font-medium lg:text-xl lg:leading-[1.875rem] lg:font-semibold">
          Give once, receive many times over.
        </h2>
        <blockquote className="text-foreground mt-3 text-[2rem] leading-[1.2] font-semibold tracking-tight lg:text-5xl lg:leading-[1.2]">
          “Like a seed that grows seven ears, in every ear a hundred grains.”
        </blockquote>
        <p className="text-primary mt-4 text-lg font-semibold lg:text-xl lg:leading-[1.875rem]">
          Surah Al-Baqarah · 2:261
        </p>
      </Reveal>
    </section>
  );
}
