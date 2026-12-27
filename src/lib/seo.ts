import type { Metadata } from "next";
import { site } from "./site";

export const GLOBAL_KEYWORDS = [
  "PEB design",
  "Pre-Engineered Building design",
  "PEB design company near me",
  "PEB structural consultant near me",
  "steel detailing company near me",
  "Tekla steel detailer near me",
  "PEB structural design support",
  "outsource PEB engineering",
  "hire Tekla steel detailer",
  "steel detailing outsourcing",
  "offshore steel detailing company",
  "Tekla Structures 3D modelling",
  "PEB shop fabrication drawings",
  "PEB erection drawings",
  "steel connection detailing",
  "PEB GA drawings",
  "anchor bolt plan drawing",
  "MTO BOQ steel estimation",
  "structural steel detailing services",
  "DSTV NC1 fabrication files",
  "metal building engineering services",
  "PEB design and detailing cost",
  "global PEB engineering consultancy",
  "AISC MBMA Eurocode IS 800 PEB design",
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
