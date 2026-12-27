import type { Metadata } from "next";
import Link from "next/link";
import { BuildingShape } from "@/components/BuildingShape";
import { CtaBand, PageHero } from "@/components/ui";
import { buildingTypes } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "PEB Building Types We Design & Detail Worldwide",
  description:
    "Warehouses, factories, EOT crane buildings, multi-span sheds, mezzanines, cold storage, showrooms, and industrial steel structures engineered for global projects.",
  path: "/building-types",
  keywords: [
    "PEB warehouse design",
    "industrial factory shed detailing",
    "EOT crane building PEB",
    "multi-span steel structure detailing",
    "cold storage PEB design",
  ],
});

export default function BuildingTypesPage() {
  return (
    <>
      <PageHero eyebrow="Building types" title="Every PEB is different. Here's what each kind needs." crumbs={[{ label: "Building types" }]}
        text="A warehouse cares about clear span, a crane building about crane loads, a showroom about looks. Here is what we look out for in each." />

      <nav className="sticky top-[76px] z-30 border-b border-line bg-white/95 backdrop-blur">
        <div className="wrap flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {buildingTypes.map((b) => (
            <a key={b.slug} href={`#${b.slug}`} className="whitespace-nowrap rounded-full border border-line px-4 py-2 text-[13.5px] hover:border-navy hover:text-navy">{b.title}</a>
          ))}
        </div>
      </nav>

      <section className="py-16">
        <div className="wrap grid gap-6">
          {buildingTypes.map((b, i) => (
            <article id={b.slug} key={b.slug} className={`rv grid scroll-mt-40 items-center gap-8 rounded-3xl border border-line p-6 md:p-10 lg:grid-cols-2 ${i % 2 ? "bg-paper" : "bg-white"}`}>
              <div className={`blueprint grid place-items-center rounded-2xl bg-navy-50 p-8 ${i % 2 ? "lg:order-2" : ""}`}>
                <BuildingShape shape={b.shape} className="w-full max-w-sm text-navy" />
              </div>
              <div>
                <span className="text-sm text-brand">0{i + 1}</span>
                <h2 className="mt-1 text-[clamp(24px,2.6vw,32px)]">{b.title}</h2>
                <p className="mt-3 text-[16px]">{b.text}</p>
                <h3 className="mt-6 text-[13px] uppercase tracking-[.12em] text-slate-500">What we look out for</h3>
                <ul className="mt-3 grid gap-2.5">{b.points.map((p) => <li key={p} className="tick text-[15.5px]">{p}</li>)}</ul>
                <Link href={`/contact/?type=${encodeURIComponent(b.title)}`} className="btn btn-navy mt-7">Quote for a {b.title.split(" ")[0].toLowerCase()} building</Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Don't see your building type?" text="If it's made of steel frames, we can most likely help. Tell us about it." />
    </>
  );
}
