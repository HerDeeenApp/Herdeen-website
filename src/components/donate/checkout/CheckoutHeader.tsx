import Image from "next/image";
import Link from "next/link";
import { CheckIcon } from "@/components/icons/DonationIcons";

/** Logo and progress. `step` is the current one (1 to 3), or 4 when everything is done. */
export function CheckoutHeader({ step }: { step: 1 | 2 | 3 | 4 }) {
  return (
    <header className="border-border border-b bg-white">
      <div className="flex h-16 items-center justify-between px-5 lg:h-18 lg:px-[9.38rem]">
        <Link href="/" aria-label="HerDeen home">
          <Image
            src="/images/full-logo.svg"
            alt="HerDeen"
            width={147}
            height={32}
            loading="eager"
            className="h-7 w-auto lg:h-8"
          />
        </Link>
        <ol aria-label="Progress" className="flex text-sm font-medium">
          {["Gift", "Details", "Payment"].map((label, i) => {
            const n = i + 1;
            return (
              <li
                key={label}
                aria-current={n === step ? "step" : undefined}
                className={`grid size-8 place-items-center rounded-full border transition-colors duration-300 ${
                  n <= step
                    ? "bg-primary/10 text-primary border-transparent"
                    : "border-border text-muted-foreground"
                }`}
              >
                <span className="sr-only">
                  {label}
                  {n < step ? ", done" : ""}
                </span>
                <span aria-hidden="true">{n < step ? <CheckIcon className="size-4" /> : n}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </header>
  );
}
