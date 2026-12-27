import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DrawingSheet, type SheetKind } from "@/components/DrawingSheet";
import { Icon } from "@/components/Icon";
import { CtaBand, Faq, PageHero } from "@/components/ui";
import { getService, services } from "@/lib/services";
import { buildPageMetadata } from "@/lib/seo";
import { site, waLink } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return buildPageMetadata({
    title: s.title,
    description: s.intro.slice(0, 155),
    path: `/services/${s.slug}/`,
    keywords: [s.title, "PEB detailing service", "worldwide steel detailing"],
  });
}

const SHEET: Record<string, SheetKind> = {
  "peb-structural-design": "erection", "ga-drawings": "ga", "tekla-3d-modelling": "erection", "shop-fabrication-drawings": "shop",
  "connection-detailing": "shop", "erection-drawings": "erection", "mto-boq": "mto", "design-coordination": "anchor",
};
const IMG: Record<string, string> = {
  "tekla-3d-modelling": "/images/tekla-screen.webp", "peb-structural-design": "/images/laptop-model.webp", "mto-boq": "/images/laptop-model.webp",
};

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const idx = services.indexOf(s);
  const next = services[(idx + 1) % services.length];

  const schema = {
    "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.intro,
    provider: { "@type": "ProfessionalService", name: site.name, telephone: site.phone }, areaServed: "Worldwide",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero eyebrow={`Service 0${idx + 1}`} title={s.title} text={s.intro} image={IMG[s.slug]}
        crumbs={[{ href: "/services/", label: "Services" }, { label: s.title }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/contact/?need=${s.slug}`} className="btn btn-brand">Get a quote for this <Icon name="arrow" className="size-[18px]" stroke={2} /></Link>
          <a href={waLink(`Hello SR Consultancy, I need ${s.title}.`)} target="_blank" rel="noopener" className="btn btn-ghost">Ask on WhatsApp</a>
        </div>
      </PageHero>

      {/* Quick facts bar */}
      <div className="border-b border-line bg-white">
        <div className="wrap grid gap-px md:grid-cols-3">
          {[
            ["clock", "When you need it", s.stage],
            ["file", "You receive", s.formats.join(" · ")],
            ["coord", "Best for", s.who],
          ].map(([i, k, v]) => (
            <div key={k} className="flex gap-4 py-6 md:px-6 md:first:pl-0">
              <Icon name={i as "clock"} className="mt-0.5 size-6 flex-none text-brand" />
              <div><small className="block text-[12px] uppercase tracking-[.12em] text-slate-500">{k}</small><span className="text-[15px]">{v}</span></div>
            </div>
          ))}
        </div>
      </div>

      <section className="py-24">
        <div className="wrap grid gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="eyebrow">What you get</span>
            <h2 className="mt-3 text-[clamp(26px,3vw,36px)]">Deliverables</h2>
            <ul className="mt-7 grid gap-4">{s.gets.map((g) => <li key={g} className="tick rv text-[16px]">{g}</li>)}</ul>

            <div className="rv mt-14 rounded-3xl border border-line bg-paper p-7">
              <span className="eyebrow">What we need from you</span>
              <p className="mt-2 text-[14.5px]">Send what you have. We will ask for anything missing in one short list.</p>
              <ul className="mt-5 grid gap-3">
                {s.needs.map((n, i) => (
                  <li key={n} className="flex gap-3 text-[15px]"><span className="grid size-6 flex-none place-items-center rounded-full bg-navy text-[12px] text-white">{i + 1}</span>{n}</li>
                ))}
              </ul>
              <Link href="/resources/brief-checklist/" className="mt-6 inline-block text-[14px] font-medium text-navy hover:text-brand">Full brief checklist →</Link>
            </div>
          </div>
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="rv relative">
              <div className="absolute -inset-4 rotate-2 rounded-3xl bg-navy/5" />
              <DrawingSheet kind={SHEET[s.slug]} className="relative" />
            </div>
            <p className="mt-4 text-[13px] text-slate-500">Example sheet. Your drawings follow your project and title block.</p>
            <div className="mt-8 rounded-3xl bg-navy p-7 text-white">
              <h3 className="text-[20px] text-white">Need this for a project?</h3>
              <p className="mt-2 text-[14.5px] text-white/85">Send the building size and location. We reply with scope, timeline and price.</p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link href={`/contact/?need=${s.slug}`} className="btn btn-brand">Get a quote</Link>
                <a href={site.phoneHref} className="btn btn-ghost">Call {site.phone}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <span className="eyebrow">Questions</span>
            <h2 className="mt-3 text-[clamp(26px,3vw,36px)]">About {s.title.toLowerCase()}</h2>
          </div>
          <Faq items={s.faqs} />
        </div>
      </section>

      <section className="py-20">
        <div className="wrap">
          <h2 className="text-[24px]">Often taken together</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[...s.related.map((r) => services.find((x) => x.slug === r)!), next].filter((v, i, a) => a.indexOf(v) === i).slice(0, 3).map((r) => (
              <Link key={r.slug} href={`/services/${r.slug}/`} className="group flex items-start gap-4 rounded-2xl border border-line p-5 transition-all hover:border-navy hover:shadow-lg">
                <span className="grid size-12 flex-none place-items-center rounded-xl bg-navy-50 text-navy"><Icon name={r.icon} /></span>
                <span><b className="block text-[16px] group-hover:text-navy">{r.title}</b><span className="mt-1 block text-[14px]">{r.short}</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
