import { pageMetadata } from "@/lib/metadata";

// DRAFT description: replace with final copy.
export const metadata = pageMetadata({
  title: "About",
  description:
    "Learn about HerDeen: the team, the mission and why we're building a faith companion app for Muslim women.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-primary text-5xl font-bold">About HerDeen</h1>
      <p className="text-muted-foreground">About page coming soon.</p>
    </section>
  );
}
