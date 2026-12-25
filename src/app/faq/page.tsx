import { CtaBand } from "@/components/CtaBand";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/JsonLd";
import { faqPageLd } from "@/config/schema";
import { pageMetadata, seo } from "@/config/seo";

export const metadata = pageMetadata(seo.faq);

export default function FaqPage() {
  return (
    <main id="main">
      <JsonLd data={faqPageLd()} />
      <FAQ />
      <CtaBand />
    </main>
  );
}
