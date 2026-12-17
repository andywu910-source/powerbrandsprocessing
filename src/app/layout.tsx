import type { Metadata } from "next";
import { IBM_Plex_Mono, Newsreader, Outfit } from "next/font/google";
import { AgeGate } from "@/components/AgeGate";
import { publishedStreet } from "@/config/address.server";
import { licenseLine, site } from "@/config/site";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-newsreader",
});

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
});

const plex = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-plex",
});

const description =
  "White-label and co-packing in Flushing, Queens. Powerbrands manufactures pre-rolls, vapes, and flower for licensed New York brands, MSOs, dispensaries, and cultivators.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Powerbrands NY — White-Label & Co-Packing",
    template: "%s · Powerbrands NY",
  },
  description,
  applicationName: "Powerbrands NY",
  openGraph: {
    title: "Powerbrands NY — White-Label & Co-Packing",
    description,
    url: site.url,
    siteName: "Powerbrands NY",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/powerbrands-lockup.png",
        alt: "Powerbrands New York Processing",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: "Flushing",
    addressRegion: "NY",
    addressCountry: "US",
  };
  const street = publishedStreet();
  if (street) address.streetAddress = street;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.dba,
    legalName: site.legalName,
    url: site.url,
    email: site.email,
    description,
    identifier: site.license.showNumber ? licenseLine() : undefined,
    address,
    areaServed: "New York",
  };

  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${outfit.variable} ${plex.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AgeGate>{children}</AgeGate>
      </body>
    </html>
  );
}
