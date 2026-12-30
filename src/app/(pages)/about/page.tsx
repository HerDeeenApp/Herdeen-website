import { pageMetadata } from "@/lib/metadata";
import { AboutPageContent } from "@/components/about/AboutPageContent";

export const metadata = pageMetadata({
  title: "About",
  description: "Meet the team, mission and values behind HerDeen.",
  path: "/about",
});

export default function AboutPage() {
  return <AboutPageContent />;
}
