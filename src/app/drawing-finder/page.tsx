import type { Metadata } from "next";
import { DrawingFinder } from "@/components/Interactive";
import { PageHero } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "PEB Drawing Finder: Which Drawings Do You Need?",
  description:
    "Answer four quick questions to identify the exact PEB drawing deliverables for your project: design support, GA, Tekla 3D model, shop, erection drawings, or MTO.",
  path: "/drawing-finder",
  keywords: [
    "PEB drawing finder",
    "which steel detailing drawings needed",
    "GA shop erection drawings tool",
  ],
});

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
