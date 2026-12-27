import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";
import { blogPosts } from "@/lib/seo-global";

export const metadata: Metadata = buildPageMetadata({
  title: "PEB Engineering & Tekla Steel Detailing Blog",
  description:
    "Practical engineering guides on AISC vs IS 800 vs Eurocode 3, Tekla Structures 3D modelling, GA vs shop drawings, anchor bolt plans, and outsourcing steel detailing.",
  path: "/blog",
  keywords: [
    "PEB engineering blog",
    "Tekla detailing articles",
    "steel detailing guides",
  ],
});

export default function BlogIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Engineering insights"
        title={<>PEB design &amp; detailing <span className="text-brand">knowledge hub</span></>}
        text="Practical guides for PEB manufacturers, steel fabricators, project engineers, and international contractors."
        crumbs={[{ label: "Blog" }]}
      />

      <section className="py-20">
        <div className="wrap">
          <SectionHead eyebrow="Technical Guides" title="Latest Articles" />
          <div className="grid gap-6 md:grid-cols-2">
            {blogPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}/`} className="card group flex flex-col justify-between p-7">
                <div>
                  <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-brand">
                    <span>{post.category}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-500">{post.readTime}</span>
                  </div>
                  <h2 className="mt-3 text-xl leading-snug text-ink group-hover:text-brand">{post.title}</h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{post.excerpt}</p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-[14px] font-medium text-navy group-hover:text-brand">
                  Read article <Icon name="arrow" className="size-4" stroke={2} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
