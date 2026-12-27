import { PhoneSlot } from "./phone/PhoneSlot";

// TEMPORARY: stands in for the "Built for" section so the traveling phone can be tested.
// Replace with the real section when its design is ready, keeping a <PhoneSlot step={1} />.
export function BuiltForPlaceholder() {
  return (
    <section className="px-5 py-24 lg:px-12 lg:py-40 xl:px-[9.38rem]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 lg:flex-row lg:justify-between">
        <div className="max-w-md text-center lg:text-left">
          <p className="text-muted-foreground text-sm">Placeholder section</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight lg:text-5xl">Built for…</h2>
          <p className="text-muted-foreground mt-4">
            The phone flies here from the hero and its screen changes on the way. Swap this section
            for the real design and keep the phone slot.
          </p>
        </div>
        <PhoneSlot step={1} className="w-[14.5rem] sm:w-[18rem] lg:w-[20rem]" />
      </div>
    </section>
  );
}
