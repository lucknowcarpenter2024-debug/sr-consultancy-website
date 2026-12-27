import type { Metadata } from "next";
import Link from "next/link";
import { BuildJourney } from "@/components/BuildJourney";
import { BuildingShape } from "@/components/BuildingShape";
import { Icon } from "@/components/Icon";
import { AudienceTabs, DeliverablesShowcase } from "@/components/Interactive";
import { CtaBand, Faq, SectionHead } from "@/components/ui";
import { buildingTypes, faqs, processSteps } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import { waLink } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "SR Consultancy | Global PEB Design & Tekla Steel Detailing Support",
  description:
    "Worldwide PEB structural design support, Tekla Structures 3D modelling, GA & anchor bolt plans, shop fabrication, connection and erection drawings, and MTO / BOQ deliverables.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-navy-900 text-white">
        <div data-px="0.35" className="px absolute inset-x-0 -inset-y-[12%] bg-cover bg-center" style={{ backgroundImage: "url(/images/steel-frame-site.webp)" }} />
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(5,21,48,.96)_0%,rgba(11,47,107,.84)_48%,rgba(11,47,107,.3)_100%)]" />
        <div data-px="0.15" className="px blueprint-dark absolute inset-x-0 -inset-y-[20%]" />
        <svg data-px="-0.12" className="px absolute bottom-[8%] right-[-4%] w-[54%] opacity-50" viewBox="0 0 600 360" fill="none" stroke="#fff" strokeWidth="1.2" aria-hidden="true">
          <path d="M20 300 L20 150 L300 40 L580 150 L580 300" />
          <path d="M90 300 L90 123 M160 300 L160 96 M230 300 L230 68 M370 300 L370 68 M440 300 L440 96 M510 300 L510 123 M300 300 L300 40" />
          <path d="M20 150 L90 300 M90 123 L20 300 M510 123 L580 300 M580 150 L510 300" strokeDasharray="4 5" />
          <path d="M0 320 H600" stroke="#F58220" strokeWidth="2" />
          <path d="M20 340 H580 M20 334 V346 M580 334 V346" strokeWidth=".8" />
        </svg>
        <div className="wrap relative pb-24 pt-32">
          <div className="max-w-3xl">
            <span className="eyebrow">PEB Design &amp; Detailing Support</span>
            <h1 className="mt-5 text-[clamp(36px,5.6vw,68px)] leading-[1.08] tracking-tight text-white">
              Your Project. Our Design Expertise. <span className="text-brand">Stronger Structures.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[clamp(16px,1.6vw,19px)] text-white/85">
              Pre-Engineered Building design and detailing support, from the first GA drawing to the last erection sheet, so your steel goes up right the first time.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <Link href="/contact/" className="btn btn-brand">Get a quote <Icon name="arrow" className="size-[18px]" stroke={2} /></Link>
              <Link href="/drawing-finder/" className="btn btn-ghost">Which drawings do I need?</Link>
            </div>
          </div>
          <div className="mt-16 grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ["layers", "Tekla Structures", "3D model first"],
              ["file", "PDF · DWG · IFC", "Files you can use"],
              ["shield", "NDA on request", "Your data stays yours"],
              ["pin", "Lucknow based", "Projects across India"],
            ].map(([i, a, b]) => (
              <div key={a} className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[.06] p-3.5 backdrop-blur">
                <Icon name={i as "layers"} className="size-6 flex-none text-brand" />
                <span className="leading-tight"><b className="block text-[14px] text-white">{a}</b><small className="text-[12px] text-white/70">{b}</small></span>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] uppercase tracking-[.2em] text-white/70 md:flex">
          Scroll <i className="h-9 w-0.5 animate-cue bg-gradient-to-b from-brand to-transparent" />
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden whitespace-nowrap bg-brand py-3.5 text-white" aria-hidden="true">
        <div className="inline-flex animate-marquee gap-12 text-[15px] font-medium">
          {[...services, ...services].map((s, i) => <span key={i} className="before:mr-12 before:align-middle before:text-[10px] before:opacity-60 before:content-['◆']">{s.title}</span>)}
        </div>
      </div>

      {/* AUDIENCE */}
      <section className="relative overflow-hidden bg-navy py-24 text-white">
        <svg data-px="0.2" className="px pointer-events-none absolute -right-32 -top-16 w-[520px] opacity-[.07]" viewBox="0 0 400 300" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true">
          <path d="M20 280 V120 L200 40 L380 120 V280 M80 280 V93 M140 280 V67 M260 280 V67 M320 280 V93 M200 280 V40 M20 120 L80 280 M80 93 L20 280" />
        </svg>
        <div className="wrap relative">
          <SectionHead light eyebrow="Built around you" title="Tell us who you are. We'll show you how we help." />
          <AudienceTabs />
        </div>
      </section>

      {/* BUILD JOURNEY */}
      <BuildJourney />

      {/* SERVICES */}
      <section className="py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Our services" title="Everything your PEB needs on paper, before steel is cut" text="Hire us for one drawing set or the whole package." />
            <Link href="/services/" className="btn btn-line mb-12">All services</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Link key={s.slug} href={`/services/${s.slug}/`} className="rv group relative overflow-hidden rounded-[20px] border border-line bg-white p-6 transition-all hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_24px_40px_-24px_rgba(11,47,107,.4)]">
                <span className="absolute right-5 top-5 text-[13px] text-slate-300">0{i + 1}</span>
                <span className="grid size-13 place-items-center rounded-2xl bg-navy-50 text-navy transition-colors group-hover:bg-navy group-hover:text-white"><Icon name={s.icon} className="size-7" stroke={1.5} /></span>
                <h3 className="mt-5 text-[17.5px]">{s.title}</h3>
                <p className="mt-2 text-[14.5px]">{s.short}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[14px] font-medium text-navy opacity-0 transition-opacity group-hover:opacity-100">Learn more →</span>
                <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-brand transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="blueprint relative bg-paper py-24">
        <div className="wrap relative">
          <SectionHead eyebrow="What you receive" title="See the drawings before you hire us" text="Tap a drawing type to see what the sheet looks like and what is on it." />
          <DeliverablesShowcase />
        </div>
      </section>

      {/* TEKLA BAND */}
      <section className="relative flex min-h-[78vh] items-center overflow-hidden text-white">
        <div data-px="0.25" className="px absolute inset-x-0 -inset-y-[18%] bg-cover bg-center" style={{ backgroundImage: "url(/images/tekla-screen.webp)" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/60 to-navy-900/15" />
        <div className="wrap relative">
          <span className="eyebrow">Tekla Structures 3D modelling</span>
          <h2 className="mt-4 max-w-2xl text-[clamp(28px,4vw,50px)] leading-tight text-white">Every member, bolt and plate, checked in 3D before steel is cut.</h2>
          <p className="mt-4 max-w-xl text-[17px] text-white/85">We build the full model first. Clashes, missing members and wrong connections are caught on screen, not on site.</p>
          <Link href="/services/tekla-3d-modelling/" className="btn btn-brand mt-8">About 3D modelling</Link>
        </div>
        <div data-px="-0.18" className="px absolute bottom-[12%] right-[6vw] hidden max-w-[270px] rounded-2xl bg-white p-5 text-ink shadow-2xl md:block">
          <b className="block text-[15px] text-navy">Model → Drawings → Site</b>
          <span className="mt-1 block text-[13.5px]">Shop, connection and erection drawings come from one model, so they always match.</span>
        </div>
      </section>

      {/* BUILDING TYPES */}
      <section className="py-24">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead eyebrow="Building types" title="Sheds, halls and warehouses of every kind" />
            <Link href="/building-types/" className="btn btn-line mb-12">All building types</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {buildingTypes.slice(0, 4).map((b) => (
              <Link key={b.slug} href={`/building-types/#${b.slug}`} className="rv group rounded-[20px] border border-line bg-paper p-6 transition-all hover:-translate-y-1 hover:bg-navy hover:text-white">
                <BuildingShape shape={b.shape} className="h-24 w-full text-navy transition-colors group-hover:text-white" />
                <h3 className="mt-5 text-[17.5px] group-hover:text-white">{b.title}</h3>
                <p className="mt-2 text-[14.5px] group-hover:text-white/85">{b.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-paper py-24">
        <div className="wrap">
          <SectionHead eyebrow="How we work" title="From your brief to final drawings in six clear steps" />
          <div className="relative grid gap-6 md:grid-cols-3 lg:grid-cols-6">
            <div className="absolute left-[8%] right-[8%] top-[33px] hidden h-0.5 bg-[repeating-linear-gradient(90deg,var(--color-line)_0_10px,transparent_10px_18px)] lg:block" />
            {processSteps.map((p, i) => (
              <div key={p.title} className="rv group relative text-center">
                <div className="relative z-10 mx-auto mb-5 grid size-[68px] place-items-center rounded-full border-2 border-line bg-white text-xl font-medium text-navy transition-all group-hover:border-navy group-hover:bg-navy group-hover:text-white">{i + 1}</div>
                <h4 className="text-[16.5px]">{p.title}</h4>
                <p className="mt-2 text-[14px]">{p.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center"><Link href="/process/" className="btn btn-navy">See the full process</Link></div>
        </div>
      </section>

      {/* TOOLS */}
      <section className="py-24">
        <div className="wrap">
          <SectionHead eyebrow="Free tools" title="Plan your project before you call" />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              ["compass", "/drawing-finder/", "Which drawings do I need?", "Answer 4 quick questions and get the drawing set that fits your project."],
              ["list", "/resources/brief-checklist/", "Project brief checklist", "Everything to send for a fast, correct quote. Print it or save it as PDF."],
              ["book", "/resources/glossary/", "PEB glossary", "Purlin, haunch, girt, MTO… every PEB term in plain words."],
            ].map(([i, h, t, d]) => (
              <Link key={h} href={h} className="rv group flex flex-col rounded-[20px] border border-line p-7 transition-all hover:-translate-y-1 hover:border-brand hover:shadow-xl">
                <span className="grid size-12 place-items-center rounded-xl bg-brand-50 text-brand"><Icon name={i as "compass"} className="size-6" /></span>
                <h3 className="mt-5 text-[19px]">{t}</h3>
                <p className="mt-2 flex-1 text-[14.5px]">{d}</p>
                <span className="mt-5 text-[14px] font-medium text-navy group-hover:text-brand">Open →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-paper py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHead eyebrow="Questions" title="What clients ask us first" />
            <p className="-mt-6 text-[16px]">Still unsure? Ask us directly.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={waLink("Hello SR Consultancy, I have a question.")} target="_blank" rel="noopener" className="btn btn-brand">Ask on WhatsApp</a>
              <Link href="/faq/" className="btn btn-line">All questions</Link>
            </div>
          </div>
          <Faq items={faqs.slice(0, 5)} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
