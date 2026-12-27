import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { CtaBand, Faq, PageHero, SectionHead } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";
import { solutions } from "@/lib/seo-global";
import { site } from "@/lib/site";

export const generateStaticParams = () => solutions.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const sol = solutions.find((s) => s.slug === slug);
  if (!sol) return {};
  return buildPageMetadata({
    title: sol.title,
    description: sol.summary,
    path: `/solutions/${sol.slug}`,
    keywords: [sol.title, sol.shortTitle, "PEB design", "Tekla steel detailing", "fabrication drawings"],
  });
}

export default async function SolutionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sol = solutions.find((s) => s.slug === slug);
  if (!sol) notFound();

  const others = solutions.filter((s) => s.slug !== sol.slug).slice(0, 6);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: sol.title,
        description: sol.summary,
        provider: { "@type": "Organization", name: site.name, url: site.url },
        areaServed: "Worldwide",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Solutions", item: `${site.url}/solutions/` },
          { "@type": "ListItem", position: 3, name: sol.shortTitle, item: `${site.url}/solutions/${sol.slug}/` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: sol.faqs.map((f) => ({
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
        eyebrow="PEB engineering solution"
        title={sol.title}
        text={sol.summary}
        crumbs={[{ href: "/solutions/", label: "Solutions" }, { label: sol.shortTitle }]}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/contact/" className="btn btn-brand">Get a quote <Icon name="arrow" className="size-[18px]" stroke={2} /></Link>
          <Link href="/drawing-finder/" className="btn btn-ghost">Which drawings do I need?</Link>
        </div>
      </PageHero>

      <section className="py-20">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div className="card p-7">
            <span className="eyebrow">Engineering Focus</span>
            <h2 className="mt-2 text-2xl text-ink">What We Check &amp; Detail</h2>
            <ul className="mt-5 space-y-3.5 text-[15.5px] text-slate-700">
              {sol.keySpecs.map((sp) => (
                <li key={sp} className="flex items-start gap-2.5">
                  <Icon name="check" className="mt-0.5 size-5 flex-none text-brand" stroke={2} />
                  <span>{sp}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-7">
            <span className="eyebrow">Output Package</span>
            <h2 className="mt-2 text-2xl text-ink">Deliverables &amp; File Formats</h2>
            <ul className="mt-5 space-y-3.5 text-[15.5px] text-slate-700">
              {sol.deliverables.map((del) => (
                <li key={del} className="flex items-start gap-2.5">
                  <Icon name="check" className="mt-0.5 size-5 flex-none text-brand" stroke={2} />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
              {sol.formats.map((fmt) => (
                <span key={fmt} className="rounded-full bg-navy-50 px-3 py-1 text-xs font-medium text-navy">{fmt}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-50/60 py-20">
        <div className="wrap max-w-4xl">
          <SectionHead eyebrow="FAQ" title={`${sol.shortTitle} Questions`} />
          <Faq items={sol.faqs} />
        </div>
      </section>

      <section className="py-16">
        <div className="wrap">
          <SectionHead eyebrow="More Solutions" title="Other PEB Structures We Detail" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/solutions/${o.slug}/`} className="card flex items-center justify-between p-5 hover:border-brand">
                <span className="font-medium text-ink">{o.shortTitle}</span>
                <Icon name="arrow" className="size-4 text-brand" stroke={2} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
