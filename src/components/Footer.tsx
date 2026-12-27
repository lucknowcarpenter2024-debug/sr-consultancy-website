import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/services";
import { site, waLink } from "@/lib/site";
import { Icon } from "./Icon";

export function Footer() {
  return (
    <footer className="bg-navy-950 pb-28 pt-16 text-white/80 md:pb-10">
      <div className="wrap grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Image src="/images/logo.webp" alt={`${site.name}, ${site.tagline}`} width={170} height={170} className="rounded-2xl bg-white p-2" />
          <p className="mt-5 max-w-xs text-[14.5px]">PEB design and detailing support for manufacturers, contractors, fabricators and construction companies.</p>
        </div>
        <div>
          <h4 className="mb-4 text-white">Services</h4>
          <ul className="grid gap-2.5 text-[14.5px]">
            {services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}/`} className="hover:text-brand">{s.title}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-white">Explore &amp; Global</h4>
          <ul className="grid gap-2.5 text-[14.5px]">
            {[
              ["/locations/", "Global Markets"], ["/solutions/", "PEB Solutions"], ["/blog/", "Engineering Blog"],
              ["/locations/usa/", "PEB Detailing USA"], ["/locations/uae/", "PEB Design UAE"],
              ["/locations/saudi-arabia/", "PEB Design Saudi Arabia"], ["/locations/uk/", "Steel Detailing UK"],
              ["/locations/australia/", "PEB Detailing Australia"], ["/how-a-peb-is-built/", "How a PEB is built"],
              ["/building-types/", "Building types"], ["/process/", "Our process"],
              ["/drawing-finder/", "Which drawings do I need?"], ["/resources/glossary/", "PEB glossary"],
              ["/faq/", "FAQ"], ["/about/", "About us"],
            ].map(([h, l]) => <li key={h}><Link href={h} className="hover:text-brand">{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-white">Contact</h4>
          <ul className="grid gap-3 text-[14.5px]">
            <li><a href={site.phoneHref} className="flex items-center gap-2.5 hover:text-brand"><Icon name="phone" className="size-4" />{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className="flex items-center gap-2.5 break-all hover:text-brand"><Icon name="mail" className="size-4 flex-none" />{site.email}</a></li>
            <li><a href={waLink()} target="_blank" rel="noopener" className="flex items-center gap-2.5 hover:text-brand"><Icon name="chat" className="size-4" />WhatsApp</a></li>
            <li className="flex items-center gap-2.5"><Icon name="pin" className="size-4" />{site.city}</li>
          </ul>
        </div>
      </div>
      <div className="wrap mt-12 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-white/10 pt-6 text-xs text-white/45">
        {site.hashtags.map((h) => <span key={h}>{h}</span>)}
      </div>
      <div className="wrap mt-5 flex flex-wrap justify-between gap-3 text-[13px] text-white/50">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <a href="#top" className="hover:text-white">Back to top ↑</a>
      </div>
    </footer>
  );
}

export function FloatingContact() {
  return (
    <>
      <a href={waLink("Hello SR Consultancy")} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 hidden size-14 place-items-center rounded-full bg-[#25D366] shadow-xl transition-transform hover:scale-110 md:grid">
        <svg viewBox="0 0 24 24" className="size-7 fill-white"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zM12 0a12 12 0 0 0-10.3 18L0 24l6.2-1.6A12 12 0 1 0 12 0z" /></svg>
      </a>
      {/* Phone: a thumb-reach action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-line bg-white/95 p-2.5 backdrop-blur md:hidden">
        <a href={site.phoneHref} className="flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-xs text-navy"><Icon name="phone" className="size-5" />Call</a>
        <a href={waLink("Hello SR Consultancy")} target="_blank" rel="noopener" className="flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-xs text-navy"><Icon name="chat" className="size-5" />WhatsApp</a>
        <Link href="/contact/" className="flex flex-col items-center justify-center rounded-xl bg-brand py-1.5 text-[13px] font-medium text-white">Get a quote</Link>
      </div>
    </>
  );
}
