import type { ReactNode } from "react";

/**
 * Size of the phone body (bezel edge to bezel edge) in the Figma exports.
 * The traveling phone is laid out at this width and scaled to fit each slot.
 */
export const PHONE_WIDTH = 395;
export const PHONE_HEIGHT = 832;

/**
 * A box the exact shape of the phone body. The screen images (which include the frame
 * and shadow) are positioned inside it by <PhoneScreen>, with the shadow spilling outside.
 */
export function PhoneMockup({ children }: { children: ReactNode }) {
  return <div className="relative aspect-[395/832] w-full">{children}</div>;
}
