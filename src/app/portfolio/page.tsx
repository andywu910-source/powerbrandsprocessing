import { CtaBand } from "@/components/CtaBand";
import { Portfolio } from "@/components/Portfolio";
import { Products } from "@/components/Products";
import { pageMetadata, seo } from "@/config/seo";

export const metadata = pageMetadata(seo.portfolio);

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
