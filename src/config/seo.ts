import type { Metadata } from "next";

/**
 * Per-page SEO metadata: absolute title (bypasses the layout template),
 * self-referencing trailing-slash canonical, and page-specific Open Graph /
 * Twitter tags that all point at the 1200x630 share card.
 *
 * `path` is the canonical path with a trailing slash, e.g. "/capabilities/".
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: "Powerbrands NY",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/images/og-powerbrands.png",
          width: 1200,
          height: 630,
          alt: "Powerbrands NY — White-Label & Co-Packing for New York Brands",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/og-powerbrands.png"],
    },
  };
}

export const seo = {
  home: {
    path: "/",
    title: "NY Cannabis White-Label & Co-Packing | Powerbrands",
    description:
      "Licensed NY processor in Flushing, Queens: white-label and co-packing for pre-rolls, infused pre-rolls, vapes, and flower. License OCM-PROC-24-000134.",
  },
  capabilities: {
    path: "/capabilities/",
    title: "NY Pre-Roll, Vape & Flower Co-Packing | Powerbrands",
    description:
      "Infused pre-rolls, 510 cartridges, 1g and 2g AIO vapes, and packaged flower. White-label and toll processing from a licensed NY processor in Flushing, Queens.",
  },
  portfolio: {
    path: "/portfolio/",
    title: "NY Cannabis Brands We Process | Powerbrands Portfolio",
    description:
      "Static, Muha Meds, Bodega Boyz, Apollo AIO vapes, Celestial, Sticky Smallz, and Cure Injoy: New York pre-rolls, vapes, and flower processed by Powerbrands.",
  },
  process: {
    path: "/process/",
    title: "NY Cannabis Processing, Testing & Metrc | Powerbrands",
    description:
      "Onboarding, formulation, GMP production, ACT Labs and Kaycha testing, and Metrc tagging, then handoff to licensed NY distribution partners Nabis and EMCANN.",
  },
  faq: {
    path: "/faq/",
    title: "NY White-Label & Co-Packing FAQ | Powerbrands",
    description:
      "Answers on minimums, turnaround, turnkey vs. tolling, pilots, ACT Labs and Kaycha testing, and handoff to licensed NY distribution partners Nabis and EMCANN.",
  },
  quote: {
    path: "/quote/",
    title: "Request a NY Cannabis Co-Packing Quote | Powerbrands",
    description:
      "Request a white-label or co-packing quote for pre-rolls, vapes, or flower from a licensed NY processor in Flushing, Queens. Submit directly on the page.",
  },
} as const;
