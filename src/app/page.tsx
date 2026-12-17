import { Suspense } from "react";
import { Capabilities } from "@/components/Capabilities";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Pathways } from "@/components/Pathways";
import { Portfolio } from "@/components/Portfolio";
import { Process } from "@/components/Process";
import { Products } from "@/components/Products";
import { Quality } from "@/components/Quality";
import { QuoteBuilder } from "@/components/QuoteBuilder";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-forest focus:px-3 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Capabilities />
        <Process />
        <Portfolio />
        <Products />
        <Quality />
        <Pathways />
        <Suspense
          fallback={
            <div className="bg-cream-deep">
              <div className="mx-auto max-w-[1120px] px-5 py-24">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
                  07 — Run brief
                </p>
                <div className="mt-8 h-80 border border-stone bg-paper" />
              </div>
            </div>
          }
        >
          <QuoteBuilder />
        </Suspense>
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
