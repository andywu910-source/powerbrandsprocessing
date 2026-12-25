import Link from "next/link";
import { capabilities } from "@/config/content";
import { formatPages } from "@/config/formats";

const cardHeadings: Record<string, string> = {
  "Pre-Rolls": "Pre-Rolls & Infused Pre-Rolls",
  Vapes: "Vapes: 510 Cartridges & AIO Vapes",
  Flower: "Flower Packaging",
};

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-cream-deep">
      <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
          Capabilities
        </p>
        <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h1 className="max-w-[18ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
            NY cannabis co-packing: pre-rolls, vapes, and flower.
          </h1>
          <div className="max-w-md">
            <p className="text-sm leading-6 text-muted">
              Three lines. Each one quoted as a spec: format, infusion or oil,
              hardware, the QC checkpoints, and what has to clear before release.
            </p>
            <p className="mt-3 text-sm leading-6 text-muted">
              White-label, private-label, and toll processing for licensed New
              York cannabis brands, MSOs, dispensaries, and cultivators.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {capabilities.map((card) => (
            <article
              key={card.title}
              className="flex flex-col border border-stone bg-paper"
            >
              <div className="border-b border-line px-5 py-5">
                <p className="font-mono text-[11px] tracking-[0.18em] text-gold-ink">
                  {card.index}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-forest">
                  {cardHeadings[card.title] ?? card.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">{card.lede}</p>
              </div>
              <dl className="px-5 py-2">
                {card.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 border-b border-line py-3.5 last:border-b-0 sm:grid-cols-[5.5rem_1fr] sm:gap-3"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-gold-ink">
                      {spec.label}
                    </dt>
                    <dd className="text-sm leading-6 text-ink">{spec.value}</dd>
                  </div>
                ))}
              </dl>
              {formatPages[card.title] ? (
                <div className="mt-auto border-t border-line px-5 py-4">
                  <Link
                    href={formatPages[card.title].href}
                    className="text-sm text-forest underline decoration-gold underline-offset-4"
                  >
                    {formatPages[card.title].linkLabel}
                    <span aria-hidden> →</span>
                  </Link>
                </div>
              ) : null}
            </article>
          ))}
        </div>
        <div className="mt-5 grid gap-6 border border-stone bg-paper px-5 py-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.15fr)] lg:items-center lg:px-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-gold-ink">
              Packaging &amp; NY OCM
            </p>
            <h3 className="mt-2 font-serif text-3xl text-forest">The pack clears with the lot.</h3>
          </div>
          <p className="text-sm leading-7 text-muted">
            Tubes, jars, tins, and mylar — your dieline or a pack we source.
            Child-resistant where the format requires it. Label review, Metrc
            tags, and a full panel at ACT Labs and Kaycha before the lot is released.
          </p>
        </div>
      </div>
    </section>
  );
}
