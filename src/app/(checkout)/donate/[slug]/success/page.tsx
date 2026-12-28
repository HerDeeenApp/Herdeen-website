import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CheckoutHeader } from "@/components/donate/checkout/CheckoutHeader";
import { Success } from "@/components/donate/checkout/Success";
import { campaigns, getCampaign, type Campaign } from "@/lib/campaigns";
import { getReceipt } from "@/lib/payments";

export const metadata: Metadata = { title: "Thank you", robots: { index: false } };

// Every campaign page is prerendered, so there is nothing slow to show a placeholder for.
export const instant = false;

export const generateStaticParams = () => campaigns.map(({ slug }) => ({ slug }));

type SearchParams = PageProps<"/donate/[slug]/success">["searchParams"];

async function Result({
  campaign,
  searchParams,
}: {
  campaign: Campaign;
  searchParams: SearchParams;
}) {
  const { reference } = await searchParams;
  const receipt = typeof reference === "string" ? await getReceipt(reference) : null;

  // Only say thank you for a payment we could confirm.
  if (!receipt || receipt.campaign !== campaign.slug) {
    return (
      <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
        <h1 className="text-foreground text-2xl font-semibold tracking-tight lg:text-[2.5rem]">
          We couldn’t confirm this payment
        </h1>
        <p className="text-muted-foreground max-w-md text-base">
          If you were charged, check your email for a receipt before trying again.
        </p>
        <Link href={`/donate/${campaign.slug}`} className="text-primary text-base font-semibold">
          Back to {campaign.title}
        </Link>
      </section>
    );
  }
  return <Success campaign={campaign} receipt={receipt} />;
}

export default async function SuccessPage({
  params,
  searchParams,
}: PageProps<"/donate/[slug]/success">) {
  const campaign = getCampaign((await params).slug);
  if (!campaign) notFound();

  return (
    <>
      <CheckoutHeader step={4} />
      <main className="flex-1 bg-white px-5 pt-6 pb-14 lg:pt-12 lg:pb-25">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Result campaign={campaign} searchParams={searchParams} />
        </Suspense>
      </main>
    </>
  );
}
