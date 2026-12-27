"use client";

import { useActionState } from "react";
import { subscribe, type SubscribeState } from "@/app/actions/subscribe";

const initial: SubscribeState = { status: "idle", message: "" };

export function SubscribeForm() {
  const [state, formAction, pending] = useActionState(subscribe, initial);
  const done = state.status === "success";

  return (
    <div className="relative w-full">
      <form
        action={formAction}
        className="flex items-center gap-2.5 rounded-full bg-white p-2 transition-shadow duration-300 focus-within:shadow-[0_0_0_4px_rgb(188_102_255/0.15)]"
      >
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        {/* Honeypot for bots, hidden from people and screen readers. */}
        <input
          type="text"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Enter your email address"
          disabled={pending || done}
          aria-invalid={state.status === "error"}
          aria-describedby="newsletter-status"
          className="bg-background h-[3.06rem] min-w-0 flex-1 rounded-full px-6 text-[1rem] text-[#0000004D] outline-none disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={pending || done}
          className="bg-primary text-primary-foreground relative h-12.5 shrink-0 overflow-hidden rounded-full px-8 text-sm font-semibold transition-all duration-300 hover:shadow-[0_8px_20px_-6px_rgb(188_102_255/0.7)] hover:brightness-105 active:scale-[0.97] disabled:cursor-default"
        >
          <span
            className={`flex items-center justify-center gap-2 transition-all duration-300 ${
              pending ? "-translate-y-1 opacity-0" : ""
            }`}
          >
            {done ? (
              <>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m3.5 8.5 3 3 6-7" />
                </svg>
                Subscribed
              </>
            ) : (
              "Subscribe"
            )}
          </span>
          {pending && (
            <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
              <span className="size-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            </span>
          )}
        </button>
      </form>
      <p
        id="newsletter-status"
        aria-live="polite"
        className={`absolute top-full left-0 mt-3 px-6 text-sm transition-opacity duration-300 ${
          state.message ? "opacity-100" : "opacity-0"
        } ${state.status === "error" ? "text-red-600" : "text-muted-foreground"}`}
      >
        {state.message}
      </p>
    </div>
  );
}
