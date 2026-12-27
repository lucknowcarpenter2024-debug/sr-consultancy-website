import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer, FloatingContact } from "@/components/Footer";
import { Effects } from "@/components/Effects";
import { GLOBAL_KEYWORDS } from "@/lib/seo";
import { site } from "@/lib/site";

const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["300", "500"], style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Global PEB Design & Tekla Steel Detailing Support`,
    template: `%s | ${site.name}`,
  },
  description:
    "Worldwide PEB structural design support, Tekla Structures 3D modelling, GA & anchor bolt drawings, shop fabrication, connection and erection drawings, and MTO / BOQ deliverables.",
  keywords: GLOBAL_KEYWORDS,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "GNRpPP3coiNf1WZZFWOjq4wOtd4Vhxf6FGK1fZGauLU",
  },
  icons: { icon: "/images/logo.webp", apple: "/images/logo.webp" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    alternateLocale: ["en_IN", "en_GB", "en_AE"],
    images: ["/images/steel-frame-site.webp"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/steel-frame-site.webp"],
  },
};

export const viewport: Viewport = { themeColor: "#0b2f6b" };

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  slogan: site.tagline,
  description:
    "Global Pre-Engineered Building (PEB) structural design support, Tekla Structures 3D modelling, fabrication shop drawings, connection detailing, and MTO / BOQ services.",
  telephone: site.phone,
  email: site.email,
  url: site.url,
  logo: `${site.url}/images/logo.webp`,
  image: `${site.url}/images/steel-frame-site.webp`,
  areaServed: ["Worldwide", "India", "United Arab Emirates", "Saudi Arabia", "United States", "United Kingdom", "Australia", "Singapore"],
  serviceType: [
    "PEB Structural Design Support",
    "Tekla Structures 3D Modelling",
    "Steel Fabrication Shop Drawings",
    "Connection Detailing",
    "GA and Anchor Bolt Drawings",
    "Erection Drawings",
    "MTO and BOQ Support",
  ],
  address: { "@type": "PostalAddress", addressLocality: "Lucknow", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  inLanguage: "en",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" id="top" className={poppins.variable}>
      <body className="font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([orgSchema, websiteSchema]) }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingContact />
        <Effects />
      </body>
    </html>
  );
}
