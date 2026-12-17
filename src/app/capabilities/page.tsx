import type { Metadata } from "next";
import { Capabilities } from "@/components/Capabilities";
import { CtaBand } from "@/components/CtaBand";

export const metadata: Metadata = {
  title: "Capabilities",
  description:
    "Pre-rolls, 510 cartridges, 1g and 2g AIO vapes, and flower. Packaging and NY OCM compliance from a licensed NY processor in Flushing, Queens.",
};

export default function CapabilitiesPage() {
  return (
    <main id="main">
      <Capabilities />
      <CtaBand
        title="Send the spec."
        body="Pre-rolls, vapes, or flower. We will price the format, the minimum, and the timeline."
      />
    </main>
  );
}
