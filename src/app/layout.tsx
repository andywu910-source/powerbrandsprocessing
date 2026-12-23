import type { Metadata } from "next";
import Script from "next/script";
import { IBM_Plex_Mono, Newsreader, Outfit } from "next/font/google";
import { AgeGate } from "@/components/AgeGate";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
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
  verification: { google: "_Go6WTbbBw4MWJFN0iP3Kdd7USBnpjZ96i3MczOF0wk" },
  openGraph: {
    title: "Powerbrands NY — White-Label & Co-Packing",
    description,
    url: site.url,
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
    title: "Powerbrands NY — White-Label & Co-Packing",
    description,
    images: ["/images/og-powerbrands.png"],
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
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-549N6H1TVK"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-549N6H1TVK');`}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AgeGate>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-forest focus:px-3 focus:py-2 focus:text-cream"
          >
            Skip to content
          </a>
          <Header />
          {children}
          <Footer />
        </AgeGate>
      </body>
    </html>
  );
}
