"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { journey } from "@/lib/content";

type V3 = [number, number, number];
type Item = { step: number; kind: "ln" | "pl" | "lbl"; member?: boolean; dash?: boolean; op?: number; el?: Element; start?: number; svg: string };

const L = 36, W = 20, H = 7, R = 9.4, BAY = 6, NB = L / BAY, S = 14;
const NAVY = "#0B2F6B", STEEL = "#1E4E9C", OR = "#F58220", GREY = "#9AA8BE";

function P(x: number, y: number, z: number) { return [(x - z) * 0.866 * S, ((x + z) * 0.5 - y) * S]; }
function pt(a: V3) { const q = P(a[0], a[1], a[2]); return `${q[0].toFixed(1)},${q[1].toFixed(1)}`; }
function roofY(z: number) { return z <= W / 2 ? H + (R - H) * (z / (W / 2)) : H + (R - H) * ((W - z) / (W / 2)); }

/** Builds the isometric PEB as a list of SVG pieces, in painter's order, each tagged with its build step. */
function buildModel(): Item[] {
  const items: Item[] = [];
  const line = (step: number, a: V3, b: V3, color: string, w: number, member = false, dash = false) =>
    items.push({ step, kind: "ln", member, dash, svg: `<polyline class="ln" pathLength="1" points="${pt(a)} ${pt(b)}" stroke="${color}" stroke-width="${w}"/>` });
  const poly = (step: number, pts: V3[], fill: string, stroke = "none", op = 1) =>
    items.push({ step, kind: "pl", op, svg: `<polygon class="pl" points="${pts.map(pt).join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="0.8" stroke-linejoin="round"/>` });
  const label = (step: number, at: V3, text: string, anchor = "middle") => {
    const q = P(at[0], at[1], at[2]);
    items.push({ step, kind: "lbl", svg: `<text class="lbl" x="${q[0].toFixed(1)}" y="${q[1].toFixed(1)}" text-anchor="${anchor}">${text}</text>` });
  };
  const frames = Array.from({ length: NB + 1 }, (_, i) => i * BAY);
  const endBays: [number, number][] = [[0, BAY], [L - BAY, L]];

  // 0 foundation
  poly(0, [[-1.5, 0, -1.5], [L + 1.5, 0, -1.5], [L + 1.5, 0, W + 1.5], [-1.5, 0, W + 1.5]], "#E9EEF6", "#B9C6DA");
  frames.forEach((x) => line(0, [x, 0, -3], [x, 0, W + 3], GREY, 0.8, false, true));
  [0, W].forEach((z) => line(0, [-3, 0, z], [L + 3, 0, z], GREY, 0.8, false, true));
  line(0, [0, 0, W + 4], [L, 0, W + 4], OR, 1.2); line(0, [0, 0, W + 3.4], [0, 0, W + 4.6], OR, 1.2); line(0, [L, 0, W + 3.4], [L, 0, W + 4.6], OR, 1.2);
  label(0, [L / 2, 0, W + 6.2], "36.0 m  ·  6 bays @ 6.0 m");
  line(0, [L + 4, 0, 0], [L + 4, 0, W], OR, 1.2); line(0, [L + 3.4, 0, 0], [L + 4.6, 0, 0], OR, 1.2); line(0, [L + 3.4, 0, W], [L + 4.6, 0, W], OR, 1.2);
  label(0, [L + 6.5, 0, W / 2], "20.0 m span", "start");

  // far sheeting (behind the frame)
  poly(5, [[0, 0, 0], [L, 0, 0], [L, H, 0], [0, H, 0]], "#C9D6EA", "#9FB2CF");
  poly(5, [[0, 0, 0], [0, 0, W], [0, H, W], [0, R, W / 2], [0, H, 0]], "#B7C7E0", "#9FB2CF");

  const pedestal = (x: number, z: number) => {
    const a = 0.55, h = 0.7;
    poly(0, [[x - a, h, z - a], [x + a, h, z - a], [x + a, h, z + a], [x - a, h, z + a]], "#D5DDEA", "#8C9BB3");
    poly(0, [[x - a, 0, z + a], [x + a, 0, z + a], [x + a, h, z + a], [x - a, h, z + a]], "#B8C4D6", "#8C9BB3");
    poly(0, [[x + a, 0, z - a], [x + a, 0, z + a], [x + a, h, z + a], [x + a, h, z - a]], "#A6B3C8", "#8C9BB3");
  };
  frames.forEach((x) => { pedestal(x, 0); pedestal(x, W); });
  [W / 3, (2 * W) / 3].forEach((z) => { pedestal(0, z); pedestal(L, z); });

  // back row
  frames.forEach((x) => line(1, [x, 0.7, 0], [x, H, 0], NAVY, 3.2, true));
  [2.4, 4.8].forEach((y) => line(4, [0, y, 0], [L, y, 0], STEEL, 1.3, true));
  endBays.forEach(([a, b]) => { line(3, [a, 0.7, 0], [b, H, 0], OR, 1.4, true); line(3, [b, 0.7, 0], [a, H, 0], OR, 1.4, true); });
  [W / 3, (2 * W) / 3].forEach((z) => line(1, [0, 0.7, z], [0, roofY(z), z], NAVY, 2.4, true));

  // rafters
  frames.forEach((x) => { line(2, [x, H, 0], [x, R, W / 2], NAVY, 3, true); line(2, [x, R, W / 2], [x, H, W], NAVY, 3, true); });
  label(2, [L + 1.5, R + 1.2, W / 2], "Ridge", "start");

  endBays.forEach(([a, b]) => {
    line(3, [a, H, 0], [b, R, W / 2], OR, 1.4, true); line(3, [b, H, 0], [a, R, W / 2], OR, 1.4, true);
    line(3, [a, R, W / 2], [b, H, W], OR, 1.4, true); line(3, [b, R, W / 2], [a, H, W], OR, 1.4, true);
  });

  for (let k = 0; k <= 5; k++) {
    const f = k / 5;
    line(4, [0, H + (R - H) * f, (W / 2) * f], [L, H + (R - H) * f, (W / 2) * f], STEEL, 1.3, true);
    if (k < 5) line(4, [0, H + (R - H) * f, W - (W / 2) * f], [L, H + (R - H) * f, W - (W / 2) * f], STEEL, 1.3, true);
  }
  line(2, [0, H, 0], [L, H, 0], NAVY, 2.2, true);

  // front row
  frames.forEach((x) => line(1, [x, 0.7, W], [x, H, W], NAVY, 3.2, true));
  line(2, [0, H, W], [L, H, W], NAVY, 2.2, true);
  [2.4, 4.8].forEach((y) => line(4, [0, y, W], [L, y, W], STEEL, 1.3, true));
  endBays.forEach(([a, b]) => { line(3, [a, 0.7, W], [b, H, W], OR, 1.4, true); line(3, [b, 0.7, W], [a, H, W], OR, 1.4, true); });
  label(1, [L + 1.2, H / 2, W + 0.5], "Eave 7.0 m", "start");
  [W / 3, (2 * W) / 3].forEach((z) => line(1, [L, 0.7, z], [L, roofY(z), z], NAVY, 2.4, true));
  [2.4, 4.8].forEach((y) => { line(4, [0, y, 0], [0, y, W], STEEL, 1.3, true); line(4, [L, y, 0], [L, y, W], STEEL, 1.3, true); });

  // sheeting with a cut-away
  const RS = L - BAY, FW = 4 * BAY;
  poly(5, [[0, H, 0], [RS, H, 0], [RS, R, W / 2], [0, R, W / 2]], "#2D5FAE", "#1B4687", 0.96);
  poly(5, [[0, R, W / 2], [RS, R, W / 2], [RS, H, W], [0, H, W]], "#3C70C2", "#1B4687", 0.96);
  for (let x = 1.5; x < RS; x += 1.5) line(5, [x, H, W], [x, R, W / 2], "rgba(255,255,255,.28)", 0.8);
  poly(5, [[0, 1.2, W], [FW, 1.2, W], [FW, H, W], [0, H, W]], "#E6ECF5", "#9FB2CF");
  poly(5, [[0, 0, W], [FW, 0, W], [FW, 1.2, W], [0, 1.2, W]], "#C3CCD9", "#9FB2CF");
  for (let x = 1; x < FW; x += 1) line(5, [x, 1.2, W], [x, H, W], "rgba(11,47,107,.14)", 0.8);
  label(5, [FW / 2, H + 3.4, W + 2], "Roof & wall cladding");

  // handover
  poly(6, [[7, 0, W], [12, 0, W], [12, 4.6, W], [7, 4.6, W]], OR, "#C9650F");
  for (let y = 0.5; y < 4.6; y += 0.5) line(6, [7, y, W], [12, y, W], "rgba(255,255,255,.45)", 0.8);
  poly(6, [[15, 1.8, W], [21, 1.8, W], [21, 3, W], [15, 3, W]], "#8FB4E8", "#1B4687");
  [[3, 7], [15, 19], [27, 30]].forEach(([a, b]) => {
    const y1 = H + (R - H) * 0.35, z1 = W - (W / 2) * 0.35, y2 = H + (R - H) * 0.7, z2 = W - (W / 2) * 0.7;
    poly(6, [[a, y1, z1], [b, y1, z1], [b, y2, z2], [a, y2, z2]], "#CFE3FF", "#fff", 0.95);
  });
  line(6, [0, R + 0.25, W / 2], [RS, R + 0.25, W / 2], OR, 3, true);
  line(6, [0, H - 0.1, W + 0.3], [L, H - 0.1, W + 0.3], NAVY, 2.2, true);
  label(6, [9.5, 5.8, W + 0.5], "Roller shutter");
  label(6, [RS / 2, R + 2.2, W / 2], "Ridge vent · skylights");

  const per: Record<number, Item[]> = {};
  items.forEach((it) => (per[it.step] ||= []).push(it));
  Object.entries(per).forEach(([s, arr]) => arr.forEach((it, i) => (it.start = +s + 0.04 + 0.62 * (i / arr.length))));
  return items;
}

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function BuildJourney({ height = "780vh" }: { height?: string }) {
  const items = useMemo(buildModel, []);
  const total = useMemo(() => items.filter((i) => i.member).length, [items]);
  const secRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [placed, setPlaced] = useState(0);
  const N = journey.length;

  useEffect(() => {
    const svg = svgRef.current!;
    svg.innerHTML = `<g>${items.map((i) => i.svg).join("")}</g>`;
    const g = svg.firstChild as SVGGElement;
    const bb = g.getBBox(), pad = 30;
    svg.setAttribute("viewBox", `${bb.x - pad} ${bb.y - pad} ${bb.width + pad * 2} ${bb.height + pad * 2}`);
    Array.from(g.children).forEach((el, i) => (items[i].el = el));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = -1, lastPlaced = -1;

    const update = () => {
      raf = 0;
      const sec = secRef.current;
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - window.innerHeight));
      const sf = p * N * 1.02;
      let n = 0;
      for (const it of items) {
        const t = reduce ? (sf >= it.step ? 1 : 0) : clamp((sf - (it.start ?? 0)) / 0.3);
        const el = it.el as SVGElement;
        if (it.kind === "ln") {
          if (it.dash) { el.style.strokeDasharray = t > 0.999 ? "0.012 0.012" : "1 1"; el.style.strokeDashoffset = String(t > 0.999 ? 0 : 1 - t); }
          else el.style.strokeDashoffset = String(1 - t);
          if (it.member && t > 0.98) n++;
        } else el.style.opacity = String(it.kind === "pl" ? t * (it.op ?? 1) : t);
      }
      railRef.current?.querySelectorAll("i").forEach((el, j) => el.style.setProperty("--f", String(clamp(sf - j))));
      const s = Math.min(N - 1, Math.floor(sf));
      if (s !== last) { last = s; setStep(s); }
      if (n !== lastPlaced) { lastPlaced = n; setPlaced(n); }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
  }, [items, N]);

  return (
    <section ref={secRef} className="relative bg-paper" style={{ height }} aria-label="How a PEB is built, step by step">
      <div className="sticky top-0 grid h-screen grid-rows-[auto_1fr_auto] overflow-hidden px-[5vw] pb-5 pt-[76px] lg:grid-cols-[1.35fr_1fr] lg:grid-rows-1 lg:items-center lg:gap-5 lg:px-[4vw] lg:pb-0">
        <div className="blueprint pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative z-10 pt-3 lg:absolute lg:left-[4vw] lg:top-24 lg:pt-0">
          <span className="eyebrow">How a PEB comes to life</span>
          <h2 className="mt-1.5 text-xl lg:text-[clamp(22px,2.4vw,32px)]">Scroll to build it, step by step</h2>
        </div>

        <div className="relative z-[1] flex items-center justify-center lg:h-full">
          <svg ref={svgRef} className="peb h-auto max-h-[40vh] w-full overflow-visible lg:max-h-[76vh]" role="img"
            aria-label="A pre-engineered steel building drawn step by step: foundation, columns, rafters, bracing, purlins and girts, sheeting, handover" />
        </div>

        <div className="relative z-10 lg:pr-[2vw]">
          <div className="flex items-baseline gap-2 text-sm text-slate-500">
            <b className="text-4xl leading-none text-brand lg:text-[56px]">{String(step + 1).padStart(2, "0")}</b>/ {String(N).padStart(2, "0")}
          </div>
          <div className="relative mt-1 min-h-[215px] lg:mt-3 lg:min-h-[320px]">
            {journey.map((s, i) => (
              <div key={s.short} className={`absolute inset-0 transition-all duration-500 ${i === step ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
                <h3 className="mb-2 text-[21px] lg:mb-3 lg:text-[clamp(24px,2.4vw,32px)]">{s.title}</h3>
                <p className="text-[14.5px] lg:text-base">{s.text}</p>
                <div className="mt-3 flex flex-wrap gap-2 lg:mt-5">{s.chips.map((c) => <span key={c} className="chip">{c}</span>)}</div>
                <Link href={`/services/${s.service}/`} className="mt-4 hidden items-center gap-1.5 text-[14px] font-medium text-navy hover:text-brand lg:inline-flex">See this service →</Link>
              </div>
            ))}
          </div>
          <div ref={railRef} className="peb-rail mt-3 flex gap-1.5 lg:mt-6">{journey.map((s) => <i key={s.short} />)}</div>
          <div className="mt-2 hidden justify-between text-[11px] text-slate-500 lg:flex">
            {journey.map((s, i) => <span key={s.short} className={i === step ? "font-medium text-navy" : ""}>{s.short}</span>)}
          </div>
        </div>

        <div className="absolute bottom-8 left-[4vw] z-10 hidden gap-7 text-[13px] text-slate-500 lg:flex">
          <div><b className="block text-[22px] text-navy">{placed} / {total}</b>members placed</div>
          <div><b className="block text-[22px] text-navy">{journey[step].short}</b>stage</div>
        </div>
      </div>
    </section>
  );
}
