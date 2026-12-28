import {
  CheckIcon,
  LockIcon,
  NoAccountIcon,
  RepeatIcon,
  SadaqahIcon,
  ShieldIcon,
} from "@/components/icons/DonationIcons";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  { title: "Pick a cause", text: "Sadaqah, Ramadan or partner", Icon: SadaqahIcon },
  { title: "Once or recurring", text: "One-time, weekly or monthly", Icon: RepeatIcon },
  { title: "Pay securely", text: "No sign-up. Receipt by email", Icon: ShieldIcon },
];

const promises = [
  { label: "Secure checkout", Icon: LockIcon },
  { label: "No account needed", Icon: NoAccountIcon },
  { label: "100% to the cause", Icon: CheckIcon },
  { label: "Cancel anytime", Icon: RepeatIcon },
];

export function Steps() {
  return (
    <section
      aria-labelledby="steps-heading"
      className="bg-secondary px-5 py-14 lg:px-[9.38rem] lg:py-30"
    >
      <Reveal>
        <h2
          id="steps-heading"
          className="text-foreground text-center text-[2.25rem] leading-[1.2] font-semibold tracking-tight lg:text-5xl lg:leading-[1.2]"
        >
          Giving in 3 simple steps
        </h2>
      </Reveal>

      <ol className="mt-8 grid gap-3 lg:mt-12 xl:grid-cols-3 xl:gap-4">
        {steps.map(({ title, text, Icon }, i) => (
          <Reveal as="li" key={title} delay={i * 100} className="bg-foreground rounded-3xl p-2">
            <div className="flex h-[6.375rem] items-center justify-between rounded-[0.875rem] border border-white/10 bg-white/10 px-5 text-white">
              <Icon className="size-10" />
              <span
                aria-hidden="true"
                className="text-subtle grid size-15 place-items-center rounded-full border-[1.6px] border-white/10 text-xl font-semibold xl:text-2xl"
              >
                {i + 1}
              </span>
            </div>
            <div className="px-6 pt-6.5 pb-6 text-white">
              <h3 className="text-xl leading-8 font-semibold xl:text-2xl xl:leading-9">{title}</h3>
              <p className="text-sm">{text}</p>
            </div>
          </Reveal>
        ))}
      </ol>

      <Reveal delay={150}>
        <ul className="text-foreground mt-8 flex flex-col items-center gap-2.5 lg:mt-12 lg:flex-row lg:flex-wrap lg:justify-center lg:gap-3">
          {promises.map(({ label, Icon }) => (
            <li
              key={label}
              className="flex h-[2.9375rem] items-center gap-2 rounded-full border border-black/30 px-4.5 text-sm font-medium lg:h-12.5 lg:text-base lg:font-normal"
            >
              <Icon className="size-4.5" />
              {label}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
