import { InlineText } from "@/components/InlineText";
import { proofPoints } from "@/config/content";
import { publishedLocationLine } from "@/config/address.server";
import { licenseLine } from "@/config/site";

export function Quality() {
  return (
    <section className="border-t border-line bg-paper text-ink">
      <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
          Quality &amp; compliance
        </p>
        <h2 className="mt-4 max-w-[16ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
          The lot is the record.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted">
          A run is finished when the batch record, the panel, and the label
          agree. The standard is the license, Metrc, and the GMP SOPs — then
          the handoff.
        </p>
        <div className="mt-10 bg-forest px-5 py-5 text-cream sm:px-6">
          <p className="font-mono text-[12px] uppercase leading-6 tracking-[0.14em] text-gold sm:text-sm">
            {licenseLine()}
          </p>
          <p className="mt-2 text-sm text-cream/80">{publishedLocationLine()}</p>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {proofPoints.map((point) => (
            <article key={point.index} className="border-t border-stone pt-5">
              <p className="font-mono text-[11px] tracking-[0.18em] text-gold-ink">{point.index}</p>
              <h3 className="mt-3 font-serif text-2xl text-forest">{point.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                <InlineText
                  parts={point.body}
                  linkClassName="text-forest underline decoration-gold underline-offset-4"
                />
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
