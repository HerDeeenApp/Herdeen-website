import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { PhoneSlot } from "@/components/home/phone/PhoneSlot";
import { CountUp } from "@/components/ui/CountUp";
import { TeamCarousel } from "./TeamCarousel";

const principles = [
  "Faith, always. Every project starts with sincere intention.",
  "Intention in everything. How we live and build reflects what matters.",
  "Growth, not perfection. We learn, reflect and begin again.",
  "Sisterhood. No sister should figure it out alone.",
  "Ihsān. We build for the Ummah with care and excellence.",
];

export function AboutPageContent() {
  return (
    <>
      <div className="bg-background">
        <section className="px-5 pt-8 pb-12 text-center sm:pt-12 lg:pt-24 lg:pb-16">
          <div className="mx-auto max-w-6xl">
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.75rem]">
              About HerDeen
            </h1>
            <p className="text-muted-foreground mx-auto mt-2 max-w-md text-sm sm:text-base lg:max-w-[32rem] lg:text-lg">
              Simple tools to help Muslimahs plan their day and grow in faith.
            </p>

            <video
              aria-label="HerDeen introduction video"
              controls
              playsInline
              preload="metadata"
              className="mx-auto mt-7 aspect-[2.2/1] w-full bg-[#13181c] sm:mt-8 lg:mt-12 lg:max-w-[69.5rem]"
            >
              <source src="/videos/herdeen-about.mp4" type="video/mp4" />
              Your browser does not support HTML video.
            </video>
          </div>
        </section>

        <div className="mx-auto max-w-[80rem] px-5 pb-16 sm:pb-20">
          <section aria-label="Our story" className="mx-auto max-w-[49rem]">
            <article>
              <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-[2rem] lg:text-[2.75rem]">
                It started with a feeling we knew well
              </h2>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:text-base lg:text-lg">
                Life asks a lot: studies, work, family. Little by little, our ibadah slips and the
                guilt follows. Then our cycle pauses Salah, and the rest of our routine often goes
                with it. Why is it so hard to build a busy life around our deen?
              </p>
            </article>

            <article className="mt-12 sm:mt-14">
              <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-[2rem] lg:text-[2.75rem]">
                So we asked a question
              </h2>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed sm:text-base lg:text-lg">
                We are students, professionals and mothers, but Muslims first. We didn’t have it all
                figured out. We saw a need we had lived ourselves, so we built HerDeen.
              </p>
            </article>
          </section>

          <section
            aria-label="Our mission and vision"
            className="mx-auto mt-14 max-w-[76rem] sm:mt-16"
          >
            <div className="grid gap-3 sm:grid-cols-[0.9fr_1.1fr]">
              <article className="bg-primary flex min-h-[11.7rem] flex-col justify-between rounded-2xl p-6 text-white sm:min-h-[14rem] lg:h-[23.375rem] lg:p-14">
                <h2 className="text-2xl font-semibold lg:text-[2.75rem]">Our mission</h2>
                <p className="max-w-[17rem] text-sm leading-relaxed lg:text-lg">
                  Help Muslim women build their dunya around their deen.
                </p>
              </article>
              <MissionIllustration variant="spark" />
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-[1.1fr_0.9fr]">
              <MissionIllustration variant="target" className="order-2 sm:order-1" />
              <article className="bg-secondary order-1 flex min-h-[11.7rem] flex-col justify-between rounded-2xl p-6 text-white sm:order-2 sm:min-h-[14rem] lg:h-[23.375rem] lg:p-14">
                <h2 className="text-2xl font-semibold lg:text-[2.75rem]">Our vision</h2>
                <p className="max-w-[17rem] text-sm leading-relaxed lg:text-lg">
                  A world where Muslim women chase their goals with deen as the foundation.
                </p>
              </article>
            </div>
          </section>

          <section
            aria-labelledby="guides-heading"
            className="mx-auto mt-14 max-w-[49rem] sm:mt-16"
          >
            <h2
              id="guides-heading"
              className="text-2xl font-semibold tracking-tight sm:text-[2rem] lg:text-[2.75rem]"
            >
              What guides us
            </h2>
            <ul className="text-muted-foreground mt-3 list-disc pl-4 text-sm leading-relaxed sm:text-base lg:text-lg">
              {principles.map((principle) => (
                <li key={principle}>{principle}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section aria-label="HerDeen at a glance" className="bg-white px-5 py-12 sm:py-14 lg:py-24">
        <dl className="mx-auto grid max-w-[49rem] grid-cols-3 gap-3 text-center">
          {[
            { label: "Founded", value: "2025" },
            { label: "Team members", value: 44 },
            { label: "Pitchathon winner", value: 3, suffix: "x" },
          ].map(({ label, value, suffix }) => (
            <div key={label}>
              <dt className="text-subtle text-xs sm:text-sm lg:text-base">{label}</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-tight sm:mt-2 sm:text-5xl lg:text-[4.25rem]">
                {typeof value === "number" ? (
                  <CountUp target={value} suffix={suffix ?? ""} />
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="team" className="bg-background px-5 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[66.5rem]">
          <h2 className="text-center text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            The people behind HerDeen
          </h2>
          <TeamCarousel />
        </div>
      </section>

      <section className="bg-background px-5 py-12 sm:py-16 lg:py-24">
        <div className="relative mx-auto max-w-[83rem]">
          <div className="bg-primary relative flex min-h-64 items-center justify-center overflow-hidden rounded-2xl px-8 py-10 text-center text-white sm:min-h-[20rem] sm:px-12 lg:min-h-[26rem] lg:justify-start lg:px-20 lg:text-left">
            <div
              aria-hidden="true"
              className="absolute right-[6%] -bottom-36 size-[25rem] rounded-full bg-[#7435a5]/50 lg:size-[40rem]"
            />
            <div className="relative z-10 max-w-md sm:mx-auto lg:mx-0">
              <h2 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">
                Ready to structure your deen and dunya?
              </h2>
              <p className="mt-3 text-sm sm:text-base">Your day, worship and cycle in one app.</p>
              <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
                <StoreLink label="App Store" href={site.appUrl} />
                <StoreLink label="Google Play" href={site.appUrl} />
              </div>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="absolute -top-20 right-[16%] bottom-0 hidden w-[25rem] overflow-hidden lg:block"
          >
            <PhoneSlot step={0} className="w-full" />
          </div>
        </div>
      </section>
    </>
  );
}

function StoreLink({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="text-foreground inline-flex h-9 items-center gap-2 rounded-full bg-white px-3 text-xs font-medium transition-transform hover:-translate-y-0.5"
    >
      {label === "App Store" ? (
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 fill-current">
          <path d="M11.9 8.5c0-1.4 1.1-2.1 1.2-2.2a2.7 2.7 0 0 0-2.1-1.1c-.9-.1-1.8.5-2.2.5-.5 0-1.2-.5-2-.5-1 0-1.9.6-2.4 1.5-1 1.8-.2 4.4.8 5.9.5.7 1 1.5 1.8 1.5.7 0 1-.5 2-.5s1.3.5 2.1.5c.8 0 1.3-.7 1.8-1.5.6-.8.8-1.7.8-1.8 0 0-1.8-.7-1.8-2.3ZM10.4 4.2c.4-.5.7-1.2.6-1.9-.6 0-1.3.4-1.7.9-.4.4-.7 1.1-.6 1.8.7.1 1.3-.3 1.7-.8Z" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4">
          <path d="M3 2.4v11.2l6-5.6-6-5.6Z" fill="#34A853" />
          <path d="m3 2.4 7.6 4.4L9 8 3 2.4Z" fill="#4285F4" />
          <path d="m9 8 1.6 1.2L3 13.6 9 8Z" fill="#FBBC04" />
          <path
            d="m10.6 6.8 2.1 1.2c.8.5.8 1.3 0 1.7l-2.1 1.2L9 9.7 10.6 8 9 6.3l1.6.5Z"
            fill="#EA4335"
          />
        </svg>
      )}
      {label}
    </Link>
  );
}

function MissionIllustration({
  variant,
  className = "",
}: {
  variant: "spark" | "target";
  className?: string;
}) {
  const isSpark = variant === "spark";
  const illustrationClassName = isSpark
    ? "aspect-[1.43/1] min-h-[11.7rem] bg-[#f8f0ff] sm:min-h-[14rem] lg:h-[23.375rem]"
    : "aspect-[616/350] bg-transparent sm:aspect-[1.43/1] sm:min-h-[14rem] lg:h-[23.375rem]";
  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden rounded-2xl ${illustrationClassName} ${className}`}
    >
      <Image
        src={isSpark ? "/images/about-mission.svg" : "/images/about-vision.svg"}
        alt=""
        fill
        sizes="(min-width: 1280px) 50vw, (min-width: 640px) 56vw, 100vw"
        className="object-contain"
      />
    </div>
  );
}
