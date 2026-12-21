import type { Metadata } from "next";

export const metadata: Metadata = { title: "About | HerDeen" };

export default function AboutPage() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-primary text-5xl font-bold">About</h1>
      <p className="text-muted-foreground">About page coming soon.</p>
    </section>
  );
}
