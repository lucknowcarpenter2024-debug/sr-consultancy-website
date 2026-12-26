import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "", "services/", "how-a-peb-is-built/", "building-types/", "process/", "drawing-finder/", "resources/",
    "resources/glossary/", "resources/peb-vs-conventional/", "resources/brief-checklist/", "faq/", "about/", "contact/",
    ...services.map((s) => `services/${s.slug}/`),
  ];
  return pages.map((p) => ({ url: `${site.url}/${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
