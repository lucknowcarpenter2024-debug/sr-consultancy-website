import type { Metadata } from "next";
import Link from "next/link";
import { BuildJourney } from "@/components/BuildJourney";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { journey } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "How a Pre-Engineered Building (PEB) Is Built, Step by Step",
  description:
    "Interactive guide to how a pre-engineered steel building goes up: anchor bolts, columns, rafters, bracing, purlins and girts, sheeting, and handover drawings.",
  path: "/how-a-peb-is-built",
  keywords: [
    "how a PEB is built",
    "pre-engineered steel building erection",
    "PEB anchor bolt plan",
    "PEB construction stages",
  ],
});

const parts = [
  { name: "Primary frame", what: "Columns and rafters joined into portal frames. They carry everything else.", tip: "Tapered members put steel only where forces are large, which saves weight." },
  { name: "Secondary members", what: "Purlins on the roof and girts on the walls, usually cold-formed Z or C sections.", tip: "Sag rods and flange braces stop them from sagging or twisting." },
  { name: "Bracing", what: "X-bracing in the roof and walls, in at least one bay, that keeps the frames square.", tip: "Portal bracing is used where a door must stay open in a braced bay." },
  { name: "Sheeting & trims", what: "Roof and wall sheets, ridge cap, gutters, flashings and trims.", tip: "Skylights and ridge vents bring in light and let out heat." },
  { name: "Accessories", what: "Doors, louvres, turbo vents, canopies, mezzanines and crane systems.", tip: "Each one changes the frame or bracing, so tell us early." },
];

export default function HowBuiltPage() {
  return (
    <>
      <PageHero eyebrow="How a PEB is built" title="Scroll down and watch a steel building go up" crumbs={[{ label: "How a PEB is built" }]}
        text="Seven stages, from anchor bolts to handover. At each stage you'll see what happens on site and which drawing makes it possible." />
      <BuildJourney height="900vh" />

      <section className="py-24">
        <div className="wrap">
          <SectionHead eyebrow="Parts of a PEB" title="The five parts every pre-engineered building has" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {parts.map((p, i) => (
              <div key={p.name} className="rv rounded-[20px] border border-line bg-white p-6">
                <span className="text-sm text-brand">0{i + 1}</span>
                <h3 className="mt-2 text-[18px]">{p.name}</h3>
                <p className="mt-2 text-[14.5px]">{p.what}</p>
                <p className="mt-4 border-t border-line pt-4 text-[13.5px] text-slate-600">{p.tip}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[15px]">New to these words? <Link href="/resources/glossary/" className="text-navy underline">Read the PEB glossary</Link>.</p>
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="wrap">
          <SectionHead eyebrow="Stage by stage" title="What each stage needs on paper" />
          <ol className="relative grid gap-6 border-l-2 border-dashed border-line pl-8">
            {journey.map((j, i) => (
              <li key={j.short} className="rv relative">
                <span className="absolute -left-[49px] top-0 grid size-8 place-items-center rounded-full bg-brand text-sm font-medium text-white">{i + 1}</span>
                <h3 className="text-[19px]">{j.title}</h3>
                <p className="mt-1.5 max-w-3xl text-[15.5px]">{j.text}</p>
                <div className="mt-3 flex flex-wrap gap-2">{j.chips.map((c) => <span key={c} className="chip">{c}</span>)}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand title="Planning a PEB? Start with the right drawings." />
    </>
  );
}
