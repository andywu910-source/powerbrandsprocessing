"use client";

import { useState } from "react";
import { InlineText } from "@/components/InlineText";
import { faqs } from "@/config/content";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-5 py-20 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:py-24">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
            FAQ
          </p>
          <h1 className="mt-4 font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
            Before you send the spec.
          </h1>
        </div>
        <div className="border-t border-stone">
          {faqs.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.q} className="border-b border-stone">
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-6 py-5 text-left"
                    aria-expanded={expanded}
                    onClick={() => setOpen(expanded ? null : index)}
                  >
                    <span className="font-serif text-xl text-forest sm:text-2xl">{item.q}</span>
                    <span className="font-mono text-sm text-gold-ink" aria-hidden>
                      {expanded ? "–" : "+"}
                    </span>
                  </button>
                </h3>
                {expanded ? (
                  <p className="max-w-2xl pb-5 text-sm leading-7 text-muted">
                    <InlineText
                      parts={item.a}
                      linkClassName="text-forest underline decoration-gold underline-offset-4"
                    />
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
