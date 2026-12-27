import type { ReactNode } from "react";

export const PHONE_WIDTH = 395;
export const PHONE_HEIGHT = 832;

export function PhoneMockup({ children }: { children: ReactNode }) {
  return <div className="relative aspect-[395/832] w-full">{children}</div>;
}
