import type { Metadata } from "next";
import { DrawingFinder } from "@/components/Interactive";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Which PEB Drawings Do I Need?",
  description: "Answer four quick questions and get the PEB drawing set that fits your project: design support, GA, Tekla model, shop, erection drawings or MTO.",
};

export default function FinderPage() {
  return (
    <>
      <PageHero eyebrow="Drawing finder" title="Which drawings do I need?" crumbs={[{ href: "/resources/", label: "Resources" }, { label: "Drawing finder" }]}
        text="Four quick questions. At the end you get a suggested drawing set and can ask for a quote with it already filled in." />
      <section className="blueprint bg-paper py-20">
        <div className="wrap max-w-4xl">
          <DrawingFinder />
        </div>
      </section>
    </>
  );
}
