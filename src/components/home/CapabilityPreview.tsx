import Link from "next/link";

const cards = [
  {
    index: "01",
    title: "Pre-Rolls",
    lede: "Standard, mini, and infused.",
  },
  {
    index: "02",
    title: "Vapes",
    lede: "510 cartridges. 1g and 2g all-in-ones.",
  },
  {
    index: "03",
    title: "Flower",
    lede: "Jars, mylar, smalls, and infused ground.",
  },
] as const;

export function CapabilityPreview() {
  return (
    <section className="bg-cream-deep">
      <div className="mx-auto max-w-[1120px] px-5 py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold-ink">
              Capabilities
            </p>
            <h2 className="mt-3 max-w-[14ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
              Pre-rolls, vapes, and flower co-packing.
            </h2>
          </div>
          <Link
            href="/capabilities"
            className="text-sm text-forest underline decoration-gold underline-offset-4"
          >
            Full capabilities
          </Link>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.title}
              href="/capabilities"
              className="group flex flex-col border border-stone bg-paper px-5 py-6 transition hover:border-forest"
            >
              <p className="font-mono text-[11px] tracking-[0.18em] text-gold-ink">
                {card.index}
              </p>
              <h3 className="mt-3 font-serif text-3xl text-forest">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{card.lede}</p>
              <span className="mt-6 text-sm text-forest underline decoration-gold underline-offset-4">
                See {card.title.toLowerCase()}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
