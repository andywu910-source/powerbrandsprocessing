import { CtaBand } from "@/components/CtaBand";
import { Hero } from "@/components/Hero";
import { Portfolio } from "@/components/Portfolio";
import { CapabilityPreview } from "@/components/home/CapabilityPreview";
import { QualityStrip } from "@/components/home/QualityStrip";
import { pageMetadata, seo } from "@/config/seo";

export const metadata = pageMetadata(seo.home);

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Portfolio headingLevel="h2" />
      <CapabilityPreview />
      <QualityStrip />
      <CtaBand />
    </main>
  );
}
