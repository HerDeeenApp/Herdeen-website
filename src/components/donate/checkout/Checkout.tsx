"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { donate } from "@/app/actions/donate";
import type { Campaign } from "@/lib/campaigns";
import type { Schedule } from "@/lib/donation";
import { CheckoutHeader } from "./CheckoutHeader";
import { DetailsStep, type Details } from "./DetailsStep";
import { GiftStep } from "./GiftStep";
import { GiftSummary } from "./GiftSummary";
import { Redirecting } from "./Redirecting";

/** Gift, details, then off to the payment page. Going back keeps everything filled in. */
export function Checkout({ campaign }: { campaign: Campaign }) {
  const [step, setStep] = useState<1 | 2>(1);
  const [amount, setAmount] = useState(10_000);
  const [schedule, setSchedule] = useState<Schedule>({ every: "once" });
  const [details, setDetails] = useState<Details>({
    name: "",
    email: "",
    phone: "",
    anonymous: false,
  });
  const [error, setError] = useState("");
  const [paymentUrl, setPaymentUrl] = useState("");
  const [pending, startTransition] = useTransition();
  const main = useRef<HTMLElement>(null);
  const screen = paymentUrl ? 3 : step;

  // A new screen starts at the top, with its heading focused for screen readers.
  const lastScreen = useRef(screen);
  useEffect(() => {
    if (lastScreen.current === screen) return;
    lastScreen.current = screen;
    window.scrollTo(0, 0);
    main.current?.querySelector("h1")?.focus({ preventScroll: true });
  }, [screen]);

  const goTo = (next: 1 | 2) => {
    setError("");
    setStep(next);
  };

  const submit = () => {
    setError("");
    startTransition(async () => {
      try {
        const result = await donate({ campaign: campaign.slug, amount, schedule, ...details });
        if ("url" in result) setPaymentUrl(result.url);
        else setError(result.error);
      } catch {
        setError("We couldn't connect. You haven't been charged. Please try again.");
      }
    });
  };

  return (
    <>
      <CheckoutHeader step={screen} />
      <main ref={main} className="flex-1 bg-white px-5 pt-6 pb-14 lg:pt-12 lg:pb-25">
        {paymentUrl ? (
          <Redirecting campaign={campaign} amount={amount} schedule={schedule} url={paymentUrl} />
        ) : (
          <div className="mx-auto grid max-w-[64rem] items-start gap-4 lg:grid-cols-[minmax(0,1fr)_23.75rem] lg:gap-6">
            <section className="border-border rounded-3xl border px-4 py-6 lg:p-10 lg:pt-9">
              {step === 1 ? (
                <GiftStep
                  amount={amount}
                  schedule={schedule}
                  onAmount={setAmount}
                  onSchedule={setSchedule}
                  onContinue={() => goTo(2)}
                />
              ) : (
                <DetailsStep
                  amount={amount}
                  schedule={schedule}
                  details={details}
                  error={error}
                  pending={pending}
                  onChange={setDetails}
                  onBack={() => goTo(1)}
                  onSubmit={submit}
                />
              )}
            </section>
            <GiftSummary campaign={campaign} amount={amount} schedule={schedule} />
          </div>
        )}
      </main>
    </>
  );
}
