"use server";

import { getCampaign } from "@/lib/campaigns";
import { isSchedule, MAX_GIFT, MIN_GIFT, naira, processingFee } from "@/lib/donation";
import { createPayment, PaymentsNotConfiguredError, type Donation } from "@/lib/payments";

export type DonateResult = { url: string } | { error: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

export async function donate(input: Omit<Donation, "fee">): Promise<DonateResult> {
  // Anyone can call a server action with anything, so check every field again here.
  const name = String(input?.name ?? "").trim();
  const email = String(input?.email ?? "")
    .trim()
    .toLowerCase();
  const phone = String(input?.phone ?? "").trim();
  const campaign = getCampaign(String(input?.campaign));
  const amount = input?.amount;

  if (!campaign) return { error: "We couldn't find that campaign." };
  if (!Number.isInteger(amount) || amount < MIN_GIFT || amount > MAX_GIFT) {
    return { error: `Please enter an amount from ${naira(MIN_GIFT)} to ${naira(MAX_GIFT)}.` };
  }
  if (!isSchedule(input.schedule)) return { error: "Please choose how often to give." };
  if (!name || name.length > 100) return { error: "Please enter your name." };
  if (!EMAIL.test(email) || email.length > 254) {
    return { error: "Please enter a valid email address." };
  }
  if (phone && !PHONE.test(phone)) return { error: "Please enter a valid phone number." };

  try {
    const url = await createPayment({
      campaign: campaign.slug,
      amount,
      fee: processingFee(amount),
      schedule: input.schedule,
      name,
      email,
      phone,
      anonymous: input.anonymous === true,
    });
    return { url };
  } catch (error) {
    if (error instanceof PaymentsNotConfiguredError) {
      return { error: "Donations open soon. Please check back shortly." };
    }
    console.error("[donate] payment failed to start", error);
    return { error: "Something went wrong. You haven't been charged. Please try again." };
  }
}
