import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";
import { solutions } from "@/lib/seo-global";

export const metadata: Metadata = buildPageMetadata({
  title: "PEB Building Solutions & Specialized Steel Detailing Services",
  description:
    "Explore specialized PEB design and Tekla steel detailing solutions for warehouses, EOT crane buildings, factory sheds, cold storages, mezzanines, and MTO/BOQ.",
  path: "/solutions",
  keywords: [
    "PEB warehouse design",
    "EOT crane building detailing",
    "cold storage PEB",
    "industrial factory shed detailing",
    "Tekla connection design",
  ],
});

export default function SolutionsIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Specialized PEB solutions"
        title={<>Engineered detailing for <span className="text-brand">every steel structure</span></>}
        text="From high-bay EOT crane workshops to cold-storage facilities and multi-span logistics warehouses, we deliver clash-free Tekla models and shop drawings."
        crumbs={[{ label: "Solutions" }]}
      />

      <section className="py-20">
        <div className="wrap">
          <SectionHead eyebrow="Structure Types" title="Choose a PEB Solution" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((sol) => (
              <Link key={sol.slug} href={`/solutions/${sol.slug}/`} className="card group flex flex-col justify-between p-6">
                <div>
                  <span className="eyebrow">{sol.shortTitle}</span>
                  <h3 className="mt-2.5 text-xl text-ink group-hover:text-brand">{sol.title}</h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-600">{sol.summary}</p>
                </div>
                <div className="mt-5 flex items-center gap-2 text-[14px] font-medium text-navy group-hover:text-brand">
                  View scope &amp; deliverables <Icon name="arrow" className="size-4" stroke={2} />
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
