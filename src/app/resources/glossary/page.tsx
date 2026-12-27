import type { Metadata } from "next";
import { GlossarySearch } from "@/components/Interactive";
import { CtaBand, PageHero } from "@/components/ui";
import { glossary } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "PEB Glossary: Pre-Engineered Building Terms Explained",
  description:
    "Purlin, girt, haunch, anchor bolt plan, MTO, BOQ, GA drawing, and Tekla steel detailing terminology explained clearly for engineers and project owners worldwide.",
  path: "/resources/glossary",
  keywords: [
    "PEB glossary",
    "steel detailing terminology",
    "purlin girt haunch MTO BOQ",
  ],
});

export default function GlossaryPage() {
  const schema = {
    "@context": "https://schema.org", "@type": "DefinedTermSet", name: "PEB glossary",
    hasDefinedTerm: glossary.map((g) => ({ "@type": "DefinedTerm", name: g.term, description: g.def })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero eyebrow="PEB glossary" title="PEB words, in plain English" crumbs={[{ href: "/resources/", label: "Resources" }, { label: "Glossary" }]}
        text={`${glossary.length} terms you'll hear on every pre-engineered building project.`} />
      <section className="bg-paper py-20">
        <div className="wrap"><GlossarySearch /></div>
      </section>
      <CtaBand />
    </>
  );
}
