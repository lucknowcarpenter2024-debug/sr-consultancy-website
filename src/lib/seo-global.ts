export interface LocationPage {
  slug: string;
  name: string;
  region: "North America" | "Middle East" | "Europe" | "Asia-Pacific" | "Africa" | "India";
  codes: string;
  units: string;
  timezoneOverlap: string;
  headline: string;
  summary: string;
  industries: string[];
  deliverables: string[];
  faqs: { q: string; a: string }[];
}

export interface SolutionPage {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  keySpecs: string[];
  deliverables: string[];
  formats: string[];
  faqs: { q: string; a: string }[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedAt: string;
  excerpt: string;
  keywords: string[];
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  faqs: { q: string; a: string }[];
}

export const locations: LocationPage[] = [
  {
    slug: "usa",
    name: "United States",
    region: "North America",
    codes: "AISC 360, MBMA, ASCE 7, IBC",
    units: "Imperial (ft-in, kips, psf) & Metric",
    timezoneOverlap: "Morning & Evening US EST/CST overlap",
    headline: "PEB Design & Tekla Steel Detailing Outsourcing for USA",
    summary:
      "Dedicated offshore Tekla Structures 3D modelling, AISC/MBMA-aligned PEB shop drawings, anchor bolt plans, and NC/DXF fabrication files for US steel fabricators, erectors, and metal building contractors.",
    industries: ["Logistics & Distribution Warehouses", "Manufacturing Plants", "Agricultural & Hangar Buildings", "Commercial & Retail Steel"],
    deliverables: ["AISC/MBMA Erection & GA Drawings", "Tekla 3D Model (.ifc / .tekla)", "Single-Part & Assembly Shop Drawings", "CNC / DSTV (.nc1) & DXF Plate Files"],
    faqs: [
      { q: "Do you detail US PEB projects in Imperial units (feet and inches)?", a: "Yes. All US drawings, Tekla models, bolt lists, and MTOs are delivered in Imperial units (ft-in, lbs/tons) or dual units as requested." },
      { q: "Which file formats do you send to US fabrication shops?", a: "We supply PDFs, AutoCAD DWG, IFC 3D models, KSS/BIM files, and machine-ready DSTV (.nc1) and DXF files." },
    ],
  },
  {
    slug: "uae",
    name: "United Arab Emirates",
    region: "Middle East",
    codes: "IBC, ASCE 7, Eurocode 3, BS 5950, Dubai/Abu Dhabi Wind & Seismic",
    units: "Metric (SI — mm, kN, kg/MT)",
    timezoneOverlap: "Full UAE business hours (1.5 hrs ahead)",
    headline: "PEB Engineering & Tekla Detailing Support in UAE (Dubai & Abu Dhabi)",
    summary:
      "Fast-turnaround PEB structural design support, approval GA drawings, Tekla 3D models, and fabrication shop drawings for industrial zones across Dubai (JAFZA, DIP), Abu Dhabi (KIZAD), and Sharjah.",
    industries: ["Free-Zone Warehouses & Logistics Hubs", "Oil & Gas Support Facilities", "Cold Storage & Food Processing", "Industrial Factories"],
    deliverables: ["Municipality-Ready GA & Anchor Bolt Drawings", "Tekla 3D Clash-Free Model", "Built-Up Tapered Member Shop Drawings", "Erection Drawings & Bolt/MTO Lists"],
    faqs: [
      { q: "Can you support fast-track JAFZA and KIZAD warehouse deadlines?", a: "Yes. Our IST timezone overlaps almost completely with UAE working hours, allowing same-day RFI resolution and rapid revision cycles." },
      { q: "Do you detail built-up tapered sections common in UAE PEB sheds?", a: "Yes, we detail tapered columns, rafters, haunches, crane brackets, and secondary Z/C purlins with full weld symbols." },
    ],
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    region: "Middle East",
    codes: "SBC 301 / SBC 306, AISC 360, MBMA, ASCE 7",
    units: "Metric (SI — mm, kN, MT)",
    timezoneOverlap: "Full KSA business hours (2.5 hrs ahead)",
    headline: "PEB Design & Steel Detailing Services for Saudi Arabia (Riyadh, Dammam, Jeddah)",
    summary:
      "End-to-end PEB design support, STAAD structural models, Tekla 3D detailing, and fabrication packages tailored for Vision 2030 industrial, logistics, and MODON projects across Saudi Arabia.",
    industries: ["MODON Industrial City Factories", "Mega Logistics & Dry Ports", "EOT Crane Workshops", "Prefabricated Commercial Structures"],
    deliverables: ["SBC / AISC Design Support & Reactions", "Approval GA & Anchor Bolt Layouts", "Assembly & Part Shop Drawings", "BOQ, MTO & Erection Sequencing"],
    faqs: [
      { q: "Are your drawings formatted for Saudi industrial consultants and MODON approvals?", a: "Yes, we produce clean GA drawings, column reaction tables, and connection details structured for consultant review." },
      { q: "Can you handle high wind load and thermal expansion detailing?", a: "Yes, we account for Saudi wind zones, expansion joints, and slotted connections in our detailing." },
    ],
  },
  {
    slug: "uk",
    name: "United Kingdom",
    region: "Europe",
    codes: "Eurocode 3 (EN 1993), BS 5950, UK National Annex",
    units: "Metric (SI — mm, kN, kg)",
    timezoneOverlap: "Full UK afternoon & morning IST overlap",
    headline: "Structural Steel & PEB Detailing Services for United Kingdom",
    summary:
      "Accurate Tekla Structures 3D modelling, Eurocode-compliant connection detailing, GA drawings, and NC fabrication files for UK steelwork contractors and portal frame fabricators.",
    industries: ["Portal Frame Warehouses", "Agricultural & Storage Buildings", "Commercial & Retail Units", "Industrial Mezzanines"],
    deliverables: ["Tekla 3D Model & IFC Export", "Marking Plans & GA Drawings", "BS/EN Fabrication & Fitting Drawings", "NC1 / DXF & Bolt Summary Lists"],
    faqs: [
      { q: "Do you follow UK Eurocode 3 and BS steel section standards?", a: "Yes, we detail UKB/UKC sections, built-up portal frames, and metric fasteners per EN 1993 / BS standards." },
      { q: "How do you manage drawing revisions with UK project engineers?", a: "We track every revision with clear cloud marks, revision tables, and updated transmittal logs." },
    ],
  },
  {
    slug: "australia",
    name: "Australia",
    region: "Asia-Pacific",
    codes: "AS 4100, AS/NZS 1170, AS/NZS 4600",
    units: "Metric (SI — mm, kN, kg)",
    timezoneOverlap: "Morning/midday Australia overlap",
    headline: "PEB & Portal Frame Steel Detailing Services for Australia",
    summary:
      "Precision Tekla 3D steel detailing, workshop fabrication drawings, purlin/girt layouts, and erection plans for Australian shed builders, industrial fabricators, and structural consultants.",
    industries: ["Industrial Sheds & Workshops", "Mining & Resource Facilities", "Rural & Agricultural Sheds", "Logistics Warehouses"],
    deliverables: ["AS 4100 Shop & Assembly Drawings", "Tekla BIM / IFC Coordination Models", "CAM / NC1 & Plate Nesting DXF", "Erection & Anchor Bolt Plans"],
    faqs: [
      { q: "Are you familiar with Australian cold-formed purlin and cyclonic wind detailing?", a: "Yes, we detail C/Z purlins, bridging, fly bracing, and high-wind tie-down connections per project specifications." },
      { q: "Can we outsource overflow detailing during peak months?", a: "Yes, we work on per-project or dedicated monthly capacity for Australian fabricators." },
    ],
  },
  {
    slug: "canada",
    name: "Canada",
    region: "North America",
    codes: "CSA S16, NBCC, AISC / CISC",
    units: "Metric (SI) & Imperial",
    timezoneOverlap: "Morning & Evening Canada overlap",
    headline: "PEB & Structural Steel Detailing Outsourcing for Canada",
    summary:
      "High-accuracy Tekla 3D modelling, heavy snow-load PEB detailing, connection drawings, and fabrication packages for Canadian steel fabricators and metal building contractors.",
    industries: ["Heavy Snow-Load Warehouses", "Cold Storage & Agri-Processing", "Manufacturing & Crane Bays", "Commercial Steel Frames"],
    deliverables: ["GA & Anchor Bolt Plans", "Tekla 3D Model (.ifc)", "Shop & Fitting Drawings", "DSTV (.nc1), DXF & MTO Reports"],
    faqs: [
      { q: "Can you work in both Metric and Imperial for Canadian projects?", a: "Yes, we support both CSA Metric and Imperial standards depending on your shop and client requirements." },
    ],
  },
  {
    slug: "qatar",
    name: "Qatar",
    region: "Middle East",
    codes: "QCS, BS 5950, Eurocode 3, AISC / MBMA",
    units: "Metric (SI)",
    timezoneOverlap: "Full Qatar business hours",
    headline: "PEB Design & Detailing Support for Qatar (Doha & Mesaieed)",
    summary:
      "Consultant-grade GA drawings, Tekla 3D models, and fabrication shop drawings for logistics parks, industrial workshops, and storage facilities across Qatar.",
    industries: ["Logistics Parks & Warehouses", "Industrial Area Workshops", "Sports & Utility Sheds", "Cold Storage Facilities"],
    deliverables: ["Approval GA & Reaction Drawings", "Tekla 3D Clash-Free Models", "Built-Up Member Shop Drawings", "Erection Plans & MTO/BOQ"],
    faqs: [
      { q: "Do you provide full bolt lists and cladding/flashing schedules?", a: "Yes, our MTO/BOQ includes primary steel, secondary Z/C members, bolts, sheeting, and flashing." },
    ],
  },
  {
    slug: "oman",
    name: "Oman",
    region: "Middle East",
    codes: "AISC, MBMA, Eurocode 3, BS 5950",
    units: "Metric (SI)",
    timezoneOverlap: "Full Oman business hours",
    headline: "PEB Design & Steel Detailing Services for Oman (Muscat, Sohar, Duqm)",
    summary:
      "Reliable PEB design support, anchor bolt layouts, Tekla 3D modelling, and shop drawings for industrial estates and port logistics projects in Oman.",
    industries: ["Port & Free-Zone Warehouses", "Industrial Manufacturing Sheds", "Workshop & Crane Bays", "Multi-Span Storage Sheds"],
    deliverables: ["GA & Anchor Bolt Drawings", "Tekla 3D Detailing", "Shop & Connection Drawings", "Erection Drawings & BOQ"],
    faqs: [
      { q: "Can you detail coastal high-corrosion and wind-zone PEB structures?", a: "Yes, we detail galvanized secondary members, heavier baseplates, and wind bracing per your structural design." },
    ],
  },
  {
    slug: "singapore",
    name: "Singapore",
    region: "Asia-Pacific",
    codes: "SS EN 1993 (Eurocode 3), BS 5950",
    units: "Metric (SI)",
    timezoneOverlap: "Full Singapore business hours",
    headline: "Structural Steel & PEB Detailing Support for Singapore",
    summary:
      "High-precision Tekla BIM modelling, clash-free connection detailing, and fabrication drawings for Singapore industrial buildings, mezzanines, and logistics hubs.",
    industries: ["Logistics & Automated Warehouses", "Cleanroom & Industrial Sheds", "Mezzanine & Retrofit Steel", "Marine & Yard Workshops"],
    deliverables: ["BIM / IFC 3D Coordination Models", "GA & Marking Plans", "Shop & Assembly Drawings", "NC1 / DXF & Weight Schedules"],
    faqs: [
      { q: "Do you deliver IFC models ready for BIM coordination?", a: "Yes, every Tekla model is exported cleanly to IFC with accurate part marks, profiles, and bolt assemblies." },
    ],
  },
  {
    slug: "germany",
    name: "Germany & Europe",
    region: "Europe",
    codes: "Eurocode 3 (DIN EN 1993)",
    units: "Metric (SI)",
    timezoneOverlap: "Afternoon IST / Full European morning-afternoon",
    headline: "Eurocode Steel & PEB Detailing Outsourcing for Germany & Europe",
    summary:
      "Tekla Structures 3D steel detailing, workshop drawings, and DSTV/NC fabrication data for European steel hall builders and industrial contractors.",
    industries: ["Industrial Steel Halls", "Logistics & Warehouse Centers", "Agricultural Steel Structures", "Crane Runway Buildings"],
    deliverables: ["Tekla 3D Models (.ifc)", "Workshop & Assembly Drawings", "Erection & Anchor Plans", "DSTV (.nc1) & Material Lists"],
    faqs: [
      { q: "Do you support European steel profiles (IPE, HEA, HEB) and built-up PEB?", a: "Yes, we model both standard European rolled profiles and custom welded tapered PEB plates." },
    ],
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    region: "Asia-Pacific",
    codes: "MS EN 1993 (Eurocode 3), BS 5950, AISC",
    units: "Metric (SI)",
    timezoneOverlap: "Full Malaysia business hours",
    headline: "PEB Design & Tekla Detailing Services for Malaysia",
    summary:
      "Cost-effective, fast-turnaround PEB structural design support and Tekla shop drawings for factories, palm-oil/agri warehouses, and industrial parks across Malaysia.",
    industries: ["Factory & Manufacturing Sheds", "Logistics Warehouses", "EOT Crane Workshops", "Commercial & Canopy Structures"],
    deliverables: ["GA & Anchor Bolt Plans", "Tekla 3D Modelling", "Shop & Erection Drawings", "MTO / BOQ Schedules"],
    faqs: [
      { q: "What is the typical turnaround for a standard factory shed?", a: "Approval GA drawings are typically ready in 2–4 working days, followed by shop drawings after approval." },
    ],
  },
  {
    slug: "south-africa",
    name: "South Africa",
    region: "Africa",
    codes: "SANS 10162, BS 5950, Eurocode 3",
    units: "Metric (SI)",
    timezoneOverlap: "Full South Africa business hours",
    headline: "PEB & Portal Frame Steel Detailing for South Africa",
    summary:
      "Accurate Tekla 3D steel detailing, portal frame shop drawings, and MTO/BOQ estimation for industrial warehouses, mining sheds, and commercial steel projects in South Africa.",
    industries: ["Industrial & Mining Warehouses", "Portal Frame Factories", "Agricultural Sheds", "Distribution Centers"],
    deliverables: ["GA & Foundation Bolt Plans", "Tekla 3D Models", "Fabrication Shop Drawings", "Erection Plans & Cutting Lists"],
    faqs: [
      { q: "Can you work with our existing STAAD or structural engineer calculations?", a: "Yes, send us your structural model or markups and we will produce the complete Tekla model and shop drawings." },
    ],
  },
  {
    slug: "india",
    name: "India (Pan-India)",
    region: "India",
    codes: "IS 800:2007, IS 875, IS 1893, AISC / MBMA",
    units: "Metric (SI)",
    timezoneOverlap: "IST (9:30 AM – 7:00 PM)",
    headline: "PEB Structural Design & Tekla Detailing Services Across India",
    summary:
      "Complete PEB design support, GA & anchor bolt drawings, Tekla 3D models, shop drawings, and MTO/BOQ for PEB manufacturers, fabricators, and contractors across India.",
    industries: ["Industrial Factories & Sheds", "Warehousing & 3PL Parks", "EOT Crane Buildings", "Cold Storage & Agri Sheds"],
    deliverables: ["IS 800 / MBMA Design & Reactions", "Approval GA & Anchor Bolt Drawings", "Tekla 3D Model & Shop Drawings", "Erection Drawings & MTO/BOQ"],
    faqs: [
      { q: "Do you handle both small sheds and large multi-span industrial plants?", a: "Yes, from 50 MT workshops to 2,000+ MT multi-bay factory complexes." },
    ],
  },
  {
    slug: "delhi-ncr",
    name: "Delhi NCR (Gurugram, Noida, Faridabad)",
    region: "India",
    codes: "IS 800, IS 875 (Wind Zone 47 m/s), IS 1893 (Zone IV)",
    units: "Metric (SI)",
    timezoneOverlap: "IST",
    headline: "PEB Design & Detailing Support in Delhi NCR, Gurugram & Faridabad",
    summary:
      "Fast-turnaround PEB engineering, GA drawings, Tekla 3D detailing, and fabrication packages for NCR manufacturers, Bhiwadi/Manesar industrial plants, and logistics hubs.",
    industries: ["Auto & Ancillary Factories", "NCR Logistics Warehouses", "Mezzanine & Commercial Sheds", "EOT Crane Bays"],
    deliverables: ["GA & Anchor Bolt Plans", "Tekla 3D Model", "Shop & Connection Drawings", "MTO / BOQ & Erection Plans"],
    faqs: [
      { q: "Do you account for Seismic Zone IV detailing in Delhi NCR?", a: "Yes, we detail moment connections, bracing, and baseplates per your Zone IV structural design." },
    ],
  },
  {
    slug: "gujarat",
    name: "Gujarat (Ahmedabad, Surat, Vadodara, Rajkot)",
    region: "India",
    codes: "IS 800, IS 875 (Coastal Wind), IS 1893",
    units: "Metric (SI)",
    timezoneOverlap: "IST",
    headline: "PEB Design & Tekla Steel Detailing in Gujarat",
    summary:
      "Dedicated PEB detailing and structural design support for GIDC industrial units, textile & chemical factories, port warehouses, and heavy crane buildings across Gujarat.",
    industries: ["GIDC Manufacturing Plants", "Port & Chemical Warehouses", "Textile & Engineering Sheds", "Heavy Crane Buildings"],
    deliverables: ["GA & Anchor Bolt Drawings", "Tekla 3D Models", "Built-Up Shop Drawings", "Erection & MTO Schedules"],
    faqs: [
      { q: "Can you handle high-tonnage built-up sections for heavy crane sheds?", a: "Yes, we regularly detail 20T–50T+ EOT crane girders, brackets, and heavy built-up columns." },
    ],
  },
  {
    slug: "maharashtra",
    name: "Maharashtra (Mumbai, Pune, Nashik, Nagpur)",
    region: "India",
    codes: "IS 800, IS 875, IS 1893",
    units: "Metric (SI)",
    timezoneOverlap: "IST",
    headline: "PEB Design & Steel Detailing Services in Maharashtra (Mumbai & Pune)",
    summary:
      "Outsourced PEB design support, Tekla 3D modelling, and fabrication shop drawings for MIDC factories, Chakan/Bhiwandi warehouses, and MIHAN logistics facilities.",
    industries: ["MIDC Engineering Factories", "Bhiwandi & Chakan Warehouses", "Cold Storage & Pharma Sheds", "Multi-Span PEB Plants"],
    deliverables: ["Approval GA & Foundation Reactions", "Tekla 3D Modelling", "Shop & Assembly Drawings", "Erection Plans & BOQ"],
    faqs: [
      { q: "Do you work remotely with fabrication shops in Pune, Mumbai, and Nagpur?", a: "Yes, we deliver digital PDF, DWG, IFC, and NC files with live call/WhatsApp coordination." },
    ],
  },
  {
    slug: "uttar-pradesh",
    name: "Uttar Pradesh (Lucknow, Kanpur, Noida, Varanasi)",
    region: "India",
    codes: "IS 800, IS 875, IS 1893",
    units: "Metric (SI)",
    timezoneOverlap: "IST",
    headline: "PEB Design & Detailing Consultancy in Uttar Pradesh & Lucknow",
    summary:
      "Headquartered in Lucknow, SR Consultancy provides direct PEB structural design support, Tekla 3D modelling, shop drawings, and site coordination across Uttar Pradesh.",
    industries: ["Industrial Corridor Factories", "Agro & Cold Storage Sheds", "Logistics & Warehouse Hubs", "Institutional & Sports Sheds"],
    deliverables: ["PEB Design & GA Drawings", "Anchor Bolt Plans", "Tekla 3D Model & Shop Drawings", "Erection Drawings & MTO"],
    faqs: [
      { q: "Can we meet or coordinate directly with your Lucknow engineering team?", a: "Yes, we are based in Lucknow and support clients both locally in UP and worldwide." },
    ],
  },
  {
    slug: "rajasthan",
    name: "Rajasthan (Jaipur, Bhiwadi, Neemrana, Udaipur)",
    region: "India",
    codes: "IS 800, IS 875, IS 1893",
    units: "Metric (SI)",
    timezoneOverlap: "IST",
    headline: "PEB Design & Tekla Detailing Support in Rajasthan",
    summary:
      "Precision PEB engineering, GA plans, and Tekla fabrication drawings for RIICO industrial areas, stone/mineral processing sheds, and logistics warehouses in Rajasthan.",
    industries: ["RIICO Factory Sheds", "Marble & Mineral Processing Bays", "Warehouses & Cold Storages", "Solar & Utility Structures"],
    deliverables: ["GA & Anchor Bolt Layouts", "Tekla 3D Models", "Shop & Connection Drawings", "MTO / BOQ & Erection Plans"],
    faqs: [
      { q: "Do you detail dust-proof and heavy-ventilation industrial sheds?", a: "Yes, we detail roof monitors, ridge vents, turbo-ventilators, and sealed wall cladding frames." },
    ],
  },
];

export const solutions: SolutionPage[] = [
  {
    slug: "peb-warehouse-design-detailing",
    title: "PEB Warehouse Design & Detailing",
    shortTitle: "PEB Warehouses",
    summary:
      "Column-free clear-span and multi-span pre-engineered warehouse design support and Tekla detailing for logistics parks, 3PL hubs, and distribution centers worldwide.",
    keySpecs: [
      "Clear spans from 15m to 60m+ with minimal internal columns",
      "Dock leveller, rolling shutter, and canopy framing integrated in GA & shop drawings",
      "Sky-light, ridge vent, and roof-monitor openings detailed cleanly",
      "Optimized built-up tapered sections to reduce steel weight per sq.m",
    ],
    deliverables: ["Warehouse GA & Anchor Bolt Plan", "Tekla 3D Clash-Free Model", "Primary & Secondary Shop Drawings", "Erection Plan & Complete MTO/BOQ"],
    formats: ["PDF", "DWG", "IFC", "Tekla (.tekla)", "DSTV (.nc1)", "Excel BOQ"],
    faqs: [
      { q: "Can you optimize steel weight for large logistics warehouses?", a: "Yes. We optimize tapered flange/web thicknesses, purlin spacing, and bracing layouts to keep tonnage lean without compromising safety." },
      { q: "Do you include dock doors and canopy framing in the detailing?", a: "Yes, all framed openings, jambs, headers, and cantilevered dock canopies are modelled in 3D and detailed." },
    ],
  },
  {
    slug: "industrial-factory-shed-detailing",
    title: "Industrial Factory Shed Detailing",
    shortTitle: "Factory Sheds",
    summary:
      "Complete structural design support, Tekla 3D modelling, and workshop fabrication drawings for manufacturing plants, engineering workshops, and assembly lines.",
    keySpecs: [
      "Heavy equipment support framing, pipe racks, and service platforms",
      "Multi-bay layouts with expansion joint and valley gutter detailing",
      "High-bay ventilation, louver openings, and daylighting integration",
      "Full weld symbols, gusset plates, and splice connection detailing",
    ],
    deliverables: ["Approval GA Drawings", "Anchor Bolt & Pedestal Reaction Plan", "Assembly & Single-Part Shop Drawings", "Erection Marking Drawings"],
    formats: ["PDF", "DWG", "DXF", "IFC", "DSTV (.nc1)"],
    faqs: [
      { q: "Can you detail future expansion end-walls for phased factory growth?", a: "Yes, we detail expandable rigid end-frames so you can extend bays later without dismantling existing lines." },
    ],
  },
  {
    slug: "eot-crane-building-peb-design",
    title: "EOT Crane Building PEB Design & Detailing",
    shortTitle: "Crane Buildings",
    summary:
      "Specialized PEB design support and Tekla detailing for buildings housing 5 MT to 100 MT+ EOT, jib, or gantry cranes with zero rail-alignment clashes.",
    keySpecs: [
      "Corbel / crane bracket geometry, stiffeners, and surge-girder connections",
      "Crane runway beam detailing, rail clips, end-stops, and camber checks",
      "Fatigue-conscious weld detailing and stepped column splices",
      "Lateral deflection & crane clearance verification in 3D",
    ],
    deliverables: ["Crane Bracket & Runway Beam Drawings", "Stepped Column Shop Drawings", "GA & Clearance Cross-Sections", "Bolt, Clip & MTO Schedule"],
    formats: ["PDF", "DWG", "IFC", "NC1", "Excel MTO"],
    faqs: [
      { q: "What information do you need to detail a crane building?", a: "Crane capacity, span, hook height, wheel loads, crane class (M4–M8), and rail size—we handle the rest." },
    ],
  },
  {
    slug: "cold-storage-peb-engineering",
    title: "Cold Storage & Controlled-Atmosphere PEB Detailing",
    shortTitle: "Cold Storage PEB",
    summary:
      "Thermal-bridge-aware PEB design and Tekla detailing for cold storages, packhouses, and food-processing facilities using PUF/PIR insulated sandwich panels.",
    keySpecs: [
      "Sub-girt and thermal-break framing for insulated wall & ceiling panels",
      "Suspended evaporator unit, false-ceiling, and refrigeration pipe-rack loads",
      "Vapor-tight flashing, corner trim, and cold-room door framing details",
      "Condensation-free eaves and gutter detailing",
    ],
    deliverables: ["Insulated Panel Layout & GA", "Sub-Framing & Roof Load Drawings", "Tekla 3D Model & Shop Drawings", "Sheeting, Flashing & Fastener BOQ"],
    formats: ["PDF", "DWG", "IFC", "Excel BOQ"],
    faqs: [
      { q: "Do you detail the secondary framing for PUF/PIR sandwich panels?", a: "Yes, we detail girt spacing, sub-girts, and panel flashing schedules tailored to your panel thickness." },
    ],
  },
  {
    slug: "multi-span-steel-structure-detailing",
    title: "Multi-Span & Multi-Gable PEB Detailing",
    shortTitle: "Multi-Span PEB",
    summary:
      "Precision 3D detailing for wide multi-gable and multi-span steel structures with internal valley gutters, jack beams, and complex drainage slopes.",
    keySpecs: [
      "Internal column optimization and jack-beam / valley-beam splices",
      "High-capacity valley gutter and downspout framing details",
      "Balanced wind-bracing bays across multiple aisles",
      "Sequenced erection drawings for fast multi-bay assembly",
    ],
    deliverables: ["Multi-Bay GA & Column Grid", "Valley Gutter & Jack Beam Details", "Shop & Assembly Drawings", "Erection Sequence & MTO"],
    formats: ["PDF", "DWG", "IFC", "NC1"],
    faqs: [
      { q: "How do you prevent erection bottlenecks on multi-span buildings?", a: "We organize erection drawings bay-by-bay with clear piece marks, crane sequence notes, and bolt packing lists." },
    ],
  },
  {
    slug: "mezzanine-floor-steel-detailing",
    title: "Mezzanine Floor & Industrial Platform Detailing",
    shortTitle: "Mezzanine Floors",
    summary:
      "Heavy-duty structural steel mezzanine floors, warehouse racking platforms, and equipment decks detailed in Tekla for fast bolted site installation.",
    keySpecs: [
      "Primary/secondary joist framing for 3 kN/m² to 15 kN/m²+ live loads",
      "Metal deck, chequered plate, or grating floor framing details",
      "Staircase, handrail, toe-board, and pallet-gate detailing",
      "Column-to-main-frame clearance and bolted splice connections",
    ],
    deliverables: ["Mezzanine Framing Plan", "Stair & Handrail Shop Drawings", "Beam/Joist Assembly Drawings", "Decking & Bolt BOQ"],
    formats: ["PDF", "DWG", "DXF", "IFC"],
    faqs: [
      { q: "Can you detail a mezzanine inside an existing warehouse?", a: "Yes, we design independent-column mezzanines that avoid overloading existing PEB frames." },
    ],
  },
  {
    slug: "tekla-connection-design-outsourcing",
    title: "Tekla Connection Design & Shop Drawing Outsourcing",
    shortTitle: "Connection & Shop Drawings",
    summary:
      "Dedicated Tekla Structures connection engineering, moment/shear splice detailing, and shop-ready fabrication drawings for global steel fabricators.",
    keySpecs: [
      "AISC, Eurocode 3, and IS 800 bolted & welded connection detailing",
      "End-plate moment connections, haunches, and gusseted bracing",
      "Zero-clash bolt access and weld-clearance checks in 3D",
      "Shop-floor-friendly single-part and assembly sheets",
    ],
    deliverables: ["Connection Calculation Summary", "Single-Part & Assembly Sheets", "Bolt & Weld Schedules", "NC1 / DXF CNC Files"],
    formats: ["PDF", "DWG", "Tekla", "IFC", "NC1", "DXF"],
    faqs: [
      { q: "Can you match our workshop's exact drawing template and numbering format?", a: "Yes, we configure Tekla templates, part prefixes, and title blocks to match your shop standards." },
    ],
  },
  {
    slug: "anchor-bolt-ga-drawing-services",
    title: "PEB GA & Anchor Bolt Drawing Services",
    shortTitle: "GA & Anchor Bolt Plans",
    summary:
      "Clear, consultant-ready General Arrangement (GA) drawings and foundation anchor bolt plans so civil and steel teams stay 100% aligned from day one.",
    keySpecs: [
      "Exact column grid, baseplate dimensions, and anchor bolt projections",
      "Pedestal reaction tables (Fx, Fy, Fz, Mx, My) for civil foundation design",
      "Roof plan, wall elevations, bracing bays, and cross-sections",
      "Fast turnaround for client/consultant approval cycles",
    ],
    deliverables: ["Approval GA Package", "Anchor Bolt Layout & Template Details", "Foundation Reaction Schedule", "Revision-Tracked PDFs & DWGs"],
    formats: ["PDF", "DWG"],
    faqs: [
      { q: "How fast can you deliver an Anchor Bolt Plan so civil work can start?", a: "Typically within 24–72 hours once building dimensions and design loads are confirmed." },
    ],
  },
  {
    slug: "steel-mto-boq-estimation-services",
    title: "Steel MTO, BOQ & Estimation Support Services",
    shortTitle: "MTO & BOQ Estimation",
    summary:
      "Accurate Material Take-Off (MTO), Bill of Quantities (BOQ), and plate/section cutting lists for tender bidding, procurement, and cost control.",
    keySpecs: [
      "Itemized weights for built-up plates, hot-rolled sections, and Z/C purlins",
      "Exact fastener counts (high-strength bolts, anchor bolts, self-drilling screws)",
      "Roof/wall sheeting, translucent panels, gutters, and flashing area take-offs",
      "Zero guesswork—extracted directly from Tekla 3D models",
    ],
    deliverables: ["Primary & Secondary Steel MTO", "Bolt & Fastener Schedule", "Cladding & Accessories BOQ", "Plate Nesting Summary"],
    formats: ["Excel (.xlsx)", "PDF", "CSV"],
    faqs: [
      { q: "Can you provide preliminary MTOs during the bidding/tender stage?", a: "Yes, we help contractors and PEB suppliers estimate accurate steel tonnage before bid submission." },
    ],
  },
  {
    slug: "commercial-showroom-peb-design",
    title: "Commercial Showroom, Hangar & Sports Shed PEB Design",
    shortTitle: "Showrooms & Hangars",
    summary:
      "Aesthetic, wide-span PEB design and detailing for auto showrooms, retail complexes, aircraft hangars, and indoor sports arenas.",
    keySpecs: [
      "Architectural facade framing, ACP/glazing sub-frames, and entrance canopies",
      "Wide clear-span trusses or tapered frames for unobstructed floor plates",
      "Acoustic/insulated roof assemblies and concealed gutter detailing",
      "Clean exposed-steel connection detailing",
    ],
    deliverables: ["Architectural-Coordinated GA", "Facade & Canopy Framing Details", "Tekla 3D Model & Shop Drawings", "Erection Plans"],
    formats: ["PDF", "DWG", "IFC"],
    faqs: [
      { q: "Do you coordinate PEB steel with architectural glazing and ACP facades?", a: "Yes, we model facade sub-frames and clearances directly against the architect's drawings." },
    ],
  },
  {
    slug: "peb-design-company-near-me",
    title: "PEB Design & Tekla Detailing Company Near You (Worldwide Remote Delivery)",
    shortTitle: "PEB Company Near Me",
    summary:
      "Looking for a reliable PEB design consultant or Tekla steel detailer near you? SR Consultancy delivers fast, code-compliant engineering and shop drawings anywhere in the world—with local timezone overlap.",
    keySpecs: [
      "Instant digital delivery across USA, UAE, Saudi Arabia, UK, Australia, Canada, Singapore & India",
      "Compliant with local regional codes: AISC, MBMA, Eurocode 3, BS 5950, AS 4100 & IS 800",
      "Both Imperial (ft-in) and Metric (SI) drawing standards supported",
      "Direct engineer access via WhatsApp, email & video calls for same-day revisions",
    ],
    deliverables: ["Local-Code GA & Anchor Bolt Plans", "Tekla 3D BIM / IFC Model", "Shop & Erection Drawings", "Complete MTO / BOQ"],
    formats: ["PDF", "DWG", "IFC", "Tekla", "NC1", "DXF"],
    faqs: [
      { q: "How does remote PEB design work if we are in another country or city?", a: "Send your site dimensions, sketches, or STAAD file online. We deliver approval GA drawings within days and coordinate revisions live in your timezone." },
      { q: "Can we start with a small pilot shed before a larger contract?", a: "Yes, many fabricators start with one warehouse or factory bay to verify our drawing quality and turnaround." },
    ],
  },
  {
    slug: "outsource-tekla-steel-detailing",
    title: "Outsource Tekla Steel Detailing & Fabrication Drawings Worldwide",
    shortTitle: "Outsource Tekla Detailing",
    summary:
      "Scale your fabrication shop capacity without adding fixed payroll. Outsource Tekla 3D modelling, connection detailing, single-part/assembly sheets, and CNC NC1 files to SR Consultancy.",
    keySpecs: [
      "40–60% lower engineering cost compared to in-house overhead",
      "Custom title blocks, part prefixes & layer standards matched to your workshop",
      "Clash-checked 3D Tekla models exported to IFC for pre-fabrication review",
      "Strict NDA protection and dedicated project confidentiality",
    ],
    deliverables: ["Custom-Templated Shop Drawings", "Single-Part & Assembly Sheets", "Bolt, Weld & Cutting Lists", "DSTV (.nc1) & Plate DXF Files"],
    formats: ["Tekla", "IFC", "NC1", "DXF", "DWG", "PDF"],
    faqs: [
      { q: "Can you use our company's exact Tekla drawing template and numbering system?", a: "Yes. Share your template or sample shop drawing once, and we match your numbering and title block." },
    ],
  },
  {
    slug: "hire-peb-structural-engineer",
    title: "Hire Dedicated PEB Structural Engineer & Tekla Detailer",
    shortTitle: "Hire PEB Engineer",
    summary:
      "Need dedicated PEB design and detailing capacity for ongoing tenders, warehouses, and industrial projects? Engage SR Consultancy on a per-project or monthly retainer basis.",
    keySpecs: [
      "Flexible per-project, per-MT, or dedicated monthly engineering engagement",
      "Experienced team across STAAD.Pro, Tekla Structures, and AutoCAD",
      "Fast turnaround for tender-stage MTO/BOQ estimation and GA proposals",
      "Reliable revision support through erection handover",
    ],
    deliverables: ["Tender & Proposal GA Drawings", "Preliminary & Final Steel MTO", "Full Fabrication & Erection Packages", "RFI & Site Query Support"],
    formats: ["PDF", "DWG", "IFC", "Excel BOQ"],
    faqs: [
      { q: "How quickly can a dedicated PEB detailer start on our project?", a: "Typically within 24 hours of confirming scope and receiving input drawings or loads." },
    ],
  },
  {
    slug: "peb-design-and-detailing-cost",
    title: "PEB Structural Design & Steel Detailing Cost, Pricing & Turnaround",
    shortTitle: "PEB Detailing Cost",
    summary:
      "Transparent, competitive pricing for PEB structural design support, GA drawings, Tekla 3D modelling, and shop fabrication packages—tailored to your tonnage, complexity, and timeline.",
    keySpecs: [
      "Clear fixed-scope quotes before work begins—no surprise hourly overruns",
      "Quote options per sq.m / sq.ft, per metric ton (MT), or fixed project fee",
      "GA & Anchor Bolt packages typically delivered in 2–4 working days",
      "Full Tekla 3D + Shop Drawing turnaround matched to your fabrication schedule",
    ],
    deliverables: ["Itemized Scope & Fixed Quote", "Milestone Delivery Schedule", "Revision Policy Clarity", "Full Digital Drawing Package"],
    formats: ["PDF", "DWG", "IFC", "NC1", "Excel"],
    faqs: [
      { q: "What do you need to give an accurate PEB detailing quote?", a: "Just share building length, width, eave height, crane loads (if any), location/design code, and which drawings you need." },
    ],
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "aisc-vs-is800-vs-eurocode3-peb-design",
    title: "AISC 360 vs IS 800 vs Eurocode 3: Key Differences in Global PEB Design & Detailing",
    category: "Design Codes",
    readTime: "6 min read",
    publishedAt: "2026-12-20",
    excerpt:
      "How structural design codes across the USA, Middle East, Europe, and India affect tapered member sizing, bolt grades, wind loads, and Tekla detailing deliverables.",
    keywords: ["AISC 360 vs IS 800", "Eurocode 3 PEB design", "global PEB standards", "MBMA steel detailing"],
    sections: [
      {
        heading: "Why Design Code Alignment Matters for International PEB Projects",
        paragraphs: [
          "Pre-engineered steel buildings look similar worldwide, but the governing design code dictates section slenderness limits, wind/seismic load combinations, weld sizing, and bolt grades.",
          "When fabricators or EPC contractors outsource detailing, using the wrong bolt standard (e.g., ASTM A325 vs ISO 8.8) or unit system creates costly delays on site.",
        ],
      },
      {
        heading: "Regional Code Snapshot",
        paragraphs: ["Here is how the three major global code families compare in daily PEB engineering:"],
        bullets: [
          "USA & Americas (AISC 360 / MBMA / ASCE 7): Imperial units (ft-in, kips), ASTM A572 Gr. 50 / A992 steel, ASTM F3125 A325/A490 bolts.",
          "Europe, UK & APAC (Eurocode 3 / EN 1993 / AS 4100): Metric SI units, S275/S355 steel grades, Class 8.8/10.9 metric bolts, strict buckling checks.",
          "India & Middle East (IS 800:2007 / SBC / IBC): Limit state design, high-tensile 345 MPa built-up plates, 8.8/10.9 bolts, and local wind/seismic zone factors.",
        ],
      },
    ],
    faqs: [
      { q: "Can SR Consultancy detail projects in both Imperial and Metric codes?", a: "Yes. We configure Tekla environments for US Imperial (AISC), Eurocode Metric, Australian AS 4100, and Indian IS 800 standards." },
    ],
  },
  {
    slug: "tekla-structures-3d-modelling-zero-rework",
    title: "How Tekla Structures 3D Modelling Eliminates Site Rework in PEB Construction",
    category: "Tekla 3D BIM",
    readTime: "5 min read",
    publishedAt: "2026-12-18",
    excerpt:
      "Why 2D CAD shop drawings often cause bolt-hole mismatches and crane clashes—and how a clash-checked Tekla 3D model saves weeks on site.",
    keywords: ["Tekla Structures PEB", "zero site rework steel detailing", "clash detection Tekla"],
    sections: [
      {
        heading: "The Hidden Cost of 2D-Only Shop Drawings",
        paragraphs: [
          "In 2D CAD detailing, purlin cleats, flange stiffeners, and diagonal bracing gussets are drawn on separate sheets. A 15 mm mismatch often goes unnoticed until steel arrives at the construction site.",
        ],
      },
      {
        heading: "What 3D Clash Checking Catches Before Fabrication",
        paragraphs: ["In Tekla Structures, every plate, bolt, and weld exists in true 3D coordinates:"],
        bullets: [
          "Bolt wrench clearances inside tight haunch and end-plate corners",
          "Bracing rod clashes with door frames, louvers, and crane brackets",
          "Automatic, 100% consistent MTO/BOQ weights directly from the model",
          "Direct NC1/DXF exports for CNC plasma and drilling lines",
        ],
      },
    ],
    faqs: [
      { q: "Do clients get to view the 3D model before fabrication starts?", a: "Yes, we share lightweight IFC/Trimble Connect 3D views so your team can inspect connections before shop release." },
    ],
  },
  {
    slug: "ga-vs-shop-vs-erection-drawings-explained",
    title: "GA vs Shop vs Erection Drawings: What Each PEB Drawing Does",
    category: "PEB Basics",
    readTime: "5 min read",
    publishedAt: "2026-12-15",
    excerpt:
      "A clear breakdown of General Arrangement (GA), Fabrication Shop, and Site Erection drawings—and when each set is issued during a PEB project.",
    keywords: ["GA drawing vs shop drawing", "PEB erection drawings", "steel detailing deliverables"],
    sections: [
      {
        heading: "Three Drawing Stages, Three Different Teams",
        paragraphs: [
          "Every successful PEB project moves through three distinct drawing packages: Approval (GA), Fabrication (Shop), and Installation (Erection).",
        ],
        bullets: [
          "GA & Anchor Bolt Drawings: For owners, consultants, and civil contractors to approve dimensions and cast foundations.",
          "Shop / Fabrication Drawings: For the steel workshop—showing every cut length, plate thickness, hole diameter, and weld.",
          "Erection Drawings: For the site rigging crew—showing grid locations, piece marks, bolt sizes, and assembly sequence.",
        ],
      },
    ],
    faqs: [
      { q: "Can we order only GA drawings or only Shop drawings?", a: "Yes. You can engage SR Consultancy for the full package or only the specific stage you need." },
    ],
  },
  {
    slug: "peb-anchor-bolt-plan-common-site-mistakes",
    title: "5 Common Anchor Bolt Plan Mistakes in PEB Projects (And How to Avoid Them)",
    category: "Site Engineering",
    readTime: "4 min read",
    publishedAt: "2026-12-12",
    excerpt:
      "Anchor bolts are cast weeks before steel arrives. Here are the five most expensive foundation-to-steel alignment errors and how proper detailing prevents them.",
    keywords: ["PEB anchor bolt drawing", "foundation bolt mistakes", "baseplate detailing"],
    sections: [
      {
        heading: "Why Anchor Bolt Accuracy Is Critical",
        paragraphs: [
          "Once concrete cures around anchor bolts, fixing a rotated baseplate or wrong projection height requires coring and chemical anchoring.",
        ],
        bullets: [
          "Confusing center-to-center building width with outer-flange-to-outer-flange width",
          "Insufficient bolt projection above the top of concrete for double nuts and washers",
          "Missing steel template plates during concrete pouring",
          "Outdated revision used on site after a crane or door-bay change",
          "Ignoring pedestal edge distances for high-uplift wind columns",
        ],
      },
    ],
    faqs: [
      { q: "Do you include anchor bolt template details in your drawings?", a: "Yes, every anchor bolt package includes bolt assembly details, projection heights, and steel setting templates." },
    ],
  },
  {
    slug: "outsourcing-peb-steel-detailing-cost-timeline",
    title: "How Outsourcing PEB & Tekla Detailing Cuts Costs and Speeds Up Delivery",
    category: "Outsourcing Guide",
    readTime: "5 min read",
    publishedAt: "2026-12-10",
    excerpt:
      "Why steel fabricators in the USA, Middle East, UK, and Australia partner with specialized offshore PEB detailing teams to scale capacity without fixed overhead.",
    keywords: ["outsource PEB detailing", "offshore Tekla detailing", "steel detailing cost savings"],
    sections: [
      {
        heading: "Elastic Engineering Capacity for Peak Fabrication Loads",
        paragraphs: [
          "Maintaining a large in-house detailing department during slow months hurts margins, while turning away urgent projects during peak months loses revenue.",
          "Partnering with a dedicated PEB detailing consultancy gives you experienced Tekla detailers on demand—with overnight or same-day turnaround.",
        ],
      },
    ],
    faqs: [
      { q: "How do you protect client confidentiality and NDA drawings?", a: "We sign strict NDAs, never reuse client designs, and share files exclusively over secure channels." },
    ],
  },
  {
    slug: "eot-crane-building-peb-design-checklist",
    title: "EOT Crane Building PEB Design Checklist: 7 Inputs Before Modelling Starts",
    category: "Crane Buildings",
    readTime: "4 min read",
    publishedAt: "2026-12-08",
    excerpt:
      "Avoid crane runway clashes and bracket redesigns by confirming these 7 essential crane parameters before starting your PEB structural model.",
    keywords: ["EOT crane PEB design", "crane bracket detailing", "crane runway beam PEB"],
    sections: [
      {
        heading: "Essential Crane Data for Zero-Revision Detailing",
        paragraphs: ["Before detailing a crane bay, confirm these inputs with the crane supplier:"],
        bullets: [
          "Crane capacity (MT/Tons) and duty class",
          "Crane bridge span (rail center-to-center) vs building grid width",
          "Minimum hook height and trolley clearance to rafter bottom flange",
          "Maximum static & dynamic wheel loads + longitudinal braking force",
          "Crane rail section profile and clip/pad requirement",
        ],
      },
    ],
    faqs: [
      { q: "Can you coordinate directly with our crane vendor's GA drawing?", a: "Yes, send us the crane vendor's GA sheet and we will integrate all clearances into the Tekla model." },
    ],
  },
  {
    slug: "how-to-prepare-peb-mto-boq-accurately",
    title: "How to Prepare an Accurate PEB MTO & BOQ Without Material Shortages",
    category: "Estimation",
    readTime: "4 min read",
    publishedAt: "2026-12-05",
    excerpt:
      "Learn how model-driven Material Take-Offs (MTO) eliminate under-ordering of high-tensile plates, Z/C purlins, and structural bolts.",
    keywords: ["PEB MTO BOQ", "steel estimation take-off", "PEB material list"],
    sections: [
      {
        heading: "From Approximate Tonnage to Exact Cutting Lists",
        paragraphs: [
          "Rule-of-thumb sq.m estimates work for early budgets, but procurement requires exact plate widths, coil thicknesses, and bolt lengths extracted from a 3D model.",
        ],
      },
    ],
    faqs: [
      { q: "Do your MTOs separate primary plates, hot-rolled sections, and cold-formed purlins?", a: "Yes, every MTO is categorized by steel grade, profile, thickness, and coating." },
    ],
  },
  {
    slug: "cold-storage-peb-insulated-panel-detailing",
    title: "Cold Storage PEB Detailing: Managing Thermal Bridges & Insulated Panels",
    category: "Specialized PEB",
    readTime: "4 min read",
    publishedAt: "2026-12-02",
    excerpt:
      "Key structural and cladding detailing considerations for PUF/PIR cold storage buildings, packhouses, and temperature-controlled warehouses.",
    keywords: ["cold storage PEB", "PUF panel steel detailing", "insulated warehouse PEB"],
    sections: [
      {
        heading: "Detailing Beyond Standard Warehouses",
        paragraphs: [
          "Cold storage buildings carry suspended evaporator loads, vapor-barrier requirements, and strict sub-girt tolerances for thick PUF/PIR panels.",
        ],
      },
    ],
    faqs: [
      { q: "Can you detail ceiling suspension grids for cold rooms?", a: "Yes, we model and detail ceiling hanger framing and refrigeration pipe supports." },
    ],
  },
];
