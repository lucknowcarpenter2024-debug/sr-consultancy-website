import type { MetadataRoute } from "next";
import { blogPosts, locations, solutions } from "@/lib/seo-global";
import { matrixEntries } from "@/lib/seo-matrix";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = [
    "", "services/", "locations/", "solutions/", "blog/",
    "how-a-peb-is-built/", "building-types/", "process/", "drawing-finder/", "resources/",
    "resources/glossary/", "resources/peb-vs-conventional/", "resources/brief-checklist/", "faq/", "about/", "contact/",
    ...services.map((s) => `services/${s.slug}/`),
    ...locations.map((l) => `locations/${l.slug}/`),
    ...solutions.map((s) => `solutions/${s.slug}/`),
    ...blogPosts.map((b) => `blog/${b.slug}/`),
    ...matrixEntries.map((m) => `peb/${m.slug}/`),
  ];
  return pages.map((p) => ({
    url: `${site.url}/${p}`,
    lastModified,
    changeFrequency: p.startsWith("blog/") ? "weekly" : "monthly",
    priority:
      p === ""
        ? 1
        : p === "services/" || p === "locations/" || p === "solutions/" || p.startsWith("services/")
          ? 0.85
          : p.startsWith("locations/") || p.startsWith("solutions/") || p.startsWith("peb/")
            ? 0.8
            : 0.7,
  }));
}
