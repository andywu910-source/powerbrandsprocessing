import { steps } from "@/config/content";

export function Process() {
  return (
    <section id="process" className="bg-forest text-cream">
      <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
          02 — How a run goes
        </p>
        <h2 className="mt-4 max-w-[16ch] font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl">
          Five steps from spec to ship.
        </h2>
        <ol className="mt-12 grid border-t border-white/15 lg:grid-cols-5 lg:border-t-0">
          {steps.map((step) => (
            <li
              key={step.index}
              className="border-b border-white/15 py-8 lg:border-b-0 lg:border-l lg:px-5 lg:py-0 lg:first:border-l-0 lg:first:pl-0"
            >
              <p className="font-mono text-sm tracking-[0.18em] text-gold">{step.index}</p>
              <h3 className="mt-4 font-serif text-3xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-cream/75">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
