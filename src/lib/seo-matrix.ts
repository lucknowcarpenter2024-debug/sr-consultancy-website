import { locations, type LocationPage } from "./seo-global";

export interface MatrixService {
  key: string;
  name: string;
  shortName: string;
  deliverables: string[];
  formats: string[];
  benefit: string;
}

export const matrixServices: MatrixService[] = [
  {
    key: "peb-design",
    name: "PEB Structural Design Support",
    shortName: "PEB Design",
    deliverables: [
      "Primary & secondary member sizing",
      "STAAD / structural load & reaction summary",
      "Tapered frame optimization for steel weight savings",
      "Consultant-ready calculation & GA coordination",
    ],
    formats: ["PDF", "DWG", "STAAD (.std)", "Excel BOQ"],
    benefit: "Optimized steel tonnage and fast consultant approvals",
  },
  {
    key: "tekla-steel-detailing",
    name: "Tekla 3D Steel Detailing",
    shortName: "Tekla Detailing",
    deliverables: [
      "Clash-free Tekla Structures 3D BIM model",
      "Primary built-up & secondary Z/C purlin modelling",
      "Bolted/welded connection & stiffener detailing",
      "Direct CNC / DSTV (.nc1) & DXF plate exports",
    ],
    formats: ["Tekla (.tekla)", "IFC", "NC1", "DXF", "PDF"],
    benefit: "Zero site rework with shop-verified 3D clash detection",
  },
  {
    key: "peb-shop-drawings",
    name: "PEB Fabrication & Shop Drawings",
    shortName: "Shop Drawings",
    deliverables: [
      "Single-part & assembly fabrication drawings",
      "Built-up tapered column & rafter cutting sheets",
      "Weld symbols, hole gauges & plate thickness callouts",
      "Workshop-ready bolt & cutting lists",
    ],
    formats: ["PDF", "DWG", "DXF", "NC1"],
    benefit: "Shop-floor clarity for faster cutting, welding, and dispatch",
  },
  {
    key: "ga-anchor-bolt-drawings",
    name: "GA & Anchor Bolt Drawings",
    shortName: "GA & Anchor Bolts",
    deliverables: [
      "Approval General Arrangement (GA) plans & elevations",
      "Anchor bolt layout, projection & template details",
      "Pedestal reaction schedules for civil teams",
      "Framed opening & bracing bay layouts",
    ],
    formats: ["PDF", "DWG"],
    benefit: "Civil foundation work starts on time without layout errors",
  },
  {
    key: "warehouse-peb-engineering",
    name: "PEB Warehouse Design & Detailing",
    shortName: "PEB Warehouse",
    deliverables: [
      "Clear-span & multi-span warehouse GA & 3D model",
      "Dock leveller, canopy & rolling shutter framing",
      "Roof monitor, skylight & ridge vent detailing",
      "Complete MTO / BOQ & erection drawings",
    ],
    formats: ["PDF", "DWG", "IFC", "Excel MTO"],
    benefit: "Lean steel weight per sq.m for logistics & 3PL hubs",
  },
  {
    key: "industrial-shed-detailing",
    name: "Industrial Factory Shed Detailing",
    shortName: "Industrial Shed",
    deliverables: [
      "Heavy factory shed GA, 3D model & shop drawings",
      "EOT crane bracket, runway beam & mezzanine integration",
      "Expandable end-wall framing for future bay extensions",
      "Site erection marking drawings & bolt schedules",
    ],
    formats: ["PDF", "DWG", "IFC", "NC1"],
    benefit: "Built for heavy manufacturing, cranes, and fast erection",
  },
  {
    key: "connection-design-detailing",
    name: "Steel Connection Design & Detailing",
    shortName: "Connection Design",
    deliverables: [
      "Moment end-plate, haunch & splice connection detailing",
      "Gusseted wind bracing & crane bracket connections",
      "Bolt wrench-clearance & weld-access verification",
      "Connection calculation summary & assembly sheets",
    ],
    formats: ["PDF", "DWG", "IFC", "Tekla"],
    benefit: "Code-compliant, constructible joints that erect smoothly",
  },
  {
    key: "peb-erection-mto-boq",
    name: "PEB Erection Drawings & MTO / BOQ",
    shortName: "Erection & MTO",
    deliverables: [
      "Bay-by-bay site erection & piece-marking plans",
      "Primary plate, rolled section & Z/C purlin MTO",
      "High-strength bolt, anchor bolt & screw schedules",
      "Sheeting, flashing & gutter BOQ take-offs",
    ],
    formats: ["PDF", "DWG", "Excel (.xlsx)"],
    benefit: "Accurate procurement and faster site rigging sequence",
  },
];

export interface MatrixEntry {
  slug: string;
  service: MatrixService;
  location: LocationPage;
  title: string;
  description: string;
}

export const matrixEntries: MatrixEntry[] = locations.flatMap((location) =>
  matrixServices.map((service) => ({
    slug: `${service.key}-${location.slug}`,
    service,
    location,
    title: `${service.name} in ${location.name}`,
    description: `${service.name} for projects in ${location.name} (${location.codes}, ${location.units}). ${service.benefit} with ${location.timezoneOverlap}.`,
  })),
);
