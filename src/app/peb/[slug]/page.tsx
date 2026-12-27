import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { CtaBand, Faq, PageHero, SectionHead } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";
import { matrixEntries, matrixServices } from "@/lib/seo-matrix";
import { locations } from "@/lib/seo-global";
import { site } from "@/lib/site";

export const generateStaticParams = () => matrixEntries.map((m) => ({ slug: m.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const entry = matrixEntries.find((m) => m.slug === slug);
  if (!entry) return {};
  return buildPageMetadata({
    title: entry.title,
    description: entry.description,
    path: `/peb/${entry.slug}`,
    keywords: [
      entry.title,
      `${entry.service.shortName} ${entry.location.name}`,
      entry.location.codes,
      "PEB design",
      "Tekla steel detailing",
    ],
  });
}

export default async function PebMatrixPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = matrixEntries.find((m) => m.slug === slug);
  if (!entry) notFound();

  const { service, location } = entry;
  const otherServicesInLocation = matrixServices.filter((s) => s.key !== service.key);
  const otherLocationsForService = locations.filter((l) => l.slug !== location.slug).slice(0, 6);

  const faqs = [
    {
      q: `Which design codes and units do you follow for ${service.shortName} in ${location.name}?`,
      a: `We align deliverables with ${location.codes} and prepare drawings in ${location.units}.`,
    },
    {
      q: `How do you coordinate with our team in ${location.name}?`,
      a: `We maintain ${location.timezoneOverlap} via email, WhatsApp, and video calls, with clear revision tracking.`,
    },
    ...location.faqs.slice(0, 1),
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: entry.title,
        description: entry.description,
        provider: { "@type": "Organization", name: site.name, url: site.url },
        areaServed: location.name,
        serviceType: service.name,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: location.name, item: `${site.url}/locations/${location.slug}/` },
          { "@type": "ListItem", position: 3, name: service.shortName, item: `${site.url}/peb/${entry.slug}/` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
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
        eyebrow={`${location.region} · ${location.name}`}
        title={entry.title}
        text={entry.description}
        crumbs={[
          { href: "/locations/", label: "Global Markets" },
          { href: `/locations/${location.slug}/`, label: location.name },
          { label: service.shortName },
        ]}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/contact/" className="btn btn-brand">Get a quote <Icon name="arrow" className="size-[18px]" stroke={2} /></Link>
          <Link href={`/locations/${location.slug}/`} className="btn btn-ghost">All {location.name} services</Link>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div className="card p-7">
            <span className="eyebrow">Scope &amp; Deliverables</span>
            <h2 className="mt-2 text-2xl text-ink">What You Receive</h2>
            <ul className="mt-5 space-y-3.5 text-[15.5px] text-slate-700">
              {service.deliverables.map((d) => (
                <li key={d} className="flex items-start gap-2.5">
                  <Icon name="check" className="mt-0.5 size-5 flex-none text-brand" stroke={2} />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
              {service.formats.map((f) => (
                <span key={f} className="rounded-full bg-navy-50 px-3 py-1 text-xs font-medium text-navy">{f}</span>
              ))}
            </div>
          </div>

          <div className="card p-7">
            <span className="eyebrow">Regional Alignment</span>
            <h2 className="mt-2 text-2xl text-ink">{location.name} Engineering Standards</h2>
            <dl className="mt-5 space-y-4 text-[15px]">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Design Codes</dt>
                <dd className="mt-1 font-medium text-ink">{location.codes}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Measurement Units</dt>
                <dd className="mt-1 font-medium text-ink">{location.units}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Timezone Overlap</dt>
                <dd className="mt-1 font-medium text-ink">{location.timezoneOverlap}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">Typical Industries</dt>
                <dd className="mt-1 text-slate-700">{location.industries.join(" · ")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-navy-50/60 py-20">
        <div className="wrap max-w-4xl">
          <SectionHead eyebrow="FAQ" title={`${service.shortName} in ${location.name}`} />
          <Faq items={faqs} />
        </div>
      </section>

      <section className="py-16">
        <div className="wrap space-y-12">
          <div>
            <SectionHead eyebrow={`More in ${location.name}`} title={`Other PEB Services in ${location.name}`} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherServicesInLocation.map((s) => (
                <Link key={s.key} href={`/peb/${s.key}-${location.slug}/`} className="card flex items-center justify-between p-4 hover:border-brand">
                  <span className="text-sm font-medium text-ink">{s.shortName}</span>
                  <Icon name="arrow" className="size-4 text-brand" stroke={2} />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <SectionHead eyebrow="Global Delivery" title={`${service.shortName} in Other Markets`} />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherLocationsForService.map((l) => (
                <Link key={l.slug} href={`/peb/${service.key}-${l.slug}/`} className="card flex items-center justify-between p-4 hover:border-brand">
                  <span className="text-sm font-medium text-ink">{service.shortName} in {l.name}</span>
                  <Icon name="arrow" className="size-4 text-brand" stroke={2} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title={`Need ${service.shortName} for a project in ${location.name}?`}
        text="Send your project dimensions, sketches, or STAAD model for a fast quote and delivery schedule."
      />
    </>
  );
}
