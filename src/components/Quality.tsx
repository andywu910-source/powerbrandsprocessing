import { proofPoints } from "@/config/content";
import { publishedLocationLine } from "@/config/address.server";
import { licenseLine } from "@/config/site";

export function Quality() {
  return (
    <section id="quality" className="bg-forest text-cream">
      <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
          05 — Quality &amp; compliance
        </p>
        <h2 className="mt-4 max-w-[16ch] font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl">
          The lot is the record.
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-cream/75">
          A run is not finished when the filler stops. It is finished when the
          batch record, the panel, and the label agree.
        </p>
        <div className="mt-10 border border-gold/50 px-5 py-5 sm:px-6">
          <p className="font-mono text-[12px] uppercase leading-6 tracking-[0.14em] text-gold sm:text-sm">
            {licenseLine()}
          </p>
          <p className="mt-2 text-sm text-cream/80">{publishedLocationLine()}</p>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {proofPoints.map((point) => (
            <article key={point.index} className="border-t border-white/20 pt-5">
              <p className="font-mono text-[11px] tracking-[0.18em] text-gold">{point.index}</p>
              <h3 className="mt-3 font-serif text-2xl">{point.title}</h3>
              <p className="mt-3 text-sm leading-6 text-cream/75">{point.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
