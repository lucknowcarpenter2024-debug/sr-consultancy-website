import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { journey } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";

export const metadata: Metadata = buildPageMetadata({
  title: "Global PEB Design & Tekla Steel Detailing Services",
  description:
    "Worldwide PEB structural design support, GA and anchor bolt drawings, Tekla 3D modelling, shop, connection and erection drawings, MTO / BOQ, and design coordination.",
  path: "/services",
  keywords: [
    "PEB design services worldwide",
    "Tekla steel detailing outsourcing",
    "PEB shop drawings",
    "PEB GA drawings",
    "connection design drawings",
    "MTO BOQ steel detailing",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow="Our services" title="Eight services. One clear set of drawings." crumbs={[{ label: "Services" }]}
        text="Take the full package from design support to erection drawings, or just the part you need. Every service works from the same Tekla model." />

      <section className="py-24">
        <div className="wrap grid gap-5">
          {services.map((s, i) => (
            <Link key={s.slug} href={`/services/${s.slug}/`} className="rv group grid items-center gap-6 rounded-3xl border border-line bg-white p-6 transition-all hover:border-navy hover:shadow-[0_24px_50px_-30px_rgba(11,47,107,.45)] md:grid-cols-[80px_1.2fr_1.5fr_auto] md:p-8">
              <span className="grid size-16 place-items-center rounded-2xl bg-navy-50 text-navy transition-colors group-hover:bg-navy group-hover:text-white"><Icon name={s.icon} className="size-8" stroke={1.4} /></span>
              <div>
                <span className="text-[13px] text-brand">0{i + 1} · {s.stage}</span>
                <h2 className="mt-1 text-[22px]">{s.title}</h2>
              </div>
              <p className="text-[15px]">{s.short} <span className="text-slate-500">Best for: {s.who}</span></p>
              <span className="grid size-12 place-items-center rounded-full border border-line text-navy transition-all group-hover:border-brand group-hover:bg-brand group-hover:text-white"><Icon name="arrow" className="size-5" stroke={2} /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="wrap">
          <SectionHead eyebrow="Where each service fits" title="From foundation to handover" text="Each stage of a PEB building needs its own drawings. Here is which service covers which stage." />
          <div className="grid gap-3 md:grid-cols-7">
            {journey.map((j, i) => {
              const s = services.find((x) => x.slug === j.service)!;
              return (
                <Link key={j.short} href={`/services/${s.slug}/`} className="rv group relative rounded-2xl border border-line bg-white p-5 transition-all hover:-translate-y-1 hover:border-brand">
                  <span className="text-3xl font-medium text-brand/80">{i + 1}</span>
                  <b className="mt-2 block text-[15.5px]">{j.short}</b>
                  <span className="mt-1 block text-[13px] text-slate-600 group-hover:text-navy">{s.title}</span>
                </Link>
              );
            })}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/how-a-peb-is-built/" className="btn btn-navy">Watch it build step by step</Link>
            <Link href="/drawing-finder/" className="btn btn-line">Find the drawings I need</Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
