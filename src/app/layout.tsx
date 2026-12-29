import type { Metadata, Viewport } from "next";
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import { MotionProvider } from "@/components/animations/motion-provider";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { company } from "@/config/company";
import { getDictionary } from "@/config/i18n";
import { site } from "@/config/site";
import { ShipmentDraftProvider } from "@/hooks/use-shipment-draft";
import "@/styles/globals.css";

const sofia = Sofia_Sans({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-sofia",
});

const sofiaCondensed = Sofia_Sans_Extra_Condensed({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  variable: "--font-sofia-condensed",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${company.brand}` },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "ru_KZ",
    siteName: company.brand,
  },
  ...(site.isDemo && { robots: { index: false, follow: false } }),
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#101a20" };

const organization = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: company.legalName,
  url: site.url,
  description: site.description,
  telephone: company.phone.e164,
  email: company.email,
  areaServed: "KZ",
  address: {
    "@type": "PostalAddress",
    addressCountry: "KZ",
    addressRegion: company.address.region,
    addressLocality: company.address.locality,
    streetAddress: company.address.street,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      data-demo={site.isDemo || undefined}
      data-scroll-behavior="smooth"
      className={`${sofia.variable} ${sofiaCondensed.variable} antialiased`}
    >
      <head>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organization).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#content"
          className="fixed top-3 left-3 z-50 -translate-y-20 rounded-md bg-signal px-5 py-3 font-semibold text-graphite focus:translate-y-0"
        >
          {getDictionary().actions.skipToContent}
        </a>
        <MotionProvider>
          <ShipmentDraftProvider>
            <Header />
            <main id="content" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer />
          </ShipmentDraftProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
