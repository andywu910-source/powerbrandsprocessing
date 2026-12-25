import { Capabilities } from "@/components/Capabilities";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { capabilitiesServiceLd } from "@/config/schema";
import { pageMetadata, seo } from "@/config/seo";

export const metadata = pageMetadata(seo.capabilities);

export default function CapabilitiesPage() {
  return (
    <main id="main">
      <JsonLd data={capabilitiesServiceLd} />
      <Capabilities />
      <CtaBand
        title="Send the spec."
        body="Pre-rolls, vapes, or flower. We will price the format, the minimum, and the timeline."
      />
    </main>
  );
}
