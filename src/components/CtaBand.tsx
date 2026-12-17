import Link from "next/link";
import { quoteHref } from "@/config/site";

export function CtaBand({
  title = "Ready for a New York run.",
  body = "Formats, minimums, and a timeline — priced in one brief.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="border-t border-line bg-cream">
      <div className="mx-auto flex max-w-[1120px] flex-col items-start justify-between gap-8 px-5 py-16 sm:flex-row sm:items-end lg:py-20">
        <div>
          <h2 className="max-w-[16ch] font-serif text-4xl leading-[1.05] tracking-tight text-forest sm:text-5xl">
            {title}
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-muted">{body}</p>
        </div>
        <Link
          href={quoteHref}
          className="inline-flex items-center justify-center bg-forest px-5 py-3.5 text-sm font-medium tracking-wide text-cream transition hover:bg-forest-deep"
        >
          Request a Quote
        </Link>
      </div>
    </section>
  );
}
