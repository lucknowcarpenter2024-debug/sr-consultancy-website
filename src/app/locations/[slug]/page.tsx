import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { CtaBand, Faq, PageHero, SectionHead } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";
import { locations } from "@/lib/seo-global";
import { matrixServices } from "@/lib/seo-matrix";
import { site } from "@/lib/site";

export const generateStaticParams = () => locations.map((l) => ({ slug: l.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const loc = locations.find((l) => l.slug === slug);
  if (!loc) return {};
  return buildPageMetadata({
    title: loc.headline,
    description: loc.summary,
    path: `/locations/${loc.slug}`,
    keywords: [
      `PEB design ${loc.name}`,
      `Tekla steel detailing ${loc.name}`,
      `PEB shop drawings ${loc.name}`,
      loc.codes,
    ],
  });
}

export default async function LocationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const loc = locations.find((l) => l.slug === slug);
  if (!loc) notFound();

  const others = locations.filter((l) => l.slug !== loc.slug).slice(0, 6);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: loc.headline,
        description: loc.summary,
        provider: { "@type": "Organization", name: site.name, url: site.url },
        areaServed: loc.name,
        serviceType: "PEB Structural Design Support & Tekla Steel Detailing",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Global Markets", item: `${site.url}/locations/` },
          { "@type": "ListItem", position: 3, name: loc.name, item: `${site.url}/locations/${loc.slug}/` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: loc.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <PageHero
        eyebrow={`${loc.region} · ${loc.name}`}
        title={loc.headline}
        text={loc.summary}
        crumbs={[{ href: "/locations/", label: "Global Markets" }, { label: loc.name }]}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/contact/" className="btn btn-brand">Request a quote <Icon name="arrow" className="size-[18px]" stroke={2} /></Link>
          <Link href="/services/" className="btn btn-ghost">View all services</Link>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="wrap grid gap-10 lg:grid-cols-3">
          <div className="card p-7">
            <span className="eyebrow">Design Standards</span>
            <h2 className="mt-2 text-xl text-ink">Codes &amp; Units</h2>
            <dl className="mt-5 space-y-4 text-[15px]">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Codes Supported</dt>
                <dd className="mt-1 font-medium text-ink">{loc.codes}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Drawing Units</dt>
                <dd className="mt-1 font-medium text-ink">{loc.units}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Communication Window</dt>
                <dd className="mt-1 font-medium text-ink">{loc.timezoneOverlap}</dd>
              </div>
            </dl>
          </div>

          <div className="card p-7">
            <span className="eyebrow">Key Sectors</span>
            <h2 className="mt-2 text-xl text-ink">Structures We Detail in {loc.name}</h2>
            <ul className="mt-5 space-y-3 text-[15px] text-slate-700">
              {loc.industries.map((ind) => (
                <li key={ind} className="flex items-start gap-2.5">
                  <Icon name="check" className="mt-0.5 size-5 flex-none text-brand" stroke={2} />
                  <span>{ind}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-7">
            <span className="eyebrow">Deliverables</span>
            <h2 className="mt-2 text-xl text-ink">What You Receive</h2>
            <ul className="mt-5 space-y-3 text-[15px] text-slate-700">
              {loc.deliverables.map((del) => (
                <li key={del} className="flex items-start gap-2.5">
                  <Icon name="check" className="mt-0.5 size-5 flex-none text-brand" stroke={2} />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-navy-50/60 py-20">
        <div className="wrap max-w-4xl">
          <SectionHead eyebrow="FAQ" title={`Common Questions from ${loc.name} Clients`} />
          <Faq items={loc.faqs} />
        </div>
      </section>

      <section className="py-16">
        <div className="wrap space-y-12">
          <div>
            <SectionHead eyebrow="Specialized Services" title={`PEB & Detailing Services in ${loc.name}`} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {matrixServices.map((s) => (
                <Link key={s.key} href={`/peb/${s.key}-${loc.slug}/`} className="card flex items-center justify-between p-4 hover:border-brand">
                  <span className="text-sm font-medium text-ink">{s.shortName}</span>
                  <Icon name="arrow" className="size-4 text-brand" stroke={2} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <SectionHead eyebrow="Other Regions" title="More Global Markets We Support" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => (
                <Link key={o.slug} href={`/locations/${o.slug}/`} className="card flex items-center justify-between p-5 hover:border-brand">
                  <div>
                    <div className="text-xs text-slate-500">{o.region}</div>
                    <div className="font-medium text-ink">{o.name}</div>
                  </div>
                  <Icon name="arrow" className="size-4 text-brand" stroke={2} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title={`Starting a PEB project in ${loc.name}?`}
        text="Share your building dimensions, wind/seismic zone, or STAAD file for a clear scope, turnaround, and quote."
      />
    </>
  );
}
