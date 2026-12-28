// One place for site-wide details used by metadata, sitemap, JSON-LD, navbar and footer.

function getSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const site = {
  name: "HerDeen",
  url: getSiteUrl().replace(/\/$/, ""),
  tagline: "Your faith companion, made for Muslim women",
  description:
    "HerDeen helps Muslim women plan their days, track their worship and cycle, and grow in their deen, all in one app.",
  keywords: [
    "HerDeen",
    "Muslim women app",
    "Islamic app for women",
    "Muslimah app",
    "salah tracker",
    "worship tracker",
    "Islamic planner",
    "period tracker for Muslim women",
    "hayd tracker",
    "Quran tracker",
  ],
  themeColor: "#BC66FF",
  twitterHandle: "@OfficialHerDeen",
  // TODO: App Store / Play Store link (or a download section) once available.
  appUrl: "/#get-the-app",
  // TODO: checkout link once a payment provider is chosen. Until then, Donate buttons go to the campaigns.
  donateUrl: "/donate#campaigns",
  socials: [
    { label: "X", href: "https://x.com/OfficialHerDeen" },
    { label: "Instagram", href: "https://www.instagram.com/herdeen_app" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/herdeen/" },
    { label: "Substack", href: "https://substack.com/@herdeen" },
  ],
  routes: ["/", "/about", "/donate"],
} as const;
