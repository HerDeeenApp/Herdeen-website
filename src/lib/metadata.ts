import type { Metadata } from "next";
import { site } from "@/lib/site";

// The site-wide share image from src/app/opengraph-image.tsx. A page with its own
// opengraph-image.tsx file automatically uses that one instead.
const defaultImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name}: ${site.tagline}`,
};

/**
 * Per-page SEO. Use in every page.tsx:
 *   export const metadata = pageMetadata({ title: "About", description: "...", path: "/about" });
 * Write a unique description (around 120–160 characters) for each page.
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string; // omit on the home page
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name}: ${site.tagline}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [defaultImage],
    },
    twitter: {
      card: "summary_large_image",
      site: site.twitterHandle,
      title: fullTitle,
      description,
      images: [defaultImage],
    },
  };
}
