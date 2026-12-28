// Rules and wording for a gift, shared by the checkout, the server action and the receipt.

/** How often a gift repeats. Weekdays are 0 (Sunday) to 6; month days are 1 to 28, or the last. */
export type Schedule =
  { every: "once" } | { every: "week"; day: number } | { every: "month"; day: number | "last" };

export const weekdays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export const MIN_GIFT = 100;
export const MAX_GIFT = 10_000_000;

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const full = new Intl.NumberFormat("en");

/** 820000 → "₦820K" */
export const nairaShort = (amount: number) => `₦${compact.format(amount)}`;
/** 820000 → "₦820,000" */
export const naira = (amount: number) => `₦${full.format(amount)}`;

/** 1.5%, as in the design (₦150 on ₦10,000). TODO: match the final Paystack pricing. */
export const processingFee = (amount: number) => Math.round(amount * 0.015);

function ordinal(n: number) {
  const suffix = n > 10 && n < 14 ? "th" : (["th", "st", "nd", "rd"][n % 10] ?? "th");
  return `${n}${suffix}`;
}

/** "Every Friday", "11th of every month" */
export function describeSchedule(schedule: Schedule) {
  if (schedule.every === "once") return "One-time";
  if (schedule.every === "week") return `Every ${weekdays[schedule.day]}`;
  return `${schedule.day === "last" ? "Last day" : ordinal(schedule.day)} of every month`;
}

/** For use mid-sentence: "every Friday", "on the 11th of every month" */
export function schedulePhrase(schedule: Schedule) {
  if (schedule.every === "once") return "one-time";
  if (schedule.every === "week") return `every ${weekdays[schedule.day]}`;
  return `on the ${schedule.day === "last" ? "last day" : ordinal(schedule.day)} of every month`;
}

/** The first gift is taken today; this is the date of the one after it. */
export function nextGiftDate(schedule: Schedule, today: Date): Date | null {
  const [y, m, d] = [today.getFullYear(), today.getMonth(), today.getDate()];
  if (schedule.every === "once") return null;
  if (schedule.every === "week") {
    return new Date(y, m, d + ((schedule.day - today.getDay() + 7) % 7 || 7));
  }
  const inMonth = (month: number) =>
    schedule.day === "last" ? new Date(y, month + 1, 0) : new Date(y, month, schedule.day);
  const thisMonth = inMonth(m);
  return thisMonth.getDate() > d ? thisMonth : inMonth(m + 1);
}

/** "Fri, 11 Dec", or "Fri, 11 Dec 2026" with the year */
export function formatDate(date: Date, withYear = false) {
  const weekday = date.toLocaleDateString("en-GB", { weekday: "short" });
  const rest = date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: withYear ? "numeric" : undefined,
  });
  return `${weekday}, ${rest}`;
}

export function isSchedule(value: unknown): value is Schedule {
  if (typeof value !== "object" || value === null) return false;
  const { every, day } = value as { every?: unknown; day?: unknown };
  const between = (min: number, max: number) =>
    Number.isInteger(day) && (day as number) >= min && (day as number) <= max;
  if (every === "once") return true;
  if (every === "week") return between(0, 6);
  return every === "month" && (day === "last" || between(1, 28));
}
