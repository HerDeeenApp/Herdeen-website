import { Hero } from "@/components/home/Hero";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({ description: site.description, path: "/" });

// Home sections live in src/components/home/
export default function HomePage() {
  return <Hero />;
}
