// Campaigns shown on /donate.
// TODO: names and figures come from the design; replace with real ones (or a CMS / payment provider).

export const categories = ["Sadaqah", "Ramadan", "Partner"] as const;
export type Category = (typeof categories)[number];

export type Campaign = {
  title: string;
  organisation: string;
  category: Category;
  image: string;
  imageAlt: string;
  raised: number; // naira
  goal: number; // naira
  donors: number;
};

export const campaigns: Campaign[] = [
  {
    title: "Feed a family in need",
    organisation: "HerDeen",
    category: "Sadaqah",
    image: "/images/donate/groceries.jpg",
    imageAlt: "A paper bag of groceries passed from one pair of hands to another",
    raised: 820_000,
    goal: 1_500_000,
    donors: 312,
  },
  {
    title: "Ramadan iftar packs",
    organisation: "HerDeen",
    category: "Ramadan",
    image: "/images/donate/ramadan.jpg",
    imageAlt: "A glowing lantern beside dates and a glass of water at sunset",
    raised: 3_400_000,
    goal: 5_000_000,
    donors: 1204,
  },
  {
    title: "Clean water wells",
    organisation: "Hope Wells Initiative",
    category: "Partner",
    image: "/images/donate/water.jpg",
    imageAlt: "Clean water pouring from a hand pump into a clay pot",
    raised: 640_000,
    goal: 1_500_000,
    donors: 158,
  },
];

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

/** 820000 → "₦820K" */
export const naira = (amount: number) => `₦${compact.format(amount)}`;
