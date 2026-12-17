import Link from "next/link";
import { licenseLine } from "@/config/site";

const items = [
  {
    label: "Compliance",
    title: "NY OCM",
    detail: "Licensed NY Processor",
  },
  {
    label: "Testing",
    title: "ACT Labs & Kaycha",
    detail: "Full panel before release",
  },
  {
    label: "Handoff",
    title: "Nabis & EMCANN",
    detail: "Licensed New York distribution partners",
  },
] as const;

export function QualityStrip() {
  return (
    <section className="bg-forest text-cream">
      <div className="mx-auto max-w-[1120px] px-5 py-12 lg:py-14">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
            Quality &amp; distribution
          </p>
          <Link
            href="/process"
            className="text-sm text-cream underline decoration-gold underline-offset-4"
          >
            See the process
          </Link>
        </div>
        <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.14em] text-gold">
          {licenseLine()}
        </p>
        <ul className="mt-8 grid gap-8 border-t border-white/15 pt-8 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.title}>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-gold">
                {item.label}
              </p>
              <p className="mt-2 font-serif text-3xl">{item.title}</p>
              <p className="mt-2 text-sm leading-6 text-cream/75">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
