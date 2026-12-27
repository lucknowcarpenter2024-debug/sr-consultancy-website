import type { Metadata } from "next";
import { CtaBand, Faq, PageHero } from "@/components/ui";
import { faqs } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";

export const metadata: Metadata = buildPageMetadata({
  title: "FAQ: Global PEB Design & Tekla Detailing",
  description:
    "Answers about international PEB detailing quotes, Tekla & STAAD software, IFC/DWG/DXF/NC file formats, revisions, NDA privacy, and working with SR Consultancy.",
  path: "/faq",
  keywords: [
    "PEB detailing FAQ",
    "Tekla deliverables format IFC NC",
    "outsource steel detailing FAQ",
  ],
});

export default function FaqPage() {
  const serviceFaqs = services.flatMap((s) => s.faqs);
  const all = [...faqs, ...serviceFaqs];
  const schema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: all.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageHero eyebrow="FAQ" title="Questions we hear every week" crumbs={[{ label: "FAQ" }]} />
      <section className="bg-paper py-20">
        <div className="wrap grid max-w-4xl gap-14">
          <div>
            <h2 className="mb-5 text-[24px]">Working with us</h2>
            <Faq items={faqs} />
          </div>
          <div>
            <h2 className="mb-5 text-[24px]">About our services</h2>
            <Faq items={serviceFaqs} />
          </div>
        </div>
      </section>
      <CtaBand title="Still have a question?" text="Call or WhatsApp us. A real person answers." />
    </>
  );
}
