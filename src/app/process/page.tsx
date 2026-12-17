import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Process } from "@/components/Process";
import { Quality } from "@/components/Quality";

export const metadata: Metadata = {
  title: "Process",
  description:
    "Onboarding, formulation and sourcing, production, ACT Labs and Kaycha testing, and a handoff via Nabis and EMCANN. NY OCM license OCM-PROC-24-000134.",
};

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
