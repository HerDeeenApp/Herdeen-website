// Where donations are paid. Server-only: called from the donate server action and success page.

import { isSchedule, type Schedule } from "./donation";

export class PaymentsNotConfiguredError extends Error {}

export type Donation = {
  campaign: string; // slug
  amount: number; // naira, without the fee
  fee: number;
  schedule: Schedule;
  name: string;
  email: string;
  phone: string;
  anonymous: boolean;
};

export type Receipt = Pick<Donation, "campaign" | "amount" | "fee" | "schedule" | "email"> & {
  reference: string;
};

const preview = process.env.NODE_ENV !== "production";

/**
 * Start a payment and return the page to send the donor to.
 * TODO: create a Paystack transaction here and return its authorization_url, with
 * /donate/<slug>/success as the callback. Weekly and monthly gifts also need the card saved
 * and charged again on the chosen day.
 */
export async function createPayment(donation: Donation): Promise<string> {
  if (!preview) throw new PaymentsNotConfiguredError("Paystack isn't connected yet.");

  // Development only: skip payment and carry the gift to the success page in the link.
  const { campaign, amount, fee, schedule, email } = donation;
  const gift = Buffer.from(JSON.stringify({ campaign, amount, fee, schedule, email }));
  return `/donate/${campaign}/success?reference=${gift.toString("base64url")}`;
}

/**
 * Look up a completed payment. Returns null unless the money was really received.
 * TODO: verify the reference with Paystack here. Never trust the link alone.
 */
export async function getReceipt(reference: string): Promise<Receipt | null> {
  if (!preview) return null;
  try {
    const gift = JSON.parse(Buffer.from(reference, "base64url").toString());
    return isSchedule(gift.schedule) ? { ...gift, reference: "HD-PREVIEW" } : null;
  } catch {
    return null;
  }
}
