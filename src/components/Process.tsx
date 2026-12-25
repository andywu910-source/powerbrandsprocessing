import { steps } from "@/config/content";
import { InlineText } from "@/components/InlineText";

export function Process() {
  return (
    <section className="bg-forest text-cream">
      <div className="mx-auto max-w-[1120px] px-5 py-20 lg:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-gold">
          Process
        </p>
        <h1 className="mt-4 max-w-[16ch] font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl">
          How a New York cannabis processing run works.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-cream/75">
          Onboarding, formulation and sourcing, production, ACT Labs and Kaycha
          testing, then a licensed NY distribution handoff via Nabis and EMCANN.
        </p>
        <ol className="mt-12 divide-y divide-white/15 border-t border-white/15">
          {steps.map((step) => (
            <li
              key={step.index}
              className="grid gap-3 py-8 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12 lg:py-10"
            >
              <div>
                <p className="font-mono text-sm tracking-[0.18em] text-gold">{step.index}</p>
                <h2 className="mt-3 font-serif text-3xl leading-tight">{step.title}</h2>
              </div>
              <p className="text-sm leading-7 text-cream/75 lg:pt-8">
                <InlineText
                  parts={step.body}
                  linkClassName="text-cream underline decoration-gold underline-offset-4"
                />
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
