import { CtaBand } from "@/components/CtaBand";
import { Process } from "@/components/Process";
import { Quality } from "@/components/Quality";
import { pageMetadata, seo } from "@/config/seo";

export const metadata = pageMetadata(seo.process);

export default function ProcessPage() {
  return (
    <main id="main">
      <Process />
      <Quality />
      <CtaBand
        title="Start at onboarding."
        body="Tell us the format and what you already have in hand. The brief prices the rest."
      />
    </main>
  );
}
