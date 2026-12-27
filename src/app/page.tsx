import { Hero } from "@/components/home/Hero";
import { BuiltForPlaceholder } from "@/components/home/BuiltForPlaceholder";
import { PhoneJourney } from "@/components/home/phone/PhoneJourney";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ description: site.description, path: "/" });

// Home sections live in src/components/home/
export default function HomePage() {
  return (
    // Sections inside PhoneJourney share the traveling phone (see phone/PhoneJourney.tsx).
    <PhoneJourney>
      <Hero />
      <BuiltForPlaceholder />
    </PhoneJourney>
  );
}
