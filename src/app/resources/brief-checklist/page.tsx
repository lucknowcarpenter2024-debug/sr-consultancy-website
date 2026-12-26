import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/Interactive";
import { CtaBand, PageHero } from "@/components/ui";
import { briefChecklist } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "PEB Project Brief Checklist",
  description: "Everything to send for a fast, accurate PEB design and detailing quote: building size, loads, openings, drawings needed and timeline.",
};

export default function ChecklistPage() {
  return (
    <>
      <div className="print:hidden">
        <PageHero eyebrow="Checklist" title="What to send us for a fast, correct quote" crumbs={[{ href: "/resources/", label: "Resources" }, { label: "Brief checklist" }]}
          text="You don't need every answer. The more you send, the fewer questions we ask and the faster you get drawings." />
      </div>
      <section className="py-20 print:py-0">
        <div className="wrap max-w-4xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div className="hidden print:block">
              <h1 className="text-2xl">{site.name}: PEB project brief checklist</h1>
              <p className="text-sm">{site.phone} · {site.email}</p>
            </div>
            <PrintButton />
          </div>
          <div className="grid gap-5">
            {briefChecklist.map((g, gi) => (
              <div key={g.group} className="rv rounded-3xl border border-line bg-white p-7 print:break-inside-avoid print:rounded-none print:p-4">
                <h2 className="flex items-center gap-3 text-[20px]"><span className="grid size-8 place-items-center rounded-lg bg-navy text-sm text-white">{gi + 1}</span>{g.group}</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {g.items.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-[15.5px]">
                      <span className="mt-1 size-5 flex-none rounded-md border-2 border-navy/40" />{i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-3xl bg-brand-50 p-7 print:hidden">
            <h2 className="text-[20px]">Ready?</h2>
            <p className="mt-1.5 text-[15px]">Send photos of hand sketches, client drawings or this checklist filled in, on WhatsApp or email.</p>
            <Link href="/contact/" className="btn btn-brand mt-5">Start my quote</Link>
          </div>
        </div>
      </section>
      <div className="print:hidden"><CtaBand /></div>
    </>
  );
}
