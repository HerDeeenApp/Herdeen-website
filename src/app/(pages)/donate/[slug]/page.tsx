import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CampaignDetails } from "@/components/donate/CampaignDetails";
import { campaigns, getCampaign } from "@/lib/campaigns";
import { pageMetadata } from "@/lib/metadata";

// Every campaign page is prerendered, so there is nothing slow to show a placeholder for.
export const instant = false;

export const generateStaticParams = () => campaigns.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/donate/[slug]">): Promise<Metadata> {
  const campaign = getCampaign((await params).slug);
  if (!campaign) return {};
  return pageMetadata({
    title: campaign.title,
    description: campaign.about,
    path: `/donate/${campaign.slug}`,
  });
}

export default async function CampaignPage({ params }: PageProps<"/donate/[slug]">) {
  const campaign = getCampaign((await params).slug);
  if (!campaign) notFound();
  return <CampaignDetails campaign={campaign} />;
}
