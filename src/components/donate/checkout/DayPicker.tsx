"use client";

import { useEffect, useRef, useState } from "react";
import { CloseIcon } from "@/components/icons/DonationIcons";
import { weekdays, type Schedule } from "@/lib/donation";

const week = [1, 2, 3, 4, 5, 6, 0]; // Monday first
const month = [...Array.from({ length: 28 }, (_, i) => i + 1), "last" as const];
const FRIDAY = 5;

/** Picks the day a gift repeats on. A sheet from the bottom on phones, a dialog on desktop. */
export function DayPicker({
  every,
  current,
  onDone,
  onClose,
}: {
  every: "week" | "month";
  current: Schedule;
  onDone: (schedule: Schedule) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [day, setDay] = useState<number | "last">(
    current.every === every ? current.day : every === "week" ? FRIDAY : 1,
  );

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  const done = () => {
    if (every === "month") onDone({ every, day });
    else if (day !== "last") onDone({ every, day });
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="day-picker-heading"
      onClose={onClose}
      // The padding is on the inner div, so a click on the dialog itself is on the backdrop.
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      className="rise-in mt-auto w-full max-w-none rounded-t-[2rem] bg-white backdrop:bg-black/30 sm:m-auto sm:max-w-[37.5rem] sm:rounded-[2rem]"
    >
      <div className="px-5 pt-6 pb-8 sm:p-8">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-muted-foreground text-base font-medium">
              What day of the {every} works for you?
            </p>
            <h2
              id="day-picker-heading"
              className="text-foreground mt-0.5 text-xl font-semibold tracking-tight sm:text-2xl"
            >
              Choose your preferred day
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={() => dialog.current?.close()}
            className="border-border text-foreground hover:bg-background focus-visible:outline-primary grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <div
          className={`mt-8 gap-2 sm:mt-11 sm:gap-2.5 ${
            every === "week" ? "flex flex-wrap" : "grid grid-cols-6"
          }`}
        >
          {(every === "week" ? week : month).map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={d === day}
              onClick={() => setDay(d)}
              className={`focus-visible:outline-primary h-13 rounded-full border text-base font-medium transition-colors duration-300 focus-visible:outline-2 ${
                every === "week" ? "px-8" : ""
              } ${d === "last" ? "col-span-2" : ""} ${
                d === day
                  ? "bg-primary/10 text-primary border-transparent"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {d === "last" ? "Last day" : every === "week" ? weekdays[d] : d}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={done}
          className="bg-primary text-primary-foreground mt-7 h-13 w-full rounded-full text-base font-semibold transition-[box-shadow,filter,scale] duration-300 hover:shadow-[0_10px_24px_-8px_rgb(188_102_255/0.75)] hover:brightness-105 active:scale-[0.97] sm:mt-12"
        >
          Done
        </button>
      </div>
    </dialog>
  );
}
