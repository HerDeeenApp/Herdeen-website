
// Where the events come from: conversations-source.ts.

export type ConversationEvent = {
  id: string;
  title: string;
  description: string;
  startsAt: string;
  endsAt?: string;
  timeZone: string;
  timeZoneLabel: string;
  location: string;
  rsvpUrl: string;
  image: { src: string; alt: string };
};

const DEFAULT_LENGTH_MS = 2 * 60 * 60 * 1000;

export const endsAt = (e: ConversationEvent) =>
  e.endsAt ? Date.parse(e.endsAt) : Date.parse(e.startsAt) + DEFAULT_LENGTH_MS;

export function pickUpcoming(events: ConversationEvent[], now: number) {
  return (
    events
      .filter((e) => endsAt(e) > now)
      .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))[0] ?? null
  );
}

export function formatEventDate(e: ConversationEvent) {
  const d = new Date(e.startsAt);
  const date = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: e.timeZone,
  }).format(d);
  const time = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: e.timeZone,
  }).format(d);
  return { date, time: `${time} (${e.timeZoneLabel})` };
}
