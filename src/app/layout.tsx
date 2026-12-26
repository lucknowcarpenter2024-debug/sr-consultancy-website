import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer, FloatingContact } from "@/components/Footer";
import { Effects } from "@/components/Effects";
import { site } from "@/lib/site";

const poppins = Poppins({ variable: "--font-poppins", subsets: ["latin"], weight: ["300", "500"], style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | PEB Design & Steel Detailing Support, Lucknow`, template: `%s | ${site.name}` },
  description:
    "SR Consultancy gives PEB structural design support, GA and anchor bolt drawings, Tekla Structures 3D modelling, shop, connection and erection drawings, and MTO / BOQ support.",
  icons: { icon: "/images/logo.webp" },
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", images: ["/images/steel-frame-site.webp"] },
};

export const viewport: Viewport = { themeColor: "#0b2f6b" };

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  slogan: site.tagline,
  telephone: site.phone,
  email: site.email,
  url: site.url,
  logo: `${site.url}/images/logo.webp`,
  areaServed: "India",
  address: { "@type": "PostalAddress", addressLocality: "Lucknow", addressRegion: "Uttar Pradesh", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" id="top" className={poppins.variable}>
      <body className="font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-[100] focus:bg-white focus:px-4 focus:py-2">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingContact />
        <Effects />
      </body>
    </html>
  );
}
