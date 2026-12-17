import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Portfolio } from "@/components/Portfolio";
import { Products } from "@/components/Products";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "New York brands processed by Powerbrands, led by Static, and a gallery of verified New York product photography.",
};

export default function PortfolioPage() {
  return (
    <main id="main">
      <Portfolio />
      <Products />
      <CtaBand
        title="Your brand, next."
        body="A New York run under your label. Start with the formats you want on the shelf."
      />
    </main>
  );
}
