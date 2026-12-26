export type SheetKind = "ga" | "anchor" | "shop" | "erection" | "mto";

const TITLES: Record<SheetKind, [string, string]> = {
  ga: ["GENERAL ARRANGEMENT – COLUMN LAYOUT", "SR-GA-101"],
  anchor: ["ANCHOR BOLT PLAN & DETAILS", "SR-AB-201"],
  shop: ["SHOP DRAWING – TAPERED COLUMN C1", "SR-SD-305"],
  erection: ["ERECTION DRAWING – FRAME ON GRID 3", "SR-ED-402"],
  mto: ["MATERIAL TAKE-OFF – SUMMARY", "SR-MTO-01"],
};

const ink = "#1E3A6E", red = "#F58220", faint = "#B8C5DA";

function Bubble({ x, y, t }: { x: number; y: number; t: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="9" fill="#fff" stroke={ink} strokeWidth="1" />
      <text x={x} y={y + 3.5} fontSize="9" textAnchor="middle" fill={ink}>{t}</text>
    </g>
  );
}

function Body({ kind }: { kind: SheetKind }) {
  const xs = [70, 130, 190, 250, 310, 370, 430];
  if (kind === "ga" || kind === "anchor") {
    return (
      <g>
        {xs.map((x, i) => (
          <g key={x}>
            <line x1={x} y1="52" x2={x} y2="238" stroke={faint} strokeDasharray="6 3 1 3" />
            <Bubble x={x} y={42} t={String(i + 1)} />
          </g>
        ))}
        {[["A", 70], ["B", 220]].map(([t, y]) => (
          <g key={t}>
            <line x1="40" y1={+y} x2="460" y2={+y} stroke={faint} strokeDasharray="6 3 1 3" />
            <Bubble x={28} y={+y} t={String(t)} />
          </g>
        ))}
        {xs.flatMap((x) => [70, 220].map((y) =>
          kind === "ga" ? (
            <path key={`${x}${y}`} d={`M${x - 5} ${y - 6}h10M${x - 5} ${y + 6}h10M${x} ${y - 6}v12`} stroke={ink} strokeWidth="2" />
          ) : (
            <g key={`${x}${y}`}>
              <rect x={x - 7} y={y - 7} width="14" height="14" fill="none" stroke={ink} />
              {[[-4, -4], [4, -4], [-4, 4], [4, 4]].map(([dx, dy]) => <circle key={`${dx}${dy}`} cx={x + dx} cy={y + dy} r="1.6" fill={red} />)}
            </g>
          )))}
        <line x1="70" y1="252" x2="430" y2="252" stroke={red} />
        <text x="250" y="264" fontSize="9" textAnchor="middle" fill={red}>6 @ 6000 = 36000</text>
        <line x1="470" y1="70" x2="470" y2="220" stroke={red} />
        <text x="478" y="150" fontSize="9" fill={red} transform="rotate(90 478 150)">20000 SPAN</text>
        {kind === "anchor" && (
          <g>
            <circle cx="380" cy="145" r="34" fill="#fff" stroke={ink} />
            <rect x="362" y="127" width="36" height="36" fill="none" stroke={ink} strokeWidth="1.4" />
            {[[-10, -10], [10, -10], [-10, 10], [10, 10]].map(([dx, dy]) => <circle key={`${dx}${dy}`} cx={380 + dx} cy={145 + dy} r="3" fill="none" stroke={red} strokeWidth="1.4" />)}
            <text x="380" y="190" fontSize="8" textAnchor="middle" fill={ink}>DETAIL A · 4 Nos. M24</text>
            <line x1="190" y1="70" x2="350" y2="132" stroke={faint} strokeDasharray="3 3" />
          </g>
        )}
      </g>
    );
  }
  if (kind === "shop") {
    return (
      <g>
        <path d="M80 220 L80 70 L140 70 L120 220 Z" fill="#EEF3FB" stroke={ink} strokeWidth="1.4" />
        <rect x="70" y="220" width="64" height="8" fill={ink} />
        <rect x="74" y="62" width="70" height="8" fill={ink} />
        {[90, 102, 114].map((y) => [92, 128].map((x) => <circle key={`${x}${y}`} cx={x} cy={y - 26} r="2.2" fill="none" stroke={red} />))}
        <line x1="60" y1="70" x2="60" y2="228" stroke={red} />
        <text x="52" y="150" fontSize="9" fill={red} transform="rotate(-90 52 150)">6650</text>
        <line x1="80" y1="244" x2="134" y2="244" stroke={red} />
        <text x="107" y="256" fontSize="9" textAnchor="middle" fill={red}>450</text>
        <text x="148" y="140" fontSize="9" fill={ink}>WEB 6 THK</text>
        <text x="148" y="152" fontSize="9" fill={ink}>FLG 200×10</text>
        <g transform="translate(250 70)">
          <rect width="160" height="110" fill="none" stroke={ink} strokeWidth="1.2" />
          {[[20, 20], [140, 20], [20, 90], [140, 90], [20, 55], [140, 55]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5" fill="none" stroke={red} strokeWidth="1.3" />)}
          <text x="80" y="128" fontSize="9" textAnchor="middle" fill={ink}>BASE PLATE BP1 · 400×300×20</text>
          <line x1="0" y1="-12" x2="160" y2="-12" stroke={red} />
          <text x="80" y="-16" fontSize="9" textAnchor="middle" fill={red}>400</text>
        </g>
        <text x="250" y="232" fontSize="9" fill={ink}>QTY: 14 · MATERIAL: E350 · WELD: 6 FW BOTH SIDES</text>
      </g>
    );
  }
  if (kind === "erection") {
    return (
      <g>
        <line x1="60" y1="225" x2="440" y2="225" stroke={ink} strokeWidth="1.4" />
        <path d="M80 225 V115 L250 70 L420 115 V225" fill="none" stroke={ink} strokeWidth="3" />
        <path d="M80 115 L120 125 M420 115 L380 125" stroke={ink} strokeWidth="2" />
        {[100, 140, 180, 220, 280, 320, 360, 400].map((x) => {
          const y = x < 250 ? 115 - (x - 80) * (45 / 170) : 70 + (x - 250) * (45 / 170);
          return <rect key={x} x={x - 3} y={y - 9} width="6" height="5" fill={red} />;
        })}
        {[["C1", 60, 170], ["C1", 428, 170], ["R1", 150, 84], ["R2", 330, 84]].map(([t, x, y], i) => (
          <g key={i}>
            <rect x={+x - 4} y={+y - 11} width="30" height="16" rx="3" fill="#fff" stroke={red} />
            <text x={+x + 11} y={+y + 1} fontSize="9" textAnchor="middle" fill={red}>{t}</text>
          </g>
        ))}
        <text x="250" y="248" fontSize="9" textAnchor="middle" fill={ink}>FIELD BOLTS: M20 × 70 · 8.8 GRADE · 16 Nos. PER HAUNCH</text>
        <text x="250" y="60" fontSize="9" textAnchor="middle" fill={ink}>RIDGE EL. +9.400</text>
      </g>
    );
  }
  const rows = [["Primary frames (built-up)", "48.6 t"], ["Wind columns", "3.2 t"], ["Purlins Z200", "11.4 t"], ["Girts C150", "6.1 t"], ["Bracing rods & angles", "1.9 t"], ["Plates & cleats", "4.3 t"], ["Bolts (all grades)", "2,870 Nos."], ["Roof sheet 0.5 TCT", "812 m²"]];
  return (
    <g>
      <rect x="50" y="40" width="400" height="22" fill={ink} />
      <text x="62" y="55" fontSize="10" fill="#fff">ITEM</text>
      <text x="438" y="55" fontSize="10" fill="#fff" textAnchor="end">QUANTITY</text>
      {rows.map(([a, b], i) => (
        <g key={a}>
          <rect x="50" y={62 + i * 22} width="400" height="22" fill={i % 2 ? "#F4F7FC" : "#fff"} stroke={faint} strokeWidth=".5" />
          <text x="62" y={77 + i * 22} fontSize="10" fill={ink}>{a}</text>
          <text x="438" y={77 + i * 22} fontSize="10" fill={ink} textAnchor="end">{b}</text>
        </g>
      ))}
      <text x="50" y="256" fontSize="8.5" fill={red}>SAMPLE FIGURES FOR AN EXAMPLE 36 × 20 m BUILDING</text>
    </g>
  );
}

/** A mock drawing sheet in SR Consultancy's title block, drawn in SVG. Example only. */
export function DrawingSheet({ kind, className = "" }: { kind: SheetKind; className?: string }) {
  const [title, no] = TITLES[kind];
  return (
    <svg viewBox="0 0 640 300" className={`h-auto w-full rounded-xl bg-white shadow-[0_30px_60px_-30px_rgba(11,47,107,.45)] ${className}`} fontFamily="var(--font-poppins), sans-serif" role="img" aria-label={`Example ${title.toLowerCase()} sheet`}>
      <rect x="6" y="6" width="628" height="288" fill="none" stroke={ink} strokeWidth="1.5" />
      <rect x="12" y="12" width="616" height="276" fill="none" stroke={ink} strokeWidth=".5" />
      <g>
        <Body kind={kind} />
      </g>
      <g transform="translate(496 12)">
        <rect width="132" height="276" fill="#F8FAFD" stroke={ink} strokeWidth=".8" />
        <rect width="132" height="40" fill="#0B2F6B" />
        <text x="66" y="19" fontSize="11" fill="#fff" textAnchor="middle" fontWeight="500">SR CONSULTANCY</text>
        <text x="66" y="31" fontSize="6.5" fill="#F58220" textAnchor="middle">PRE ENGINEERED BUILDING SOLUTION</text>
        {[["PROJECT", "EXAMPLE WAREHOUSE"], ["TITLE", title], ["DRG NO.", no], ["SCALE", "NTS"], ["REV", "A · FOR APPROVAL"], ["DRAWN / CHECKED", "SR / SR"]].map(([k, v], i) => (
          <g key={k} transform={`translate(0 ${48 + i * 37})`}>
            <line x1="0" y1="-4" x2="132" y2="-4" stroke={faint} strokeWidth=".6" />
            <text x="8" y="8" fontSize="6.5" fill="#7A879C">{k}</text>
            <foreignObject x="6" y="11" width="122" height="24">
              <div style={{ fontSize: 8, lineHeight: "10px", color: ink, fontWeight: 500 }}>{v}</div>
            </foreignObject>
          </g>
        ))}
      </g>
    </svg>
  );
}
