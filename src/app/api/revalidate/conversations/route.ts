// The admin panel calls this after saving an event, so the home page shows the
// change right away instead of within the hour:
//   POST /api/revalidate/conversations
//   Authorization: Bearer <REVALIDATE_SECRET>

import { revalidateTag } from "next/cache";
import { CONVERSATIONS_TAG } from "@/lib/conversations-source";

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret) {
    return Response.json({ error: "REVALIDATE_SECRET is not set" }, { status: 503 });
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  // expire 0: the next visitor gets the fresh events
  revalidateTag(CONVERSATIONS_TAG, { expire: 0 });
  return Response.json({ revalidated: true });
}
