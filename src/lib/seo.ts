import type { Metadata } from "next";
import { site } from "./site";

export const GLOBAL_KEYWORDS = [
  "PEB design",
  "Pre-Engineered Building design",
  "PEB structural design support",
  "steel detailing outsourcing",
  "Tekla Structures 3D modelling",
  "shop fabrication drawings",
  "erection drawings",
  "connection detailing",
  "GA drawings",
  "anchor bolt plan",
  "MTO BOQ steel",
  "structural steel detailing",
  "global PEB engineering consultancy",
  "AISC Eurocode IS 800 PEB design",
];

interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  absoluteTitle?: boolean;
}

/** Builds consistent global SEO metadata (canonical, hreflang, OpenGraph, Twitter) for any route. */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = "/images/steel-frame-site.webp",
  absoluteTitle = false,
}: PageSeoInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: [...keywords, ...GLOBAL_KEYWORDS],
    alternates: {
      canonical: path,
      languages: {
        en: path,
        "x-default": path,
      },
    },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: fullTitle,
      description,
      url: path,
      locale: "en_US",
      alternateLocale: ["en_IN", "en_GB", "en_AE"],
      images: [{ url: image, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
