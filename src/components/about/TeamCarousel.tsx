"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { InstagramIcon, LinkedInIcon, XIcon } from "@/components/layout/SocialIcons";

const members = Array.from({ length: 8 }, (_, index) => ({
  id: index + 1,
  name: "Abdullahi Abdulbassit",
  role: "Founder & Product Lead",
}));

export function TeamCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);

  function scroll(direction: -1 | 1) {
    const track = trackRef.current;
    const card = track?.querySelector("li");
    if (!track || !card) return;

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 12;
    track.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  }

  return (
    <>
      <div className="relative mt-8 sm:mt-10">
        <button
          type="button"
          aria-label="Previous team members"
          onClick={() => scroll(-1)}
          className="border-border bg-background text-muted-foreground hover:text-foreground absolute top-1/2 -left-2 z-10 hidden size-8 -translate-x-full -translate-y-1/2 place-items-center rounded-full border transition-colors xl:grid"
        >
          <Arrow direction="left" />
        </button>
        <ul
          ref={trackRef}
          id="team-members"
          className="flex snap-x snap-mandatory [scrollbar-width:none] gap-3 overflow-x-auto scroll-smooth pb-2 [&::-webkit-scrollbar]:hidden"
        >
          {members.map((member) => (
            <li
              key={member.id}
              className="w-[calc((100%-0.75rem)/2)] min-w-[9rem] shrink-0 snap-start overflow-hidden rounded-xl bg-white sm:w-[calc((100%-2.25rem)/4)]"
            >
              <div aria-hidden="true" className="aspect-[1/0.68] bg-[#d9d9d9]" />
              <div className="px-2 py-3 text-center">
                <h3 className="truncate text-xs font-medium">{member.name}</h3>
                <p className="text-muted-foreground mt-1 text-[0.625rem]">{member.role}</p>
                <ul aria-hidden="true" className="mt-2 flex justify-center gap-2">
                  <li>
                    <SocialLink>
                      <InstagramIcon />
                    </SocialLink>
                  </li>
                  <li>
                    <SocialLink>
                      <LinkedInIcon />
                    </SocialLink>
                  </li>
                  <li>
                    <SocialLink>
                      <XIcon />
                    </SocialLink>
                  </li>
                </ul>
              </div>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label="Next team members"
          onClick={() => scroll(1)}
          className="border-border bg-background text-muted-foreground hover:text-foreground absolute top-1/2 -right-2 z-10 hidden size-8 translate-x-full -translate-y-1/2 place-items-center rounded-full border transition-colors xl:grid"
        >
          <Arrow direction="right" />
        </button>
      </div>
      <a
        href="#team-members"
        className="bg-foreground hover:bg-foreground/85 mx-auto mt-6 flex h-9 w-fit items-center rounded-full px-6 text-xs font-medium text-white transition-colors"
      >
        See all
      </a>
    </>
  );
}

function SocialLink({ children }: { children: ReactNode }) {
  return (
    <span className="border-border grid size-5 place-items-center rounded-full border text-[#555] [&_svg]:size-2.5">
      {children}
    </span>
  );
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
    >
      {direction === "left" ? (
        <path d="M19 12H5m0 0 6 6m-6-6 6-6" />
      ) : (
        <path d="M5 12h14m0 0-6-6m6 6-6 6" />
      )}
    </svg>
  );
}
