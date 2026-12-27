import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/ui";
import { comparison } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "PEB vs Conventional Steel Buildings: Engineering Comparison",
  description:
    "Compare pre-engineered buildings (PEB) with conventional structural steel in design, steel weight, construction speed, clear spans, expansion, and detailing drawings.",
  path: "/resources/peb-vs-conventional",
  keywords: [
    "PEB vs conventional steel",
    "pre-engineered building comparison",
    "PEB structural steel benefits",
  ],
});

export default function VsPage() {
  return (
    <>
      <PageHero eyebrow="Guide" title="PEB vs conventional steel: which one fits?" crumbs={[{ href: "/resources/", label: "Resources" }, { label: "PEB vs conventional" }]}
        text="A simple comparison for owners, contractors and estimators." />
      <section className="py-20">
        <div className="wrap max-w-5xl">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rv rounded-3xl bg-navy p-7 text-white">
              <span className="text-sm text-brand">Pre-Engineered Building</span>
              <p className="mt-2 text-[15.5px] text-white/90">Frames are designed for the exact loads, made in a factory from built-up and cold-formed members, then bolted together on site.</p>
            </div>
            <div className="rv rounded-3xl border border-line bg-paper p-7">
              <span className="text-sm text-slate-500">Conventional steel building</span>
              <p className="mt-2 text-[15.5px]">Built mostly from standard hot-rolled sections and trusses, with more cutting and welding done on site.</p>
            </div>
          </div>

          <div className="rv mt-10 overflow-x-auto rounded-3xl border border-line">
            <table className="w-full min-w-[640px] text-left text-[15px]">
              <thead className="bg-navy-50 text-navy">
                <tr><th className="p-5">Aspect</th><th className="p-5">PEB</th><th className="p-5">Conventional</th></tr>
              </thead>
              <tbody className="divide-y divide-line">
                {comparison.map((c) => (
                  <tr key={c.aspect}>
                    <td className="p-5 font-medium text-ink">{c.aspect}</td>
                    <td className="p-5"><span className="tick">{c.peb}</span></td>
                    <td className="p-5 text-slate-700">{c.conv}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rv mt-12 grid gap-6 md:grid-cols-2">
            <div>
              <h2 className="text-[22px]">PEB is usually the better pick when…</h2>
              <ul className="mt-4 grid gap-2.5">{["You need a wide, column-free space", "Time to finish matters", "The building may grow later", "It's a warehouse, factory or shed"].map((x) => <li key={x} className="tick text-[15.5px]">{x}</li>)}</ul>
            </div>
            <div>
              <h2 className="text-[22px]">Conventional may suit when…</h2>
              <ul className="mt-4 grid gap-2.5">{["The shape is very irregular", "It's a small, one-off structure", "Heavy, unusual loads need special members"].map((x) => <li key={x} className="flex gap-3 text-[15.5px]"><span className="mt-2.5 size-1.5 flex-none rounded-full bg-slate-400" />{x}</li>)}</ul>
            </div>
          </div>
          <p className="mt-10 text-[15px]">Either way, good drawings decide how smoothly it goes. <Link href="/services/" className="text-navy underline">See our services</Link>.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
