
// Could later come from the admin panel: keep the same shape.

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  /** 1–5. */
  rating: number;
  avatar?: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Aishah Abdullahi",
    role: "Student",
    quote: "No more second-guessing my purity. The ghusl steps make everything clear.",
    rating: 5,
  },
  {
    name: "Khadijah H.",
    role: "Project Manager",
    quote: "It plans my work around Dhuhr and Asr. My days feel calm, not rushed.",
    rating: 5,
  },
  {
    name: "Ameerah A.",
    role: "Working Mom",
    quote: "Quran, adhkar and work tasks side by side. It’s the first app I open each morning.",
    rating: 4,
  },
  {
    name: "Aisha M.",
    role: "University Student",
    quote:
      "Before HerDeen, I struggled to balance my academic responsibilities with my daily acts of worship. Having a planner that considers both has made me more intentional about how I spend my day.",
    rating: 5,
  },
  {
    name: "Khadijah R.",
    role: "Medical Student",
    quote:
      "HerDeen has helped me become more conscious of my relationship with Allah, even on my busiest days. Sometimes, all I need is that little reminder.",
    rating: 4,
  },
  {
    name: "Asiyah L.",
    role: "University Student",
    quote:
      "I appreciate that HerDeen acknowledges the different seasons of a Muslim woman’s life. It feels refreshing to use something that understands that our routines aren’t always the same.",
    rating: 5,
  },
  {
    name: "Nusaybah E.",
    role: "Undergraduate Student",
    quote:
      "The menses-aware planning feature is something I find particularly thoughtful. It helps me adjust my routine without feeling like I’ve completely fallen behind.",
    rating: 5,
  },
  {
    name: "Bilqees A.",
    role: "Software Developer",
    quote:
      "I used to have different apps for my prayer times, reminders, planning and other Islamic resources. Having these things brought together in one space is such a thoughtful idea.",
    rating: 5,
  },
  {
    name: "Ruqayyah S.",
    role: "Postgraduate Student",
    quote:
      "It’s comforting to have a platform built around the realities and needs of Muslim women. I look forward to growing with the community.",
    rating: 5,
  },
];
