"use client";

import { ArrowRightIcon, HeartIcon, RepeatIcon, UserIcon } from "@/components/icons/DonationIcons";
import { naira, schedulePhrase, type Schedule } from "@/lib/donation";

export type Details = { name: string; email: string; phone: string; anonymous: boolean };

const fields = [
  {
    id: "name",
    label: "Full name",
    type: "text",
    placeholder: "e.g. Aishah Abdullahi",
    autoComplete: "name",
    maxLength: 100,
  },
  {
    id: "email",
    label: "Email",
    type: "email",
    placeholder: "e.g. aishahabdullahi@email.com",
    autoComplete: "email",
    maxLength: 254,
  },
  {
    id: "phone",
    label: "Phone",
    type: "tel",
    placeholder: "+234 800 000 0000",
    autoComplete: "tel",
    maxLength: 20,
  },
] as const;

export function DetailsStep({
  amount,
  schedule,
  details,
  error,
  pending,
  onChange,
  onBack,
  onSubmit,
}: {
  amount: number;
  schedule: Schedule;
  details: Details;
  error: string;
  pending: boolean;
  onChange: (details: Details) => void;
  onBack: () => void;
  onSubmit: () => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!pending) onSubmit();
      }}
    >
      <h1
        tabIndex={-1}
        className="text-foreground text-2xl leading-tight font-semibold tracking-tight outline-none lg:text-[2rem] lg:leading-10"
      >
        Your details
      </h1>
      <p className="text-muted-foreground mt-1.5 text-sm">Just so we can send your receipt.</p>

      <div className="bg-primary/10 mt-8 flex flex-col gap-3 rounded-2xl p-4 text-sm sm:flex-row sm:items-center lg:mt-9">
        <span className="text-primary grid size-9 shrink-0 place-items-center rounded-full bg-white">
          <UserIcon className="size-4.5" />
        </span>
        <div>
          <p className="text-foreground font-medium">No account needed</p>
          <p className="text-muted-foreground">You give as a guest in 30 seconds.</p>
        </div>
      </div>

      <div className="mt-8 space-y-4 lg:mt-9">
        {fields.map(({ id, label, ...input }) => (
          <div key={id}>
            <label htmlFor={id} className="text-foreground text-sm font-medium">
              {label}
              {id === "phone" && (
                <span className="text-muted-foreground ml-2 text-xs font-normal">(optional)</span>
              )}
            </label>
            <input
              id={id}
              name={id}
              required={id !== "phone"}
              value={details[id]}
              onChange={(e) => onChange({ ...details, [id]: e.target.value })}
              className="border-border text-foreground placeholder:text-subtle focus:border-primary mt-2 h-14 w-full rounded-[0.875rem] border px-4.5 text-base transition-colors duration-300 outline-none"
              {...input}
            />
          </div>
        ))}
      </div>

      <label className="text-foreground mt-8 flex cursor-pointer items-center gap-2.5 text-sm font-medium lg:mt-9">
        <HeartIcon className="size-5" />
        <span className="flex-1">Give anonymously</span>
        <input
          type="checkbox"
          role="switch"
          checked={details.anonymous}
          onChange={(e) => onChange({ ...details, anonymous: e.target.checked })}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className="bg-border peer-checked:bg-primary peer-focus-visible:outline-primary flex h-6 w-11 rounded-full p-[3px] transition-colors duration-300 peer-checked:*:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2"
        >
          <span className="size-4.5 rounded-full bg-white shadow-sm transition-transform duration-300 ease-out" />
        </span>
      </label>

      {schedule.every !== "once" && (
        <p className="bg-accent/10 text-foreground mt-8 flex items-center gap-3 rounded-2xl px-4 py-3.5 text-sm lg:mt-9">
          <RepeatIcon className="text-accent size-5 shrink-0" />
          {naira(amount)} {schedulePhrase(schedule)}. Pause or cancel anytime from your email.
        </p>
      )}

      <p role="alert" className="text-sm text-red-600">
        {error && <span className="mt-6 block">{error}</span>}
      </p>

      <div className="mt-7 flex flex-col-reverse gap-3 lg:mt-9 lg:flex-row lg:gap-6">
        <button
          type="button"
          onClick={onBack}
          disabled={pending}
          className="text-muted-foreground hover:text-foreground h-13 rounded-full border border-black/30 px-6 text-base font-medium transition-colors duration-300 disabled:opacity-60 lg:h-12"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={pending}
          className="bg-primary text-primary-foreground flex h-13 items-center justify-center gap-2 rounded-full text-base font-semibold transition-[box-shadow,filter,scale] duration-300 hover:shadow-[0_10px_24px_-8px_rgb(188_102_255/0.75)] hover:brightness-105 active:scale-[0.97] disabled:opacity-80 lg:h-12 lg:flex-1"
        >
          Continue to payment
          {pending ? (
            <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          ) : (
            <ArrowRightIcon className="size-5" />
          )}
        </button>
      </div>
    </form>
  );
}
