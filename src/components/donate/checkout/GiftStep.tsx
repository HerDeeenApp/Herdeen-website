"use client";

import { useState } from "react";
import { ArrowRightIcon } from "@/components/icons/DonationIcons";
import { MAX_GIFT, MIN_GIFT, naira, weekdays, type Schedule } from "@/lib/donation";
import { DayPicker } from "./DayPicker";

const presets = [2000, 5000, 10_000, 20_000, 50_000, 100_000];

/** The chosen day shows on its button: "Fridays", "Day 11", "Last day". */
function label(every: Schedule["every"], schedule: Schedule) {
  if (every === "week") {
    return schedule.every === "week" ? `${weekdays[schedule.day]}s` : "Weekly";
  }
  if (schedule.every !== "month") return "Monthly";
  return schedule.day === "last" ? "Last day" : `Day ${schedule.day}`;
}

export function GiftStep({
  amount,
  schedule,
  onAmount,
  onSchedule,
  onContinue,
}: {
  amount: number;
  schedule: Schedule;
  onAmount: (amount: number) => void;
  onSchedule: (schedule: Schedule) => void;
  onContinue: () => void;
}) {
  const [picking, setPicking] = useState<"week" | "month" | null>(null);
  const [error, setError] = useState("");

  const changeAmount = (value: number) => {
    setError("");
    onAmount(value);
  };

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (amount < MIN_GIFT) setError(`The smallest gift is ${naira(MIN_GIFT)}.`);
        else if (amount > MAX_GIFT) setError(`The largest gift is ${naira(MAX_GIFT)}.`);
        else onContinue();
      }}
    >
      <h1
        tabIndex={-1}
        className="text-foreground text-2xl leading-tight font-semibold tracking-tight outline-none lg:text-[2rem] lg:leading-10"
      >
        Choose your gift
      </h1>
      <p className="text-muted-foreground mt-1.5 text-sm">Every amount counts.</p>

      <fieldset className="mt-8 lg:mt-9">
        <legend className="text-foreground text-sm font-medium">How often?</legend>
        <div className="bg-background mt-2 grid grid-cols-3 rounded-full p-1">
          {(["once", "week", "month"] as const).map((every) => {
            const active = schedule.every === every;
            return (
              <button
                key={every}
                type="button"
                aria-pressed={active}
                aria-haspopup={every === "once" ? undefined : "dialog"}
                onClick={() =>
                  every === "once" ? onSchedule({ every: "once" }) : setPicking(every)
                }
                className={`focus-visible:outline-primary h-10.5 rounded-full text-sm whitespace-nowrap transition-colors duration-300 focus-visible:outline-2 lg:h-14 lg:text-base ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-foreground hover:text-primary"
                }`}
              >
                {every === "once" ? (
                  <>
                    <span className="hidden lg:inline">Give once</span>
                    <span className="lg:hidden">Once</span>
                  </>
                ) : (
                  label(every, schedule)
                )}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="border-border mt-7 border-t pt-7 lg:mt-9 lg:pt-9">
        <label htmlFor="amount" className="text-foreground text-sm font-medium">
          Amount
        </label>
        <div className="border-border focus-within:border-primary mt-3 flex h-20 items-center gap-4 rounded-2xl border px-6 font-semibold transition-colors duration-300 lg:h-25">
          <span aria-hidden="true" className="text-muted-foreground text-2xl lg:text-[2.5rem]">
            ₦
          </span>
          <input
            id="amount"
            inputMode="numeric"
            autoComplete="off"
            placeholder="00.00"
            value={amount ? amount.toLocaleString("en") : ""}
            // Whole naira only: drop anything after a decimal point, then keep the digits.
            onChange={(e) =>
              changeAmount(Number(e.target.value.split(".")[0].replace(/\D/g, "").slice(0, 9)))
            }
            aria-invalid={!!error}
            aria-describedby="amount-error"
            className="text-foreground placeholder:text-subtle w-full min-w-0 text-right text-xl outline-none lg:text-[2rem]"
          />
        </div>
        <p id="amount-error" aria-live="polite" className="text-sm text-red-600">
          {error && <span className="mt-2 block">{error}</span>}
        </p>

        <div className="mt-7 grid grid-cols-2 gap-2.5 lg:mt-9 lg:grid-cols-3">
          {presets.map((preset) => (
            <button
              key={preset}
              type="button"
              aria-pressed={amount === preset}
              onClick={() => changeAmount(preset)}
              className={`focus-visible:outline-primary h-12.5 rounded-full border text-base font-medium transition-colors duration-300 focus-visible:outline-2 ${
                amount === preset
                  ? "bg-primary/10 text-primary border-transparent"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {naira(preset)}
            </button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="bg-primary text-primary-foreground mt-7 flex h-13 w-full items-center justify-center gap-2 rounded-full text-base font-semibold transition-[box-shadow,filter,scale] duration-300 hover:shadow-[0_10px_24px_-8px_rgb(188_102_255/0.75)] hover:brightness-105 active:scale-[0.97] lg:mt-9"
      >
        Continue
        <ArrowRightIcon className="size-5" />
      </button>

      {picking && (
        <DayPicker
          every={picking}
          current={schedule}
          onClose={() => setPicking(null)}
          onDone={(chosen) => {
            onSchedule(chosen);
            setPicking(null);
          }}
        />
      )}
    </form>
  );
}
