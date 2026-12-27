import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";
import { locations } from "@/lib/seo-global";

export const metadata: Metadata = buildPageMetadata({
  title: "Global PEB Design & Tekla Detailing Locations We Serve",
  description:
    "Worldwide PEB structural design support and Tekla steel detailing outsourcing for USA, UAE, Saudi Arabia, UK, Australia, Canada, Singapore, Europe, and India.",
  path: "/locations",
  keywords: [
    "global PEB detailing",
    "PEB design USA UAE Saudi UK Australia",
    "offshore Tekla steel detailing",
  ],
});

const regions = ["North America", "Middle East", "Europe", "Asia-Pacific", "Africa", "India"] as const;

export default function LocationsIndexPage() {
  return (
    <>
      <PageHero
        eyebrow="Global engineering delivery"
        title={<>PEB design &amp; detailing for <span className="text-brand">every market</span></>}
        text="We support steel fabricators, PEB manufacturers, and EPC contractors worldwide—aligned with AISC, MBMA, Eurocode 3, BS, AS 4100, and IS 800 standards."
        crumbs={[{ label: "Global Markets" }]}
      />

      <section className="py-20">
        <div className="wrap space-y-16">
          {regions.map((region) => {
            const list = locations.filter((l) => l.region === region);
            if (!list.length) return null;
            return (
              <div key={region}>
                <SectionHead eyebrow={region} title={`PEB & Steel Detailing in ${region}`} />
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {list.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}/`}
                      className="card group flex flex-col justify-between p-6"
                    >
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wider text-brand">{loc.codes}</div>
                        <h3 className="mt-2 text-xl text-ink group-hover:text-brand">{loc.name}</h3>
                        <p className="mt-2.5 text-[14.5px] leading-relaxed text-slate-600">{loc.summary}</p>
                      </div>
                      <div className="mt-5 flex items-center gap-2 text-[14px] font-medium text-navy group-hover:text-brand">
                        Explore {loc.name} services <Icon name="arrow" className="size-4" stroke={2} />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <CtaBand
        title="Need an offshore PEB & Tekla detailing partner?"
        text="Send your project brief, sketches, or STAAD model. We work in both Imperial and Metric units across global timezones."
      />
    </>
  );
}
