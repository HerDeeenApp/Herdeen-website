"use client";

import Image from "next/image";
import { useState } from "react";
import type { Campaign } from "@/lib/campaigns";

const FIRST = 2; // shown before "See more"

export function CampaignUpdates({ updates }: { updates: NonNullable<Campaign["updates"]> }) {
  const [all, setAll] = useState(false);

  return (
    <>
      <ul>
        {(all ? updates : updates.slice(0, FIRST)).map((u) => (
          <li
            key={u.title}
            className="border-border flex items-center gap-6 border-t p-6 text-base font-medium"
          >
            <Image
              src={u.image}
              alt=""
              width={72}
              height={72}
              className="size-18 shrink-0 rounded-[0.875rem] object-cover"
            />
            <p className="text-foreground flex-1">{u.title}</p>
            <p className="text-muted-foreground shrink-0">{u.date}</p>
          </li>
        ))}
      </ul>
      {!all && updates.length > FIRST && (
        <div className="border-border border-t p-6">
          <button
            type="button"
            onClick={() => setAll(true)}
            className="border-border text-foreground hover:bg-background h-12.5 rounded-full border px-6 text-base font-medium transition-colors duration-300"
          >
            See more
          </button>
        </div>
      )}
    </>
  );
}
