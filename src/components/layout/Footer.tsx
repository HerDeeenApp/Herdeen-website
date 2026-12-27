import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SubscribeForm } from "./SubscribeForm";
import { InstagramIcon, LinkedInIcon, SubstackIcon, XIcon } from "./SocialIcons";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About Her", href: "/about" },
      { label: "Her Team", href: "/team" },
      { label: "Her Community", href: "/community" },
      { label: "Her Blog", href: "/articles" },
    ],
  },
  {
    title: "Features",
    links: [
      { label: "Planner", href: "/features/ai-planner" },
      { label: "Tracker", href: "/features/tracker" },
      { label: "Menstrual", href: "/features/my-cycle" },
      { label: "Worship tools", href: "/features/worship-tools" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "FAQs", href: "/faqs" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Terms of use", href: "/terms-of-use" },
    ],
  },
];

const socialIcons: Record<string, ReactNode> = {
  Instagram: <InstagramIcon />,
  LinkedIn: <LinkedInIcon />,
  X: <XIcon />,
  Substack: <SubstackIcon />,
};
const socials = ["Instagram", "LinkedIn", "X", "Substack"].map((label) => ({
  label,
  icon: socialIcons[label],
  href: site.socials.find((s) => s.label === label)!.href,
}));
async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

// Thin underline that grows from the left on hover.
const linkHover =
  "bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size,color] duration-300 ease-out hover:bg-[length:100%_1px] hover:text-primary focus-visible:bg-[length:100%_1px] focus-visible:text-primary";

export function Footer() {
  return (
    <footer className="bg-surface">
      <div className="mx-auto px-5 lg:px-[9.37rem]">
        {/* Newsletter */}
        <section
          aria-labelledby="newsletter-heading"
          className="border-border flex flex-col gap-10 border-b pt-14 pb-14 lg:flex-row lg:items-center lg:pt-[4.6rem] lg:pb-[3.94rem]"
        >
          <Reveal className="shrink-0">
            <h2
              id="newsletter-heading"
              className="text-foreground text-[2rem] leading-tight font-semibold tracking-tight lg:leading-10"
            >
              Stay connected
              <br />
              to our circle.
            </h2>
          </Reveal>
          <Reveal delay={120} className="w-full lg:flex-1">
            <SubscribeForm />
          </Reveal>
        </section>

        {/* Brand + links */}
        <div className="border-border flex flex-col gap-10 border-b py-12.5 lg:flex-row lg:justify-between">
          <Reveal>
            <Link href="/" aria-label="HerDeen home" className="inline-block">
              <Image
                src="/images/full-logo.svg"
                alt="HerDeen"
                width={147}
                height={32}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-6 text-sm text-[#0000004D] sm:text-base">
              Your daily companion for deen and dunya.
            </p>
          </Reveal>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:flex lg:gap-25"
          >
            {columns.map((col, i) => (
              <Reveal key={col.title} delay={100 + i * 100}>
                <h2 className="text-base text-[#0000004D]">{col.title}</h2>
                <ul className="text-foreground mt-4 space-y-3 text-base sm:space-y-4">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkHover}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </nav>
        </div>

        {/* Copyright + socials */}
        <div className="pY-10 flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between lg:pt-[3.13rem] lg:pb-16">
          <p className="text-foreground text-base">
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <ul className="flex gap-3">
            {socials.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 70}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  aria-label={`HerDeen on ${s.label}`}
                  className="text-foreground hover:text-primary grid h-10 w-15 place-items-center rounded-full bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_rgb(188_102_255/0.55)] active:translate-y-0"
                >
                  {s.icon}
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
