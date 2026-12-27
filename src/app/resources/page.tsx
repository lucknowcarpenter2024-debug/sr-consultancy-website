import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHero } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "PEB Engineering Resources & Free Detailing Tools",
  description:
    "Free PEB engineering tools and guides for global contractors and fabricators: drawing finder, project brief checklist, PEB glossary, PEB vs conventional steel, and FAQ.",
  path: "/resources",
  keywords: [
    "PEB engineering resources",
    "steel detailing tools",
    "PEB brief checklist",
  ],
});

const items = [
  { icon: "compass", href: "/drawing-finder/", t: "Which drawings do I need?", d: "Four questions, one suggested drawing set for your project.", tag: "Tool" },
  { icon: "list", href: "/resources/brief-checklist/", t: "Project brief checklist", d: "What to send for a fast, correct quote. Print it or save it as PDF.", tag: "Checklist" },
  { icon: "book", href: "/resources/glossary/", t: "PEB glossary", d: "Every PEB term in plain words, with search.", tag: "Guide" },
  { icon: "scale", href: "/resources/peb-vs-conventional/", t: "PEB vs conventional steel", d: "Side-by-side comparison to help you pick.", tag: "Guide" },
  { icon: "layers", href: "/how-a-peb-is-built/", t: "How a PEB is built", d: "Scroll and watch a building go up, stage by stage.", tag: "Interactive" },
  { icon: "chat", href: "/faq/", t: "Frequently asked questions", d: "Price, files, revisions, privacy and more.", tag: "FAQ" },
] as const;

export default function ResourcesPage() {
  return (
    <>
      <PageHero eyebrow="Resources" title="Free tools and plain-English guides" crumbs={[{ label: "Resources" }]}
        text="Whether you're pricing a tender or building your first PEB, start here." />
      <section className="py-24">
        <div className="wrap grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="rv group flex flex-col rounded-3xl border border-line p-7 transition-all hover:-translate-y-1 hover:border-navy hover:shadow-xl">
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-xl bg-navy-50 text-navy transition-colors group-hover:bg-brand group-hover:text-white"><Icon name={i.icon} /></span>
                <span className="rounded-full bg-brand-50 px-3 py-1 text-[12px] text-brand-600">{i.tag}</span>
              </div>
              <h2 className="mt-6 text-[20px]">{i.t}</h2>
              <p className="mt-2 flex-1 text-[15px]">{i.d}</p>
              <span className="mt-5 text-[14px] font-medium text-navy group-hover:text-brand">Open →</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
