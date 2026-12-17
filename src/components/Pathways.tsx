import Link from "next/link";
import { partners, type PartnerId } from "@/config/content";

export function Pathways() {
  return (
    <section id="partners" className="bg-cream">
      <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
          06 — Who we work with
        </p>
        <h2 className="mt-4 max-w-[16ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
          Three ways into a run.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
          The brief is the same form. The partner type is already selected, so
          the quote starts from how you actually operate.
        </p>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {partners.map((partner) => (
            <article key={partner.id} className="flex flex-col border border-stone bg-paper p-6">
              <h3 className="font-serif text-3xl text-forest">{partner.label}</h3>
              <p className="mt-4 text-sm leading-6 text-muted">{partner.summary}</p>
              <ul className="mt-5 space-y-2 text-sm leading-6 text-ink">
                {partner.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-gold" aria-hidden />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={`/?partner=${partner.id as PartnerId}#quote`}
                className="mt-8 inline-flex text-sm text-forest underline decoration-gold underline-offset-4"
              >
                {partner.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
