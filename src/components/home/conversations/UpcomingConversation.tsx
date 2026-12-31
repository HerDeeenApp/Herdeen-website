"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarIcon, LocationIcon } from "@/components/icons/ConversationIcons";
import { endsAt, formatEventDate, pickUpcoming, type ConversationEvent } from "@/lib/conversations";
import { site } from "@/lib/site";
import { Badge, Picture, Row, Title, buttonClass } from "./parts";

const MAX_DELAY = 2_147_483_647;

function useNow(checkedAt: number, events: ConversationEvent[]) {
  const [now, setNow] = useState(checkedAt);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const update = () => {
      const t = Date.now();
      setNow(t);
      const next = Math.min(...events.map(endsAt).filter((end) => end > t));
      if (Number.isFinite(next)) timer = setTimeout(update, Math.min(next - t + 1000, MAX_DELAY));
    };
    const onVisible = () => document.visibilityState === "visible" && update();
    const first = setTimeout(update, 0);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearTimeout(first);
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [events]);

  return now;
}

export function UpcomingConversation({
  events,
  checkedAt,
}: {
  events: ConversationEvent[];
  checkedAt: number;
}) {
  const now = useNow(checkedAt, events);
  const event = pickUpcoming(events, now);
  return event ? <EventRow key={event.id} event={event} /> : <SeeYouSoon />;
}

function EventRow({ event }: { event: ConversationEvent }) {
  const { date, time } = formatEventDate(event);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.description,
    startDate: event.startsAt,
    endDate: new Date(endsAt(event)).toISOString(),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
    location: { "@type": "VirtualLocation", name: event.location, url: event.rsvpUrl },
    image: new URL(event.image.src, site.url).toString(),
    organizer: { "@type": "Organization", name: site.name, url: site.url },
    isAccessibleForFree: true,
  };

  return (
    <Row imageSide="right" image={<Picture src={event.image.src} alt={event.image.alt} />}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Badge tone="red">What&apos;s Coming Up?</Badge>
      <Title>{event.title}</Title>
      <p className="text-muted-foreground mt-3 line-clamp-2 text-base leading-[1.45]">
        {event.description}
      </p>

      <dl className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
        <div className="flex items-center gap-3">
          <dt className="border-border text-foreground grid size-10 shrink-0 place-items-center rounded-lg border bg-white">
            <CalendarIcon />
            <span className="sr-only">Date</span>
          </dt>
          <dd className="text-muted-foreground text-base leading-5">
            <time dateTime={event.startsAt}>
              {date}
              <br />
              {time}
            </time>
          </dd>
        </div>
        <div className="flex items-center gap-3">
          <dt className="border-border text-foreground grid size-10 shrink-0 place-items-center rounded-lg border bg-white">
            <LocationIcon />
            <span className="sr-only">Where</span>
          </dt>
          <dd className="text-muted-foreground text-base leading-6">{event.location}</dd>
        </div>
      </dl>

      <Link
        href={event.rsvpUrl}
        className={`${buttonClass} mt-7 lg:mt-10`}
        aria-label={`RSVP for ${event.title}`}
      >
        RSVP Now
      </Link>
    </Row>
  );
}

/** Shown when nothing is scheduled. */
function SeeYouSoon() {
  return (
    <Row
      imageSide="right"
      image={
        <Picture
          src="/images/conversations/seeyou.svg"
          alt="See you soon! Podcast microphones on a table in front of a sofa"
        />
      }
    >
      <Badge tone="red">What&apos;s Coming Up?</Badge>
      <Title>No upcoming conversations just yet.</Title>
      <p className="text-muted-foreground mt-3 text-base leading-[1.45]">
        In the meantime, catch up on our previous sessions.
      </p>
      <a
        href={site.podcastUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${buttonClass} mt-8 lg:mt-11`}
      >
        Catch Up
      </a>
    </Row>
  );
}
