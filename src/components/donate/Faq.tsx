"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

const questions = [
  {
    question: "Do I need an account to donate?",
    answer: "No. Just your name and email. Your receipt comes by email.",
  },
  {
    question: "Can I give every Friday or monthly?",
    answer: "Yes. Choose it at checkout. Pause or cancel anytime from your email.",
  },
  {
    question: "Are donations Zakat-eligible?",
    answer: "Only campaigns tagged Zakat. Others count as voluntary Sadaqah.",
  },
];

function Question({ id, question, answer }: { id: string; question: string; answer: string }) {
  const [open, setOpen] = useState(true); // the design shows every answer open

  return (
    <div className="rounded-[0.625rem] bg-white/[0.04] px-4 lg:px-6">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between gap-6 pt-6 pb-4.5 text-left text-base text-white"
        >
          <span className="max-w-60 lg:max-w-none">{question}</span>
          {/* Minus when open, plus when closed. */}
          <span aria-hidden="true" className="relative grid size-5 shrink-0 place-items-center">
            <span className="absolute h-[1.5px] w-full rounded-full bg-white" />
            <span
              className={`absolute h-[1.5px] w-full rounded-full bg-white transition-transform duration-300 ease-out ${
                open ? "" : "rotate-90"
              }`}
            />
          </span>
        </button>
      </h3>
      <div
        id={id}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="border-t border-white/10 pt-4.5 pb-6 text-base text-white/70">{answer}</p>
        </div>
      </div>
    </div>
  );
}

export function Faq() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-foreground px-5 py-14 lg:pt-25 lg:pb-[10.4rem]"
    >
      <Reveal>
        <h2
          id="faq-heading"
          className="text-center text-[2rem] leading-[1.2] font-semibold tracking-tight text-white lg:text-5xl lg:leading-[1.2]"
        >
          Got questions?
        </h2>
      </Reveal>
      <div className="mx-auto mt-6 flex max-w-[46.25rem] flex-col gap-3 lg:mt-15">
        {questions.map((q, i) => (
          <Reveal key={q.question} delay={i * 100}>
            <Question id={`faq-${i}`} {...q} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
