import { capabilities } from "@/config/content";

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-cream-deep">
      <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
          01 — Capabilities
        </p>
        <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="max-w-[14ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
            What the facility runs.
          </h2>
          <p className="max-w-md text-sm leading-6 text-muted">
            Three lines. Each one quoted as a spec: format, infusion or oil,
            hardware, the QC checkpoints, and what has to clear before release.
          </p>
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
                <h3 className="mt-2 font-serif text-3xl text-forest">{card.title}</h3>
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
