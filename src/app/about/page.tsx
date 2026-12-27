import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CtaBand, PageHero, SectionHead } from "@/components/ui";
import { buildPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "About SR Consultancy — Global PEB Design & Detailing Partner",
  description:
    "SR Consultancy provides PEB design and Tekla steel detailing support for manufacturers, contractors, fabricators and engineering teams worldwide.",
  path: "/about/",
  image: "/images/tekla-screen.webp",
});

const values = [
  { icon: "check", t: "Right the first time", d: "We check our drawings before they leave, because a mistake on paper costs far less than one on site." },
  { icon: "chat", t: "Easy to talk to", d: "Call, WhatsApp or email. Simple answers, no jargon unless you want it." },
  { icon: "clock", t: "Your schedule matters", d: "We plan drawings around your foundation, factory and site dates." },
  { icon: "shield", t: "Trust", d: "Your designs and client details stay private." },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="A PEB design partner that works like part of your team" crumbs={[{ label: "About" }]} image="/images/tekla-screen.webp" />

      <section className="py-24">
        <div className="wrap grid items-center gap-14 lg:grid-cols-2">
          <div className="rv relative aspect-square overflow-hidden rounded-3xl">
            <Image data-px="0.06" src="/images/laptop-model.webp" alt="3D steel frame model on a laptop beside drawings and a safety helmet" fill sizes="(min-width:1024px) 50vw, 100vw" className="px scale-110 object-cover" />
            <div className="absolute bottom-5 left-5 rounded-2xl bg-white p-3 shadow-xl">
              <Image src="/images/logo.webp" alt={site.name} width={96} height={96} />
            </div>
          </div>
          <div className="rv">
            <span className="eyebrow">Who we are</span>
            <h2 className="mt-3 text-[clamp(28px,3.2vw,40px)] leading-tight">{site.name}: {site.tagline}</h2>
            <p className="mt-5 text-[16.5px]">
              {site.name} is a PEB design and detailing support team based in Lucknow, Uttar Pradesh. We help PEB manufacturers, contractors, fabricators and construction companies turn building ideas into clear, buildable drawings.
            </p>
            <p className="mt-4 text-[16.5px]">
              We work only on steel structures: structural design support, GA and anchor bolt drawings, Tekla Structures 3D models, shop, connection and erection drawings, and material take-offs. That focus means we know what your workshop and your site crew need on every sheet.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/services/" className="btn btn-navy">Our services</Link>
              <Link href="/contact/" className="btn btn-line">Talk to us</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="wrap">
          <SectionHead eyebrow="What we stand for" title="Quality-driven engineering, every sheet" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.t} className="rv rounded-[20px] border border-line bg-white p-6">
                <span className="grid size-12 place-items-center rounded-xl bg-brand text-white"><Icon name={v.icon} /></span>
                <h3 className="mt-5 text-[18px]">{v.t}</h3>
                <p className="mt-2 text-[14.5px]">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative flex min-h-[60vh] items-center overflow-hidden text-white">
        <div data-px="0.25" className="px absolute inset-x-0 -inset-y-[18%] bg-cover bg-center" style={{ backgroundImage: "url(/images/steel-frame-site.webp)" }} />
        <div className="absolute inset-0 bg-navy-900/80" />
        <div className="wrap relative text-center">
          <p className="mx-auto max-w-3xl text-[clamp(24px,3.4vw,42px)] font-medium leading-snug text-white">
            &ldquo;Your Project. Our Design Expertise. <span className="text-brand">Stronger Structures.</span>&rdquo;
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
