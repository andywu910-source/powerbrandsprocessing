import { CtaBand } from "@/components/CtaBand";
import { Hero } from "@/components/Hero";
import { BrandPreview } from "@/components/home/BrandPreview";
import { CapabilityPreview } from "@/components/home/CapabilityPreview";
import { QualityStrip } from "@/components/home/QualityStrip";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <BrandPreview />
      <CapabilityPreview />
      <QualityStrip />
      <CtaBand />
    </main>
  );
}
