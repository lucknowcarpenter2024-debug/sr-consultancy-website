import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = [
    "", "services/", "how-a-peb-is-built/", "building-types/", "process/", "drawing-finder/", "resources/",
    "resources/glossary/", "resources/peb-vs-conventional/", "resources/brief-checklist/", "faq/", "about/", "contact/",
    ...services.map((s) => `services/${s.slug}/`),
  ];
  return pages.map((p) => ({
    url: `${site.url}/${p}`,
    lastModified,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p === "services/" || p.startsWith("services/") ? 0.85 : 0.7,
  }));
}
