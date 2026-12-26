import Link from "next/link";
import { site, waLink } from "@/lib/site";
import { Icon } from "./Icon";

export function PageHero({
  eyebrow, title, text, image = "/images/steel-frame-site.webp", crumbs = [], children,
}: {
  eyebrow: string; title: React.ReactNode; text?: string; image?: string;
  crumbs?: { href?: string; label: string }[]; children?: React.ReactNode;
}) {
  return (
    <section className="relative flex min-h-[64vh] items-end overflow-hidden bg-navy-900 text-white">
      <div data-px="0.3" className="px absolute inset-x-0 -inset-y-[15%] bg-cover bg-center" style={{ backgroundImage: `url(${image})` }} />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy/85 to-navy/40" />
      <div data-px="0.12" className="px blueprint-dark absolute inset-x-0 -inset-y-[20%]" />
      <div className="wrap relative pb-16 pt-36 md:pb-20">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-[13px] text-white/70">
            <Link href="/" className="hover:text-white">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-2">
                <span className="text-brand">/</span>
                {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span className="text-white">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-4 max-w-3xl text-[clamp(32px,4.6vw,56px)] leading-[1.12] tracking-tight text-white">{title}</h1>
        {text && <p className="mt-5 max-w-2xl text-[17px] text-white/85">{text}</p>}
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, text, light = false, center = false }: { eyebrow: string; title: React.ReactNode; text?: string; light?: boolean; center?: boolean }) {
  return (
    <div className={`rv mb-12 max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <span className={`eyebrow ${center ? "justify-center" : ""}`}>{eyebrow}</span>
      <h2 className={`mt-3.5 text-[clamp(28px,3.4vw,42px)] leading-tight ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      {text && <p className={`mt-4 text-[17px] ${light ? "text-white/85" : "text-ink"}`}>{text}</p>}
    </div>
  );
}

export function CtaBand({ title = "Let's Build Something Stronger Together!", text = "Tell us about your building. We reply with the drawings you need, a timeline and a clear price." }: { title?: string; text?: string }) {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white">
      <div data-px="0.2" className="px absolute inset-x-0 -inset-y-[30%] bg-cover bg-center opacity-25" style={{ backgroundImage: "url(/images/laptop-model.webp)" }} />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 to-navy/70" />
      <div className="wrap relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-2xl">
          <span className="eyebrow">Your partner in steel</span>
          <h2 className="mt-3 text-[clamp(26px,3.4vw,42px)] leading-tight text-white">{title}</h2>
          <p className="mt-3 text-white/85">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact/" className="btn btn-brand">Get a quote <Icon name="arrow" className="size-[18px]" stroke={2} /></Link>
          <a href={waLink("Hello SR Consultancy, I have a PEB project.")} target="_blank" rel="noopener" className="btn btn-ghost">WhatsApp us</a>
        </div>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {items.map((f) => (
        <details key={f.q} className="group px-6">
          <summary className="flex items-center justify-between gap-6 py-5 text-[16.5px] font-medium text-ink">
            {f.q}
            <span className="faq-plus grid size-8 flex-none place-items-center rounded-full bg-navy-50 text-navy transition-transform"><Icon name="plus" className="size-4" stroke={2} /></span>
          </summary>
          <p className="pb-5 pr-12 text-[15.5px]">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function ContactLines({ dark = true }: { dark?: boolean }) {
  const items = [
    { icon: "phone", label: "Call us", value: site.phone, href: site.phoneHref },
    { icon: "mail", label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: "chat", label: "WhatsApp", value: "Chat with us", href: waLink("Hello SR Consultancy") },
    { icon: "pin", label: "Based in", value: site.city },
  ] as const;
  return (
    <div className="grid gap-3">
      {items.map((it) => {
        const inner = (
          <>
            <span className="grid size-11 flex-none place-items-center rounded-xl bg-brand text-white"><Icon name={it.icon} className="size-5" /></span>
            <span className="min-w-0">
              <small className={`block text-xs ${dark ? "text-white/65" : "text-slate-500"}`}>{it.label}</small>
              <b className="block break-all text-[15.5px]">{it.value}</b>
            </span>
          </>
        );
        const cls = `flex items-center gap-4 rounded-2xl p-3.5 transition-colors ${dark ? "bg-white/[.07] hover:bg-white/[.14]" : "bg-navy-50 hover:bg-navy-100"}`;
        return "href" in it ? (
          <a key={it.label} href={it.href} target={it.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className={cls}>{inner}</a>
        ) : (
          <div key={it.label} className={cls}>{inner}</div>
        );
      })}
    </div>
  );
}
