

import { cacheLife, cacheTag } from "next/cache";
import { endsAt, type ConversationEvent } from "./conversations";

export const CONVERSATIONS_TAG = "conversations";

const sampleEvents: ConversationEvent[] = [
  // {
  //   id: "what-does-healing-really-mean",
  //   title: "What does healing really mean?",
  //   description:
  //     "From Prophetic medicine to modern healthcare, let's explore what it means to care for our health through the lens of our deen.",
  //   startsAt: "2027-01-16T16:00:00+01:00",
  //   timeZone: "Africa/Lagos",
  //   timeZoneLabel: "WAT",
  //   location: "Google Meet",
  //   rsvpUrl: "#",
  //   image: {
  //     src: "/images/conversations/mc2.0.svg",
  //     alt: "Muslimah's Conversations poster: What does healing really mean?",
  //   },
  // },
];

async function fetchEvents(): Promise<ConversationEvent[]> {
  // const res = await fetch(`${process.env.ADMIN_API_URL}/conversations`);
  // if (!res.ok) throw new Error("Could not load conversations");
  // return (await res.json()).map(toConversationEvent);
  return sampleEvents;
}


export async function getUpcomingEvents(): Promise<{
  events: ConversationEvent[];
  checkedAt: number;
}> {
  "use cache";
  cacheLife("hours");
  cacheTag(CONVERSATIONS_TAG);

  const checkedAt = Date.now();
  const events = (await fetchEvents()).filter((e) => endsAt(e) > checkedAt);
  return { events, checkedAt };
}
