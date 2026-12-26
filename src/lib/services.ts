export type IconKey = "design" | "ga" | "tekla" | "shop" | "conn" | "erect" | "mto" | "coord";

export type Service = {
  slug: string;
  icon: IconKey;
  title: string;
  short: string;
  intro: string;
  who: string;
  gets: string[];
  needs: string[];
  formats: string[];
  stage: string;
  faqs: { q: string; a: string }[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "peb-structural-design",
    icon: "design",
    title: "PEB Structural Design Support",
    short: "Frame design support for main frames, end walls, bracing and secondary members.",
    intro:
      "Good detailing starts with a sound frame. We support your design team with the main frame, end wall, bracing and secondary member design for pre-engineered buildings, so the steel is safe and not heavier than it needs to be.",
    who: "PEB manufacturers who need extra design hands, and contractors who need a frame checked before ordering.",
    gets: [
      "Main frame member sizes (tapered columns and rafters)",
      "End wall frame and wind column sizes",
      "Roof and wall bracing layout",
      "Purlin and girt sizes and spacing",
      "Support reactions for the foundation designer",
      "Design summary you can share with the client",
    ],
    needs: [
      "Building width, length, eave height and roof slope",
      "Bay spacing and any column-free areas",
      "Location (for wind and seismic data) and the code to follow",
      "Crane, mezzanine or extra roof loads, if any",
      "Sheeting type and any special openings",
    ],
    formats: ["PDF design summary", "Reaction tables (PDF / Excel)", "Frame sketches (PDF / DWG)"],
    stage: "Before drawings: the frame is settled here.",
    faqs: [
      { q: "Which design code do you follow?", a: "We work to the code your project and client ask for. Tell us at the start and we keep to it all the way through." },
      { q: "Can you check a design someone else made?", a: "Yes. Send us the frame and loads and we will review the sizes and point out anything that needs a second look." },
    ],
    related: ["ga-drawings", "tekla-3d-modelling"],
  },
  {
    slug: "ga-drawings",
    icon: "ga",
    title: "General Arrangement (GA) Drawings",
    short: "Plans, elevations, sections and anchor bolt layouts for approval and site.",
    intro:
      "The GA set is the first thing your client approves and the first thing the site team needs. We draw clear plans, elevations, sections and anchor bolt layouts so everyone agrees on the building before steel is made.",
    who: "Anyone who needs client approval fast, and civil teams who must cast foundations before steel arrives.",
    gets: [
      "Anchor bolt plan with bolt sizes, projections and setting details",
      "Column layout and grid plan",
      "Roof framing plan (rafters, purlins, bracing)",
      "Side and end wall elevations with openings",
      "Cross sections with key levels",
      "Sheeting and trim layout for approval",
    ],
    needs: ["Approved frame sizes or design summary", "Building layout with grids", "Door, window and opening sizes", "Client or architect drawings, if any"],
    formats: ["PDF (for approval)", "DWG (for your team)"],
    stage: "First issue: approval and foundations.",
    faqs: [
      { q: "Why is the anchor bolt plan sent first?", a: "Foundations take the longest on site. Sending the anchor bolt plan early lets the civil work start while steel is still being made." },
      { q: "Do you make GA drawings for approval only?", a: "Yes, we can issue an approval set first and the final GA set after the client signs off." },
    ],
    related: ["peb-structural-design", "erection-drawings"],
  },
  {
    slug: "tekla-3d-modelling",
    icon: "tekla",
    title: "Tekla Structures 3D Modelling",
    short: "A full 3D model of every member, plate and bolt, ready to make drawings from.",
    intro:
      "We build the complete building in Tekla Structures: every column, rafter, purlin, plate and bolt. Clashes and missing parts show up on screen, not on site, and every drawing and list is taken straight from the same model.",
    who: "Teams who want drawings that always match each other, and clients who like to see the building in 3D before it is made.",
    gets: [
      "Full Tekla model with primary and secondary steel",
      "All connections, plates and bolts modelled",
      "Clash and missing-part checks",
      "3D views for client meetings",
      "Model updates with every revision",
    ],
    needs: ["Approved GA drawings or design summary", "Connection standards you prefer (if any)", "Member profiles your factory uses"],
    formats: ["Tekla model (on request)", "IFC export", "3D PDF / images", "Reports from the model"],
    stage: "The heart of detailing: every drawing comes from here.",
    faqs: [
      { q: "Why model in 3D instead of drawing in 2D?", a: "Because the shop drawings, erection drawings and quantities all come from one model, they cannot disagree with each other. Changes flow through every sheet." },
      { q: "Can we get the model file?", a: "Yes, we can share the model or an IFC export so your team or other trades can use it." },
    ],
    related: ["shop-fabrication-drawings", "connection-detailing"],
  },
  {
    slug: "shop-fabrication-drawings",
    icon: "shop",
    title: "Shop & Fabrication Drawings",
    short: "Part and assembly drawings with sizes, cuts and holes for your workshop.",
    intro:
      "Your workshop needs exact sizes, not guesses. We make assembly and single-part drawings with every cut, hole, weld and part mark, so plates can be cut and members welded without stopping to ask.",
    who: "Fabricators and PEB factories that want drawings their workshop can use straight away.",
    gets: [
      "Assembly drawings for columns, rafters and built-up members",
      "Single-part drawings for plates and cleats",
      "Hole, cut and weld details",
      "Part marks matching the erection drawings",
      "Purlin and girt cutting lists",
    ],
    needs: ["Approved Tekla model or GA set", "Your plate and profile stock sizes", "Workshop drawing style or title block (if any)"],
    formats: ["PDF", "DWG", "NC / DSTV files for CNC (on request)"],
    stage: "Fabrication: steel is cut from these sheets.",
    faqs: [
      { q: "Can you use our title block and part mark style?", a: "Yes. Send a sample sheet and we will match it so the drawings look like they came from your own office." },
      { q: "Do you give CNC files?", a: "We can export NC / DSTV files from the model on request." },
    ],
    related: ["tekla-3d-modelling", "mto-boq"],
  },
  {
    slug: "connection-detailing",
    icon: "conn",
    title: "Connection & Detailing Drawings",
    short: "End plates, base plates, splices and bracing connections, detailed clearly.",
    intro:
      "Most site trouble starts at a connection. We detail base plates, haunch and ridge end plates, splices, bracing cleats and purlin cleats clearly, with bolt grades, edge distances and weld sizes shown.",
    who: "Teams who want connections sorted before fabrication, and site crews who want fewer surprises.",
    gets: [
      "Base plate and anchor bolt connection details",
      "Haunch, ridge and splice end plate details",
      "Bracing and flange brace connections",
      "Purlin, girt and sag rod cleat details",
      "Bolt schedule with grades and quantities",
    ],
    needs: ["Member forces or approved design", "Bolt grades and sizes you stock", "Any standard connection book you follow"],
    formats: ["PDF", "DWG"],
    stage: "Between design and fabrication.",
    faqs: [
      { q: "Do you design the connections or only draw them?", a: "We detail connections to the forces and standards you give us, and support the design check when you need it." },
    ],
    related: ["shop-fabrication-drawings", "peb-structural-design"],
  },
  {
    slug: "erection-drawings",
    icon: "erect",
    title: "Erection Drawings",
    short: "Marked layouts that show the crew which piece goes where, and in what order.",
    intro:
      "On site, the crew needs to know which piece goes where. Our erection drawings show every member by its part mark on plans and elevations, with bolt lists and sequence notes, so the building goes up in the right order.",
    who: "Erection contractors and site engineers, and factories who send steel to sites far away.",
    gets: [
      "Anchor bolt setting plan",
      "Column and rafter erection plans with part marks",
      "Roof and wall secondary member layouts",
      "Bracing and sag rod layouts",
      "Sheeting, trim and flashing layouts",
      "Field bolt lists per connection",
    ],
    needs: ["Approved model or shop drawings", "Site access or crane limits (if any)", "Sheeting and accessory details"],
    formats: ["PDF (print-ready A1 / A3)", "DWG"],
    stage: "Site: steel goes up from these sheets.",
    faqs: [
      { q: "Can you show the erection sequence?", a: "Yes, we can add sequence notes or staged views for complex buildings." },
    ],
    related: ["ga-drawings", "mto-boq"],
  },
  {
    slug: "mto-boq",
    icon: "mto",
    title: "Material Take-Off & BOQ Support",
    short: "Steel quantities, bolts and sheeting from the model, for buying and tenders.",
    intro:
      "Buying steel and pricing a tender both need honest numbers. We take quantities straight from the model: steel by profile and weight, plates, bolts, purlins, sheeting and accessories.",
    who: "Estimators pricing tenders, and purchase teams ordering steel and bolts.",
    gets: [
      "Steel weight by member type and profile",
      "Plate list with sizes and weights",
      "Bolt, nut and washer list",
      "Purlin, girt and sag rod list",
      "Sheeting, trims and accessories quantities",
      "BOQ in your format for tenders",
    ],
    needs: ["Model or GA drawings", "Your BOQ format (if any)", "Rates (only if you want a priced BOQ)"],
    formats: ["Excel", "PDF"],
    stage: "Before buying, and at tender time.",
    faqs: [
      { q: "Can you do a quick take-off for a tender?", a: "Yes. From a GA or concept layout we can give an early quantity estimate, then a final take-off from the full model." },
    ],
    related: ["tekla-3d-modelling", "shop-fabrication-drawings"],
  },
  {
    slug: "design-coordination",
    icon: "coord",
    title: "Design Coordination & Technical Support",
    short: "We work with your design, factory and site teams until the job is done.",
    intro:
      "Drawings change. Clients ask for one more door, the site finds a problem, the factory runs out of a size. We stay with the project, update the model and drawings, and answer technical questions from site.",
    who: "Project managers who want one point of contact for all drawing changes.",
    gets: [
      "Revision handling with clear revision clouds and logs",
      "Answers to site and factory questions",
      "Coordination with architects and civil teams",
      "As-built drawing updates",
    ],
    needs: ["The change or question, with marked-up drawings or photos", "Who needs to approve the change"],
    formats: ["Revised PDF / DWG", "Revision log"],
    stage: "From first drawing to handover.",
    faqs: [
      { q: "How are revisions tracked?", a: "Every changed sheet gets a revision letter, a cloud around the change and a line in the revision log, so nobody builds from an old sheet." },
    ],
    related: ["erection-drawings", "ga-drawings"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
