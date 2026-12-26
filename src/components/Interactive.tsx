"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { audiences, glossary } from "@/lib/content";
import { services } from "@/lib/services";
import { site, waLink } from "@/lib/site";
import { DrawingSheet, type SheetKind } from "./DrawingSheet";
import { Icon } from "./Icon";

/* ---------------- "I am a…" tabs ---------------- */
export function AudienceTabs() {
  const [k, setK] = useState(0);
  const a = audiences[k];
  return (
    <div>
      <div role="tablist" className="flex flex-wrap gap-2">
        {audiences.map((x, i) => (
          <button key={x.key} role="tab" aria-selected={i === k} onClick={() => setK(i)}
            className={`rounded-full border px-5 py-2.5 text-[14.5px] transition-all ${i === k ? "border-brand bg-brand text-white" : "border-white/25 text-white/85 hover:border-white/60"}`}>
            {x.label}
          </button>
        ))}
      </div>
      <div key={a.key} className="mt-8 grid animate-[fadeUp_.5s_ease] gap-6 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <h3 className="text-[clamp(22px,2.4vw,30px)] leading-snug text-white">{a.headline}</h3>
          <Link href={a.cta} className="btn btn-brand mt-6">See how we help <Icon name="arrow" className="size-[18px]" stroke={2} /></Link>
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/[.04] p-6">
          <p className="mb-3 text-xs font-medium uppercase tracking-[.14em] text-white/60">What slows you down</p>
          <ul className="grid gap-3">{a.pains.map((p) => <li key={p} className="flex gap-3 text-[15px] text-white/85"><span className="mt-2 size-1.5 flex-none rounded-full bg-white/50" />{p}</li>)}</ul>
        </div>
        <div className="rounded-2xl border border-brand/50 bg-brand/10 p-6">
          <p className="mb-3 text-xs font-medium uppercase tracking-[.14em] text-brand">What we do for you</p>
          <ul className="grid gap-3">{a.help.map((p) => <li key={p} className="tick text-[15px] text-white">{p}</li>)}</ul>
        </div>
      </div>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

/* ---------------- Deliverables showcase ---------------- */
const SHEETS: { kind: SheetKind; label: string; text: string; service: string }[] = [
  { kind: "ga", label: "GA drawing", text: "The whole building on one set: grids, columns, elevations and sections, ready for client approval.", service: "ga-drawings" },
  { kind: "anchor", label: "Anchor bolt plan", text: "Exact bolt positions, sizes and projections. Sent first so foundations can start while steel is made.", service: "ga-drawings" },
  { kind: "shop", label: "Shop drawing", text: "Every size, hole, plate and weld for one member, so the workshop can cut and weld without asking.", service: "shop-fabrication-drawings" },
  { kind: "erection", label: "Erection drawing", text: "Part marks on every member and the bolt list for every joint, so the crew knows what goes where.", service: "erection-drawings" },
  { kind: "mto", label: "MTO / BOQ", text: "Steel, plates, bolts and sheeting quantities from the model, for buying and pricing.", service: "mto-boq" },
];

export function DeliverablesShowcase() {
  const [k, setK] = useState(0);
  const s = SHEETS[k];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.5fr]">
      <div>
        <div className="grid gap-2">
          {SHEETS.map((x, i) => (
            <button key={x.kind} onClick={() => setK(i)}
              className={`group flex items-start gap-4 rounded-2xl border p-4 text-left transition-all ${i === k ? "border-navy bg-white shadow-lg" : "border-transparent hover:bg-white/70"}`}>
              <span className={`grid size-9 flex-none place-items-center rounded-lg text-sm font-medium ${i === k ? "bg-brand text-white" : "bg-navy-100 text-navy"}`}>{String(i + 1).padStart(2, "0")}</span>
              <span>
                <b className="block text-[16px] text-ink">{x.label}</b>
                <span className={`block overflow-hidden text-[14px] transition-all ${i === k ? "mt-1 max-h-24" : "max-h-0"}`}>{x.text}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="relative">
        <div className="absolute -inset-4 -rotate-2 rounded-3xl bg-navy/5" />
        <DrawingSheet key={s.kind} kind={s.kind} className="relative animate-[fadeUp_.45s_ease]" />
        <div className="relative mt-4 flex flex-wrap items-center justify-between gap-3 text-[13px] text-slate-500">
          <span>Example sheet in our title block. Real sheets follow your style.</span>
          <Link href={`/services/${s.service}/`} className="font-medium text-navy hover:text-brand">About this service →</Link>
        </div>
      </div>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

/* ---------------- Drawing finder ---------------- */
type Q = { id: string; q: string; opts: { v: string; label: string; hint?: string }[] };
const QUESTIONS: Q[] = [
  { id: "stage", q: "Where is your project right now?", opts: [
    { v: "tender", label: "Tender or enquiry", hint: "Pricing the job" },
    { v: "design", label: "Order won, design not done", hint: "Need the frame worked out" },
    { v: "designed", label: "Design done, need drawings", hint: "Ready to detail" },
    { v: "site", label: "Fabrication or site has started", hint: "Need help mid-way" },
  ] },
  { id: "who", q: "Who will use the drawings most?", opts: [
    { v: "client", label: "My client, for approval" },
    { v: "workshop", label: "Our workshop" },
    { v: "site", label: "The site / erection crew" },
    { v: "all", label: "All of them" },
  ] },
  { id: "extra", q: "Does the building have any of these?", opts: [
    { v: "crane", label: "EOT crane" },
    { v: "mezz", label: "Mezzanine or office floor" },
    { v: "multi", label: "Multi-span / very wide" },
    { v: "none", label: "None, a simple shed" },
  ] },
  { id: "qty", q: "Do you need steel quantities?", opts: [
    { v: "yes", label: "Yes, for buying or pricing" },
    { v: "no", label: "No, we have them" },
  ] },
];

export function DrawingFinder() {
  const [ans, setAns] = useState<Record<string, string>>({});
  const step = QUESTIONS.findIndex((q) => !ans[q.id]);
  const done = step === -1;

  const result = useMemo(() => {
    if (!done) return [];
    const r = new Map<string, string>();
    const add = (slug: string, why: string) => { if (!r.has(slug)) r.set(slug, why); };
    if (ans.stage === "tender") { add("mto-boq", "Quick quantities to price the tender."); add("ga-drawings", "A concept GA helps your client picture the building."); }
    if (ans.stage === "design") { add("peb-structural-design", "The frame must be sized before anything is drawn."); add("ga-drawings", "Approval drawings and the anchor bolt plan come next."); add("tekla-3d-modelling", "One model keeps every later drawing in step."); }
    if (ans.stage === "designed") { add("tekla-3d-modelling", "Your design becomes a full 3D model first."); add("ga-drawings", "The anchor bolt plan goes to site first."); }
    if (ans.stage === "site") { add("design-coordination", "Fast answers and revisions while work is on."); }
    if (ans.who === "client") add("ga-drawings", "Clients approve from GA drawings.");
    if (ans.who === "workshop" || ans.who === "all") { add("shop-fabrication-drawings", "Your workshop cuts and welds from these."); add("connection-detailing", "Connections clear before steel is cut."); }
    if (ans.who === "site" || ans.who === "all") add("erection-drawings", "The crew needs part marks and bolt lists.");
    if (ans.extra && ans.extra !== "none") add("peb-structural-design", ans.extra === "crane" ? "Crane loads change the frame and bracing." : ans.extra === "mezz" ? "The mezzanine needs its own beams and joists." : "Interior columns and valley details need design.");
    if (ans.qty === "yes") add("mto-boq", "Quantities straight from the model.");
    add("design-coordination", "Changes handled until handover.");
    return Array.from(r.entries()).map(([slug, why]) => ({ s: services.find((x) => x.slug === slug)!, why }));
  }, [ans, done]);

  const quoteHref = `/contact/?need=${encodeURIComponent(result.map((r) => r.s.slug).join(","))}`;

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_60px_-40px_rgba(11,47,107,.4)]">
      <div className="flex gap-1.5 bg-navy-50 p-4">
        {QUESTIONS.map((q, i) => <span key={q.id} className={`h-1.5 flex-1 rounded-full transition-colors ${done || i < step ? "bg-brand" : i === step ? "bg-navy/40" : "bg-navy/10"}`} />)}
      </div>
      <div className="p-6 md:p-10">
        {!done ? (
          <div key={step} className="animate-[fadeUp_.4s_ease]">
            <p className="text-sm text-slate-500">Question {step + 1} of {QUESTIONS.length}</p>
            <h3 className="mt-2 text-[clamp(22px,2.6vw,30px)]">{QUESTIONS[step].q}</h3>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {QUESTIONS[step].opts.map((o) => (
                <button key={o.v} onClick={() => setAns({ ...ans, [QUESTIONS[step].id]: o.v })}
                  className="group rounded-2xl border border-line p-5 text-left transition-all hover:-translate-y-0.5 hover:border-navy hover:shadow-lg">
                  <b className="block text-[16px] text-ink group-hover:text-navy">{o.label}</b>
                  {o.hint && <span className="mt-1 block text-[14px] text-slate-500">{o.hint}</span>}
                </button>
              ))}
            </div>
            {step > 0 && (
              <button onClick={() => { const n = { ...ans }; delete n[QUESTIONS[step - 1].id]; setAns(n); }} className="mt-6 text-[14px] text-navy hover:text-brand">← Back</button>
            )}
          </div>
        ) : (
          <div className="animate-[fadeUp_.4s_ease]">
            <span className="eyebrow">Your drawing set</span>
            <h3 className="mt-2 text-[clamp(22px,2.6vw,30px)]">Here is what we suggest for your project</h3>
            <ol className="mt-7 grid gap-3">
              {result.map(({ s, why }, i) => (
                <li key={s.slug} className="flex items-start gap-4 rounded-2xl border border-line p-4">
                  <span className="grid size-9 flex-none place-items-center rounded-lg bg-navy text-sm font-medium text-white">{i + 1}</span>
                  <span className="flex-1">
                    <Link href={`/services/${s.slug}/`} className="text-[16px] font-medium text-ink hover:text-brand">{s.title}</Link>
                    <span className="mt-0.5 block text-[14.5px]">{why}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={quoteHref} className="btn btn-brand">Get a quote for this set <Icon name="arrow" className="size-[18px]" stroke={2} /></Link>
              <button onClick={() => setAns({})} className="btn btn-line">Start again</button>
            </div>
          </div>
        )}
      </div>
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}

/* ---------------- Quote wizard ---------------- */
const TYPES = ["Warehouse", "Factory / industrial shed", "Crane building", "Multi-span building", "Cold storage", "Showroom / commercial", "Agri / poultry / sports shed", "Other"];
const ROLES = ["PEB Manufacturer", "Contractor", "Fabricator", "Construction Company", "Building owner", "Other"];
const TIMES = ["Within a week", "2–3 weeks", "About a month", "Just planning"];

export function QuoteWizard() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState({ role: "", type: "", width: "", length: "", eave: "", location: "", extras: [] as string[], need: [] as string[], time: "", name: "", company: "", phone: "", email: "", notes: "" });
  const [err, setErr] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const need = p.get("need");
    if (need) setF((x) => ({ ...x, need: need.split(",").filter((n) => services.some((s) => s.slug === n)) }));
    const type = p.get("type");
    if (type) setF((x) => ({ ...x, type }));
  }, []);

  const set = (k: keyof typeof f, v: string) => setF({ ...f, [k]: v });
  const toggle = (k: "extras" | "need", v: string) => setF({ ...f, [k]: f[k].includes(v) ? f[k].filter((x) => x !== v) : [...f[k], v] });

  const steps = ["About you", "The building", "Drawings needed", "Contact"];
  const next = () => {
    if (step === 0 && !f.role) return setErr("Please pick one.");
    if (step === 2 && f.need.length === 0) return setErr("Pick at least one service, or choose “Not sure”.");
    setErr(""); setStep(step + 1);
  };

  const message = () => {
    const needs = f.need.map((n) => services.find((s) => s.slug === n)?.title ?? n).join(", ");
    return [
      `Hello ${site.name}, I would like a quote.`, "",
      `Name: ${f.name}`, `Company: ${f.company || "-"}`, `Phone: ${f.phone || "-"}`, `Email: ${f.email || "-"}`, `I am a: ${f.role}`, "",
      `Building: ${f.type || "-"}`, `Size: ${f.width || "?"} m wide × ${f.length || "?"} m long, eave ${f.eave || "?"} m`, `Location: ${f.location || "-"}`,
      `Extras: ${f.extras.join(", ") || "none"}`, `Need: ${needs || "Not sure yet"}`, `Timeline: ${f.time || "-"}`, "", `Notes: ${f.notes || "-"}`,
    ].join("\n");
  };
  const send = (via: "wa" | "mail") => {
    if (!f.name.trim()) return setErr("Please add your name.");
    if (!f.phone.trim() && !f.email.trim()) return setErr("Please add a phone number or email so we can reply.");
    setErr("");
    if (via === "wa") window.open(waLink(message()), "_blank", "noopener");
    else window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`PEB quote request – ${f.name}`)}&body=${encodeURIComponent(message())}`;
  };

  const Pill = ({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) => (
    <button type="button" onClick={onClick} aria-pressed={on}
      className={`rounded-xl border px-4 py-3 text-left text-[14.5px] transition-all ${on ? "border-navy bg-navy text-white" : "border-line bg-white hover:border-navy/50"}`}>{children}</button>
  );
  const label = "mb-1.5 block text-[13px] font-medium text-ink";

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_30px_60px_-40px_rgba(11,47,107,.4)]">
      <ol className="grid grid-cols-4 border-b border-line bg-navy-50 text-[12px] sm:text-[13px]">
        {steps.map((s, i) => (
          <li key={s} className={`flex items-center justify-center gap-2 px-2 py-3.5 ${i === step ? "text-navy" : i < step ? "text-brand" : "text-slate-400"}`}>
            <span className={`grid size-6 flex-none place-items-center rounded-full text-[11px] ${i < step ? "bg-brand text-white" : i === step ? "bg-navy text-white" : "bg-white"}`}>{i < step ? "✓" : i + 1}</span>
            <span className="hidden sm:inline">{s}</span>
          </li>
        ))}
      </ol>
      <div className="p-6 md:p-9">
        {step === 0 && (
          <div>
            <h3 className="text-[22px]">Which best describes you?</h3>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">{ROLES.map((r) => <Pill key={r} on={f.role === r} onClick={() => set("role", r)}>{r}</Pill>)}</div>
          </div>
        )}
        {step === 1 && (
          <div className="grid gap-5">
            <div>
              <h3 className="text-[22px]">Tell us about the building</h3>
              <p className="mt-1 text-[14.5px]">Rough numbers are fine. Leave blank what you don&apos;t know yet.</p>
            </div>
            <div><span className={label}>Building type</span>
              <div className="grid gap-2 sm:grid-cols-2">{TYPES.map((t) => <Pill key={t} on={f.type === t} onClick={() => set("type", t)}>{t}</Pill>)}</div></div>
            <div className="grid gap-3 sm:grid-cols-3">
              <label><span className={label}>Width / span (m)</span><input className="field" inputMode="decimal" value={f.width} onChange={(e) => set("width", e.target.value)} placeholder="e.g. 24" /></label>
              <label><span className={label}>Length (m)</span><input className="field" inputMode="decimal" value={f.length} onChange={(e) => set("length", e.target.value)} placeholder="e.g. 60" /></label>
              <label><span className={label}>Eave height (m)</span><input className="field" inputMode="decimal" value={f.eave} onChange={(e) => set("eave", e.target.value)} placeholder="e.g. 8" /></label>
            </div>
            <label><span className={label}>Site location</span><input className="field" value={f.location} onChange={(e) => set("location", e.target.value)} placeholder="City / district" /></label>
            <div><span className={label}>Anything extra?</span>
              <div className="flex flex-wrap gap-2">{["EOT crane", "Mezzanine", "Canopy", "Solar panels on roof", "Insulated panels"].map((x) => <Pill key={x} on={f.extras.includes(x)} onClick={() => toggle("extras", x)}>{x}</Pill>)}</div></div>
          </div>
        )}
        {step === 2 && (
          <div>
            <h3 className="text-[22px]">What do you need from us?</h3>
            <p className="mt-1 text-[14.5px]">Not sure? <Link href="/drawing-finder/" className="text-navy underline">Try the drawing finder</Link>.</p>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {services.map((s) => <Pill key={s.slug} on={f.need.includes(s.slug)} onClick={() => toggle("need", s.slug)}>{s.title}</Pill>)}
              <Pill on={f.need.includes("not-sure")} onClick={() => toggle("need", "not-sure")}>Not sure, please advise</Pill>
            </div>
            <span className={`${label} mt-6`}>When do you need the first drawings?</span>
            <div className="flex flex-wrap gap-2">{TIMES.map((t) => <Pill key={t} on={f.time === t} onClick={() => set("time", t)}>{t}</Pill>)}</div>
          </div>
        )}
        {step === 3 && (
          <div className="grid gap-4">
            <h3 className="text-[22px]">Where should we reply?</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <label><span className={label}>Your name *</span><input className="field" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} /></label>
              <label><span className={label}>Company</span><input className="field" autoComplete="organization" value={f.company} onChange={(e) => set("company", e.target.value)} /></label>
              <label><span className={label}>Phone / WhatsApp</span><input className="field" type="tel" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} /></label>
              <label><span className={label}>Email</span><input className="field" type="email" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} /></label>
            </div>
            <label><span className={label}>Anything else?</span><textarea className="field min-h-24" value={f.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Special loads, links to drawings, deadlines…" /></label>
            <details className="rounded-xl bg-navy-50 p-4 text-[13.5px]">
              <summary className="font-medium text-navy">Preview the message</summary>
              <pre className="mt-3 whitespace-pre-wrap font-sans text-[13px]">{message()}</pre>
            </details>
          </div>
        )}

        {err && <p className="mt-5 text-[14px] text-red-600" role="alert">{err}</p>}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          {step > 0 ? <button onClick={() => { setErr(""); setStep(step - 1); }} className="text-[14.5px] text-navy hover:text-brand">← Back</button> : <span />}
          {step < 3 ? (
            <button onClick={next} className="btn btn-navy">Continue <Icon name="arrow" className="size-[18px]" stroke={2} /></button>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              <button onClick={() => send("wa")} className="btn btn-brand">Send on WhatsApp</button>
              <button onClick={() => send("mail")} className="btn btn-navy">Send by email</button>
            </div>
          )}
        </div>
        {step === 3 && <p className="mt-4 text-[12.5px] text-slate-500">Nothing is stored on this website. The message opens in WhatsApp or your email app for you to send.</p>}
      </div>
    </div>
  );
}

/* ---------------- Glossary search ---------------- */
export function GlossarySearch() {
  const [q, setQ] = useState("");
  const list = glossary.filter((g) => (g.term + g.def).toLowerCase().includes(q.toLowerCase()));
  const letters = Array.from(new Set(list.map((g) => g.term[0].toUpperCase())));
  return (
    <div>
      <label className="relative block max-w-xl">
        <Icon name="search" className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400" />
        <input className="field !rounded-full !py-3.5 !pl-12" placeholder="Search a term, e.g. purlin, haunch, MTO" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the glossary" />
      </label>
      <p className="mt-3 text-[13px] text-slate-500">{list.length} of {glossary.length} terms</p>
      <div className="mt-8 grid gap-10">
        {letters.map((l) => (
          <div key={l} className="grid gap-4 md:grid-cols-[80px_1fr]">
            <span className="text-4xl font-medium text-brand">{l}</span>
            <dl className="grid gap-3 sm:grid-cols-2">
              {list.filter((g) => g.term[0].toUpperCase() === l).map((g) => (
                <div key={g.term} className="rounded-2xl border border-line bg-white p-5">
                  <dt className="font-medium text-navy">{g.term}</dt>
                  <dd className="mt-1.5 text-[14.5px]">{g.def}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
        {list.length === 0 && <p>No term matches “{q}”. <a className="text-navy underline" href={waLink(`What does "${q}" mean in PEB?`)} target="_blank" rel="noopener">Ask us on WhatsApp</a>.</p>}
      </div>
    </div>
  );
}

/* ---------------- Printable checklist ---------------- */
export function PrintButton() {
  return <button onClick={() => window.print()} className="btn btn-line print:hidden"><Icon name="file" className="size-[18px]" />Print / save as PDF</button>;
}
