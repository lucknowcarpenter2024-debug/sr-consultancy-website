import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { processSteps } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "How We Work: Global PEB Design & Detailing Process",
  description:
    "From your brief to final shop and erection drawings for global fabrication teams: scope, 3D model, approval drawings, revisions, and site support.",
  path: "/process",
  keywords: [
    "PEB detailing workflow",
    "steel detailing outsourcing process",
    "Tekla approval and shop drawings",
  ],
});

const promises = [
  { icon: "chat", t: "One point of contact", d: "One person follows your project from brief to handover." },
  { icon: "list", t: "Questions in one list", d: "We collect our questions and send them together, not one by one." },
  { icon: "layers", t: "Model first", d: "Every change goes into the model first, so all drawings stay in step." },
  { icon: "file", t: "Clear revisions", d: "Revision letters, clouds and a log, so nobody builds from an old sheet." },
  { icon: "shield", t: "Your data is private", d: "Drawings are used only for your project. NDA on request." },
  { icon: "clock", t: "Foundation first", d: "Anchor bolt plans go out early so the site never waits for steel details." },
] as const;

export default function ProcessPage() {
  return (
    <>
      <PageHero eyebrow="Our process" title="Clear steps. No surprises." crumbs={[{ label: "Process" }]} image="/images/laptop-model.webp"
        text="You always know what we're working on, what we need from you, and what comes next." />

      <section className="py-24">
        <div className="wrap">
          <div className="grid gap-5">
            {processSteps.map((p, i) => (
              <div key={p.title} className="rv grid gap-6 rounded-3xl border border-line bg-white p-6 md:grid-cols-[110px_1fr_1fr] md:p-8">
                <span className="text-[56px] font-medium leading-none text-brand/90">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h2 className="text-[22px]">{p.title}</h2>
                  <p className="mt-2 text-[15.5px]">{p.text}</p>
                </div>
                <ul className="grid content-start gap-2.5 rounded-2xl bg-paper p-5">
                  {p.detail.map((d) => <li key={d} className="tick text-[14.5px]">{d}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-24 text-white">
        <div className="wrap">
          <SectionHead light eyebrow="How we work with you" title="Six things you can count on" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {promises.map((p) => (
              <div key={p.t} className="rv rounded-[20px] border border-white/15 bg-white/[.04] p-6">
                <Icon name={p.icon} className="size-8 text-brand" />
                <h3 className="mt-4 text-[18px] text-white">{p.t}</h3>
                <p className="mt-2 text-[14.5px] text-white/80">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Files &amp; formats</span>
            <h2 className="mt-3 text-[clamp(26px,3vw,36px)]">You get files your team can use</h2>
            <p className="mt-3 text-[16px]">Drawings come as print-ready PDF and editable DWG. Models and lists come from Tekla.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[["PDF", "Approval & print"], ["DWG", "Edit in CAD"], ["IFC", "Open 3D model"], ["Excel", "MTO / BOQ"], ["NC / DSTV", "CNC, on request"], ["Tekla model", "On request"]].map(([a, b]) => (
              <div key={a} className="rv rounded-2xl border border-line p-5 text-center">
                <b className="block text-[20px] text-navy">{a}</b>
                <span className="text-[13px] text-slate-600">{b}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="wrap mt-14 text-center">
          <Link href="/resources/brief-checklist/" className="btn btn-navy">Get the brief checklist</Link>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
