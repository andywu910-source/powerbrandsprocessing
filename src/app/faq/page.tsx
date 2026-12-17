import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { FAQ } from "@/components/FAQ";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Licensed NY processor questions: minimums, turnaround, ACT Labs and Kaycha testing, and distribution through Nabis and EMCANN.",
};

export default function FaqPage() {
  return (
    <main id="main">
      <FAQ />
      <CtaBand />
    </main>
  );
}
