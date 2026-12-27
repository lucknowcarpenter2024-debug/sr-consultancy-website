import type { Metadata } from "next";
import Link from "next/link";
import { QuoteWizard } from "@/components/Interactive";
import { ContactLines, PageHero } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Get a PEB Detailing Quote Worldwide",
  description:
    "Request a quote for global PEB structural design support and Tekla steel detailing. Call or WhatsApp +91 94521 57274, or email srconsultance01@gmail.com.",
  path: "/contact",
  keywords: [
    "PEB detailing quote",
    "hire Tekla steel detailer",
    "outsource PEB engineering",
    "SR Consultancy contact",
  ],
});

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Get a quote in four short steps" crumbs={[{ label: "Contact" }]}
        text="Tell us about your building. We reply with the drawings you need, a timeline and a clear price." />
      <section className="bg-paper py-20">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[1fr_1.6fr]">
          <aside className="grid gap-5 lg:sticky lg:top-28">
            <div className="rounded-3xl bg-navy p-7 text-white">
              <h2 className="text-[22px] text-white">Prefer to talk?</h2>
              <p className="mb-5 mt-1.5 text-[14.5px] text-white/80">Call or WhatsApp. Send sketches or photos of drawings straight from your phone.</p>
              <ContactLines />
            </div>
            <div className="rounded-3xl border border-line bg-white p-6">
              <h3 className="text-[17px]">What happens next</h3>
              <ol className="mt-4 grid gap-3 text-[14.5px]">
                {["We read your brief and ask anything missing, in one list", "You get a written scope, timeline and price", "Once you agree, we start with the anchor bolt plan"].map((t, i) => (
                  <li key={t} className="flex gap-3"><span className="grid size-6 flex-none place-items-center rounded-full bg-brand text-[12px] text-white">{i + 1}</span>{t}</li>
                ))}
              </ol>
              <Link href="/resources/brief-checklist/" className="mt-5 inline-block text-[14px] font-medium text-navy hover:text-brand">See the brief checklist →</Link>
            </div>
          </aside>
          <QuoteWizard />
        </div>
      </section>
    </>
  );
}
