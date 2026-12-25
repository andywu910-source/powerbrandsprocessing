import { Suspense } from "react";
import { Pathways } from "@/components/Pathways";
import { QuoteBuilder } from "@/components/QuoteBuilder";
import { QuoteHeader } from "@/components/QuoteHeader";
import { pageMetadata, seo } from "@/config/seo";

export const metadata = pageMetadata(seo.quote);

export default function QuotePage() {
  return (
    <main id="main">
      <section id="quote" className="bg-cream-deep">
        <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
          <QuoteHeader />
          <Suspense
            fallback={<div className="mt-12 h-80 border border-stone bg-paper" />}
          >
            <QuoteBuilder />
          </Suspense>
        </div>
      </section>
      <Pathways />
    </main>
  );
}
