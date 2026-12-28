import type { MetadataRoute } from "next";
import { campaigns } from "@/lib/campaigns";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const campaignRoutes = campaigns.filter((c) => c.listed).map((c) => `/donate/${c.slug}`);

  return [...site.routes, ...campaignRoutes].map((route) => ({
    url: `${site.url}${route === "/" ? "" : route}`,
    changeFrequency: "weekly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
