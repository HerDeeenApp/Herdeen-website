import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Checkout } from "@/components/donate/checkout/Checkout";
import { campaigns, getCampaign } from "@/lib/campaigns";

export const metadata: Metadata = { title: "Choose your gift", robots: { index: false } };

// Every campaign page is prerendered, so there is nothing slow to show a placeholder for.
export const instant = false;

export const generateStaticParams = () => campaigns.map(({ slug }) => ({ slug }));

export default async function GivePage({ params }: PageProps<"/donate/[slug]/give">) {
  const campaign = getCampaign((await params).slug);
  if (!campaign) notFound();
  return <Checkout campaign={campaign} />;
}
