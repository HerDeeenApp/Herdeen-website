"use server";

import { addSubscriber, NewsletterNotConfiguredError } from "@/lib/newsletter";

export type SubscribeState = {
  status: "idle" | "success" | "error";
  message: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function subscribe(
  _prev: SubscribeState,
  formData: FormData,
): Promise<SubscribeState> {
  // Honeypot: real people never see or fill this field; bots usually do.
  if (formData.get("company")) {
    return { status: "success", message: "Thank you for subscribing!" };
  }

  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  if (!EMAIL.test(email) || email.length > 254) {
    return { status: "error", message: "Please enter a valid email address." };
  }

  try {
    await addSubscriber(email);
    return { status: "success", message: "You're in! Watch your inbox for our next letter." };
  } catch (error) {
    if (error instanceof NewsletterNotConfiguredError) {
      if (process.env.NODE_ENV !== "production") {
        console.log(`[newsletter] not connected; would subscribe ${email}`);
        return { status: "success", message: "You're in!" };
      }
      return { status: "error", message: "Sign-ups open soon. Please check back shortly." };
    }
    console.error("[newsletter] subscribe failed", error);
    return { status: "error", message: "Something went wrong. Please try again." };
  }
}
