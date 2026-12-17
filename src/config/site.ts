/**
 * Launch settings for powerbrandsprocessing.com.
 *
 * Andy: flip these in one place before go-live.
 * - license.showNumber — public NY OCM license line. Confirmed on.
 * - location.showStreetAddress — street address. Off until confirmed.
 *   The street string lives in address.server.ts and is not sent to the
 *   browser while this is false. The public line is location.cityLine.
 * - email — the inquiry address used in the quote brief and footer.
 */

export type SiteConfig = {
  name: string;
  legalName: string;
  dba: string;
  domain: string;
  url: string;
  email: string;
  ageStorageKey: string;
  location: {
    cityLine: string;
    showStreetAddress: boolean;
  };
  license: {
    number: string;
    showNumber: boolean;
    shortLabel: string;
  };
};

export const site: SiteConfig = {
  name: "Powerbrands",
  legalName: "Cannacure NY INC",
  dba: "Powerbrands NY",
  domain: "powerbrandsprocessing.com",
  url: "https://powerbrandsprocessing.com",
  email: "andy@powerbrandsny.com",
  ageStorageKey: "powerbrands.ageVerified",
  location: {
    cityLine: "Flushing, Queens, NY",
    showStreetAddress: false,
  },
  license: {
    number: "OCM-PROC-24-000134",
    showNumber: true,
    shortLabel: "Licensed NY Adult-Use Processor",
  },
};

export function licenseLine(): string {
  if (site.license.showNumber) {
    return `NY OCM Adult-Use Processor License #${site.license.number}`;
  }
  return site.license.shortLabel;
}

/** City line safe to ship in client components. Street stays server-side. */
export function locationLine(): string {
  return site.location.cityLine;
}

export const distributors = {
  nabis: { name: "Nabis", href: "https://www.nabis.com/" },
  emcann: { name: "EMCANN", href: "https://emcanndist.com/" },
} as const;

export const nav = [
  { href: "/capabilities", label: "Capabilities" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/process", label: "Process" },
  { href: "/faq", label: "FAQ" },
] as const;

export const quoteHref = "/quote";
