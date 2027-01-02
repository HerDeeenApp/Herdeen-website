import { Hero } from "@/components/home/Hero";
import { BuiltFor } from "@/components/home/BuiltFor";
import { Features } from "@/components/home/Features";
import { Conversations } from "@/components/home/conversations/Conversations";
import { Sisterhood } from "@/components/home/sisterhood/Sisterhood";
import { Testimonials } from "@/components/home/testimonials/Testimonials";
import { PhoneJourney } from "@/components/home/phone/PhoneJourney";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ description: site.description, path: "/" });

export default function HomePage() {
  return (
    <>
      <PhoneJourney>
        <Hero />
        <BuiltFor />
        <Features />
      </PhoneJourney>
      <Conversations />
      <Sisterhood />
      <Testimonials />
    </>
  );
}
