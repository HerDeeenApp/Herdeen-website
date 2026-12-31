import { SpotifyIcon } from "@/components/icons/ConversationIcons";
import { Reveal } from "@/components/ui/Reveal";
import { getUpcomingEvents } from "@/lib/conversations-source";
import { site } from "@/lib/site";
import { Badge, Picture, Row, Title, buttonClass } from "./parts";
import { UpcomingConversation } from "./UpcomingConversation";

export async function Conversations() {
  const { events, checkedAt } = await getUpcomingEvents();

  return (
    <section
      id="conversations"
      aria-labelledby="conversations-heading"
      className="overflow-x-clip px-5 py-16 sm:px-8 lg:py-[6.8rem]"
    >
      <Reveal className="mx-auto max-w-160 text-center text-ink">
        <h2
          id="conversations-heading"
          className="text-[2rem] leading-[1.15] font-semibold lg:text-[3rem]"
        >
          Muslimah Conversations
        </h2>
        <p className="mx-auto mt-4 max-w-[37.89rem] text-base leading-[1.45]">
          Honest conversations about faith, womanhood, and the experiences that shape our lives.
        </p>
      </Reveal>

      <div className="mx-auto mt-10 flex max-w-[65.25rem] flex-col gap-14 lg:mt-[5rem] lg:gap-[5rem]">
        <Row
          imageSide="left"
          image={
            <Picture
              src="/images/conversations/past-conversations.svg"
              alt="A studio microphone with the Muslimah's Conversations logo"
            />
          }
        >
          <Badge tone="green">Past Conversations</Badge>
          <Title>Missed a conversation?</Title>
          <p className="text-muted-foreground mt-3 text-base leading-[1.45]">
            The conversation doesn&apos;t end when the session does. Catch up on previous episodes
            and listen whenever you&apos;re ready.
          </p>
          <a
            href={site.podcastUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass} mt-8 lg:mt-[2.5rem]`}
          >
            <SpotifyIcon />
            Listen on Spotify
          </a>
        </Row>

        <UpcomingConversation events={events} checkedAt={checkedAt} />
      </div>
    </section>
  );
}
