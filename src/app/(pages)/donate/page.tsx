import { Campaigns } from "@/components/donate/Campaigns";
import { DonateHero } from "@/components/donate/DonateHero";
import { Faq } from "@/components/donate/Faq";
import { Partners } from "@/components/donate/Partners";
import { SeedVerse } from "@/components/donate/SeedVerse";
import { Steps } from "@/components/donate/Steps";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Donate",
  description:
    "Give Sadaqah with HerDeen: feed families, share iftar, fund clean water and help keep our tools free for Muslim women. No account needed.",
  path: "/donate",
});

// Donate sections live in src/components/donate/
export default function DonatePage() {
  return (
    <div className="bg-white">
      <DonateHero />
      <SeedVerse />
      <Campaigns />
      <Steps />
      <Faq />
      <Partners />
    </div>
  );
}
