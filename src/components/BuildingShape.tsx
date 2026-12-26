/** Small line drawing of a building type, used on cards. */
export function BuildingShape({ shape, className = "" }: { shape: string; className?: string }) {
  const s = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
  const d = "rgba(245,130,32,1)";
  return (
    <svg viewBox="0 0 200 110" className={className} aria-hidden="true">
      <line x1="6" y1="100" x2="194" y2="100" stroke="currentColor" strokeWidth="1" opacity=".35" />
      {shape === "wide" && <><path {...s} d="M14 100V52L100 22l86 30v48" /><rect x="40" y="70" width="24" height="30" {...s} stroke={d} /><rect x="76" y="70" width="24" height="30" {...s} stroke={d} /><rect x="112" y="70" width="24" height="30" {...s} stroke={d} /></>}
      {shape === "standard" && <><path {...s} d="M30 100V50l70-26 70 26v50" /><path {...s} d="M30 50h140M60 100V39M140 100V39" opacity=".5" /><rect x="88" y="66" width="24" height="34" {...s} stroke={d} /></>}
      {shape === "crane" && <><path {...s} d="M24 100V46l76-26 76 26v54" /><path {...s} stroke={d} d="M24 66h152M70 66v10M66 76h8" /><path {...s} d="M70 76v8" stroke={d} /><path {...s} d="M24 70l8-4M176 70l-8-4" /></>}
      {shape === "multi" && <><path {...s} d="M8 100V58l46-18 46 18 46-18 46 18v42" /><path {...s} d="M100 58v42M54 40v60M146 40v60" opacity=".5" /></>}
      {shape === "mezz" && <><path {...s} d="M24 100V48l76-28 76 28v52" /><path {...s} stroke={d} d="M24 72h80v28M104 72l20 28" /><rect x="36" y="80" width="12" height="10" {...s} stroke={d} /><rect x="58" y="80" width="12" height="10" {...s} stroke={d} /></>}
      {shape === "fascia" && <><path {...s} d="M30 100V46h140v54" /><path {...s} d="M30 46l70-20 70 20" opacity=".45" /><path {...s} stroke={d} d="M30 46V34h140v12" /><path {...s} d="M60 100V62h80v38M100 62v38" /></>}
      {shape === "open" && <><path {...s} d="M10 100V62l90-34 90 34v38" /><path {...s} d="M40 100V51M70 100V40M130 100V40M160 100V51M100 100V28" opacity=".55" /><path {...s} stroke={d} d="M10 76h180" strokeDasharray="5 5" /></>}
    </svg>
  );
}
