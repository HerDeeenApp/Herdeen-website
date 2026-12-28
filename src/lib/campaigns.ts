// Campaigns shown on /donate, each with its own page at /donate/<slug>.
// TODO: figures, donors and updates are samples from the design; replace them with real data.

import type { Schedule } from "./donation";

export const categories = ["Sadaqah", "Ramadan", "Partner"] as const;
export type Category = (typeof categories)[number];

export type Campaign = {
  slug: string;
  title: string;
  organiser: { name: string; verified?: boolean; website?: string };
  category: Category;
  image: string;
  imageAlt: string;
  /** Show on /donate and in the sitemap. The page itself always works. */
  listed: boolean;
  /** Amounts in naira. Leave out for an open-ended fund. */
  progress?: { raised: number; goal: number; donors: number };
  endsOn?: string; // YYYY-MM-DD
  about: string;
  quote?: string;
  updates?: { title: string; date: string; image: string }[];
  /** No name means the donor gave anonymously. */
  recentDonors?: { name?: string; amount: number; schedule: Schedule; when: string }[];
};

const herdeen = { name: "HerDeen", verified: true };

export const featuredCampaign: Campaign = {
  slug: "herdeen-fund",
  title: "HerDeen Infrastructure & Volunteer Fund",
  organiser: herdeen,
  category: "Sadaqah",
  image: "/images/donate/mosque.jpg",
  imageAlt: "Sunlight falling across the carpet of a quiet prayer hall",
  listed: true,
  about:
    "Your gift fuels the volunteers who keep HerDeen’s cycle tracker, prayer tools and fiqh guides free.",
};

export const campaigns: Campaign[] = [
  featuredCampaign,
  {
    slug: "feed-a-family",
    title: "Feed a family in need",
    organiser: herdeen,
    category: "Sadaqah",
    image: "/images/donate/groceries.jpg",
    imageAlt: "A paper bag of groceries passed from one pair of hands to another",
    listed: true,
    progress: { raised: 820_000, goal: 1_500_000, donors: 312 },
    // DRAFT: no design copy yet.
    about: "Your gift puts food packs in the hands of families who need them.",
  },
  {
    slug: "ramadan-iftar-packs",
    title: "Ramadan iftar packs",
    organiser: herdeen,
    category: "Ramadan",
    image: "/images/donate/ramadan.jpg",
    imageAlt: "A glowing lantern beside dates and a glass of water at sunset",
    listed: true,
    progress: { raised: 3_400_000, goal: 5_000_000, donors: 1204 },
    // DRAFT: no design copy yet.
    about: "Your gift helps fasting sisters and families break their fast this Ramadan.",
  },
  {
    slug: "clean-water-wells",
    title: "Clean water wells",
    organiser: { name: "Hope Wells Initiative" },
    category: "Partner",
    image: "/images/donate/water.jpg",
    imageAlt: "Clean water pouring from a hand pump into a clay pot",
    listed: true,
    progress: { raised: 640_000, goal: 1_500_000, donors: 158 },
    // DRAFT: no design copy yet.
    about: "Your gift helps bring clean water to communities without a safe source nearby.",
  },
  {
    // The campaign used in the details and checkout designs. It isn't on the /donate design,
    // so it's unlisted: set listed to true to show it there.
    slug: "friday-jumuah-giving",
    title: "Friday Jumu’ah Giving",
    organiser: { name: "HerDeen Foundation", verified: true, website: "/about" },
    category: "Sadaqah",
    image: "/images/donate/mosque.jpg",
    imageAlt: "Sunlight falling across the carpet of a quiet prayer hall",
    listed: false,
    progress: { raised: 1_280_000, goal: 2_000_000, donors: 846 },
    endsOn: "2027-01-15",
    about:
      "Every Friday, your gift provides hot meals, food packs and Quran classes for families and sisters in need. Small, steady giving builds strong communities.",
    quote: "“The most beloved deeds to Allah are the most consistent, even if small.” · Bukhari",
    updates: [
      {
        title: "120 family packs delivered",
        date: "28 Nov",
        image: "/images/donate/groceries.jpg",
      },
      {
        title: "Jumu’ah meals served in 3 mosques",
        date: "21 Nov",
        image: "/images/donate/mosque.jpg",
      },
    ],
    recentDonors: [
      { amount: 5000, schedule: { every: "week", day: 5 }, when: "2h" },
      { name: "Aisha B.", amount: 10_000, schedule: { every: "once" }, when: "5h" },
      { name: "Maryam O.", amount: 2000, schedule: { every: "month", day: 1 }, when: "1d" },
    ],
  },
];

export const getCampaign = (slug: string) => campaigns.find((c) => c.slug === slug);
