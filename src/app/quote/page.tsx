import type { Metadata } from "next";
import { Suspense } from "react";
import { Pathways } from "@/components/Pathways";
import { QuoteBuilder } from "@/components/QuoteBuilder";

export const metadata: Metadata = {
  title: "Request a Quote",
  description:
    "Request a white-label or co-packing quote from Powerbrands. Submit a quote request directly on the site, or write andy@powerbrandsny.com, from Flushing, Queens, NY.",
};

export default function QuotePage() {
  return (
    <main id="main">
      <Suspense
        fallback={
          <div className="bg-cream-deep">
            <div className="mx-auto max-w-[1120px] px-5 py-24">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
                Request a quote
              </p>
              <div className="mt-8 h-80 border border-stone bg-paper" />
            </div>
          </div>
        }
      >
        <QuoteBuilder />
      </Suspense>
      <Pathways />
    </main>
  );
}
