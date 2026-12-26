export const journey = [
  { short: "Foundation", title: "Site & anchor bolts", text: "It starts on paper. From your site layout, building size and loads we prepare the General Arrangement and Anchor Bolt drawings, so foundations and bolts are ready, in the right place, before any steel arrives.", chips: ["GA Drawings", "Anchor Bolt Plan", "Column grid"], service: "ga-drawings" },
  { short: "Columns", title: "Main columns go up", text: "Tapered or straight columns are sized at the design stage. Base plates, stiffeners and bolt patterns are worked out to match the anchor bolts already cast on site.", chips: ["Structural design support", "Base plate details"], service: "peb-structural-design" },
  { short: "Rafters", title: "Rafters complete the frames", text: "Each column and rafter pair makes one portal frame. We model them in Tekla Structures with haunch and ridge connections, so every bolt hole lines up.", chips: ["Tekla 3D model", "End plate connections"], service: "tekla-3d-modelling" },
  { short: "Bracing", title: "Bracing keeps it steady", text: "Roof and wall bracing hold the frames against wind and keep them square. We lay out the bracing bays and detail each connection.", chips: ["Bracing layout", "Connection details"], service: "connection-detailing" },
  { short: "Purlins", title: "Purlins & girts", text: "Z and C purlins on the roof, girts on the walls. These come with shop and fabrication drawings, and every piece is counted in the material take-off.", chips: ["Shop drawings", "MTO & BOQ"], service: "shop-fabrication-drawings" },
  { short: "Sheeting", title: "Roof & wall sheeting", text: "Sheeting, trims and flashing close the building in. Erection drawings show the crew which piece goes where, and in what order.", chips: ["Sheeting layout", "Erection drawings"], service: "erection-drawings" },
  { short: "Handover", title: "Ready for handover", text: "Doors, skylights and the ridge vent finish the building. All along, we stay on hand for changes, site questions and final revisions.", chips: ["Design coordination", "As-built revisions"], service: "design-coordination" },
];

export const audiences = [
  {
    key: "manufacturer",
    label: "PEB Manufacturer",
    headline: "Extra design and detailing hands when orders pile up",
    pains: ["Too many enquiries, not enough detailers", "Approval drawings needed in days", "Workshop waiting for shop drawings"],
    help: ["Approval GA sets for your sales team", "Full Tekla model and shop drawings in your title block", "MTO for purchase and costing"],
    cta: "/services/shop-fabrication-drawings/",
  },
  {
    key: "contractor",
    label: "Contractor",
    headline: "Drawings that keep civil and steel teams in step",
    pains: ["Foundations cast before steel details are final", "Anchor bolts in the wrong place", "No clear erection plan on site"],
    help: ["Anchor bolt plan sent first", "GA drawings for client approval", "Erection drawings with part marks and bolt lists"],
    cta: "/services/erection-drawings/",
  },
  {
    key: "fabricator",
    label: "Fabricator",
    headline: "Shop drawings your workshop can use straight away",
    pains: ["Missing hole and cut sizes", "Part marks that do not match site drawings", "Guessing how much steel to buy"],
    help: ["Assembly and single-part drawings", "NC / DSTV files on request", "Plate, bolt and profile lists"],
    cta: "/services/shop-fabrication-drawings/",
  },
  {
    key: "builder",
    label: "Construction Company",
    headline: "One partner from tender BOQ to site questions",
    pains: ["Tender quantities needed fast", "Many trades to coordinate", "Changes late in the job"],
    help: ["Early BOQ for tender pricing", "Coordination with architect and civil teams", "Revision handling until handover"],
    cta: "/services/mto-boq/",
  },
];

export const buildingTypes = [
  { slug: "warehouse", title: "Warehouses & Logistics", text: "Wide clear spans for racking and trucks, high eaves, dock doors and skylights.", points: ["Clear spans for racking layouts", "Dock door and canopy framing", "Skylight and ventilation layout"], shape: "wide" },
  { slug: "factory", title: "Factories & Industrial Sheds", text: "Production halls with machine loads, service openings and room to grow.", points: ["Future extension bays", "Pipe and duct openings", "Monitors and ridge vents"], shape: "standard" },
  { slug: "crane", title: "Crane Buildings", text: "EOT crane runway beams, brackets and stepped columns, with crane loads in the design.", points: ["Crane brackets and runway beams", "Crane stoppers and rails", "Extra bracing for crane forces"], shape: "crane" },
  { slug: "multispan", title: "Multi-span Buildings", text: "Very wide buildings split with interior columns to save steel.", points: ["Interior column layout", "Valley gutters", "Mixed spans"], shape: "multi" },
  { slug: "mezzanine", title: "Mezzanine & Office Blocks", text: "Office floors, storage decks and stairs inside the main building.", points: ["Mezzanine beams and joists", "Deck sheet and stair framing", "Handrails"], shape: "mezz" },
  { slug: "cold-storage", title: "Cold Storage", text: "Insulated panel buildings with heavy roof equipment and tight sealing.", points: ["Insulated panel support", "Roof equipment loads", "Ante-room framing"], shape: "standard" },
  { slug: "commercial", title: "Showrooms & Commercial", text: "Front glazing, fascia and canopies on a steel frame that looks good.", points: ["Fascia and parapet framing", "Glazing support", "Entrance canopies"], shape: "fascia" },
  { slug: "agri", title: "Agri, Poultry & Sports Sheds", text: "Long, light, open buildings for farms, poultry, sports halls and auditoriums.", points: ["Open sides and curtains", "Long bays", "Light, economical frames"], shape: "open" },
];

export const processSteps = [
  { title: "Share your brief", text: "Send the building size, location, loads and any drawings or sketches you have. WhatsApp is fine.", detail: ["Use our brief checklist so nothing is missed", "Concept sketches and photos are welcome", "We sign an NDA if you need one"] },
  { title: "Scope & quote", text: "We confirm what drawings you need, the timeline and the price, in writing.", detail: ["Clear list of deliverables", "Agreed drawing style and title block", "One point of contact named"] },
  { title: "Design & model", text: "We do the design support and build the Tekla 3D model.", detail: ["Questions sent as one list, not one by one", "3D views shared for early checks"] },
  { title: "Approval drawings", text: "You get GA and anchor bolt drawings to check with your client.", detail: ["Anchor bolt plan first, so foundations can start", "Your marked-up comments go straight into the model"] },
  { title: "Revise", text: "We make your changes and keep the model and every drawing in step.", detail: ["Revision letters and clouds on every changed sheet", "Revision log kept for the whole job"] },
  { title: "Final issue & support", text: "Shop and erection drawings, MTO / BOQ, and help from start to handover.", detail: ["PDF and DWG, plus model or IFC on request", "Site questions answered until handover"] },
];

export const faqs = [
  { q: "What do you need from us to give a quote?", a: "Building width, length, eave height, location and the list of drawings you need. Sketches, client drawings or a photo of a hand drawing are all fine. Our brief checklist lists everything." },
  { q: "Which software do you use?", a: "We model in Tekla Structures. Drawings are issued as PDF and DWG, and we can share the model or an IFC export." },
  { q: "Can you work in our title block and drawing style?", a: "Yes. Send a sample sheet and we will match your title block, part marks and layer style." },
  { q: "Do you work with clients outside Lucknow?", a: "Yes. Everything is shared online, so we can support projects anywhere. We are based in Lucknow, Uttar Pradesh." },
  { q: "How do you handle changes?", a: "Changes go into the model first, then every affected sheet is re-issued with a revision letter and a cloud around the change." },
  { q: "Is our project information kept private?", a: "Yes. Your drawings are used only for your project, and we are happy to sign an NDA before you share anything." },
  { q: "Can you take only part of a project, like just erection drawings?", a: "Yes. You can hire us for one service or the full package. Try the drawing finder to see what you need." },
  { q: "How is the price worked out?", a: "Usually by building size, the drawings you need and how complex the building is (cranes, mezzanines, multi-span). We give a written quote before any work starts." },
];

export const glossary = [
  { term: "Anchor bolt", def: "Bolt cast into the concrete foundation that holds the column base plate down." },
  { term: "Anchor bolt plan", def: "Drawing that shows the exact position, size and projection of every anchor bolt. Usually the first drawing sent to site." },
  { term: "Base plate", def: "Steel plate welded to the foot of a column that sits on the foundation and takes the anchor bolts." },
  { term: "Bay spacing", def: "Distance between two main frames along the length of the building, often 6 to 9 m." },
  { term: "BOQ (Bill of Quantities)", def: "List of all materials and quantities used to price and buy for a project." },
  { term: "Bracing", def: "Rods, angles or cables set in an X pattern to keep the building stable against wind and earthquakes." },
  { term: "Built-up member", def: "Column or rafter made by welding plates together, often tapered so it is deeper where forces are larger." },
  { term: "Canopy", def: "Roof that sticks out from the wall, often over doors or loading docks." },
  { term: "Clear span", def: "Width inside the building with no interior columns." },
  { term: "Crane bracket", def: "Bracket on a column that carries the crane runway beam." },
  { term: "Eave height", def: "Height from the finished floor to the top of the wall where it meets the roof." },
  { term: "End wall", def: "Wall at each end of the building. It has its own columns, called wind columns." },
  { term: "Erection drawing", def: "Drawing that shows where each part-marked member goes on site, and how it is bolted." },
  { term: "Flange brace", def: "Small angle from a purlin or girt to the inner flange of a rafter or column that stops it buckling." },
  { term: "GA drawing", def: "General Arrangement drawing: plans, elevations and sections that show the whole building." },
  { term: "Girt", def: "Horizontal member on the wall that the wall sheeting is fixed to." },
  { term: "Haunch", def: "Deeper part of the frame where the rafter meets the column." },
  { term: "IFC", def: "Open 3D model format that lets different software share a building model." },
  { term: "Main frame (portal frame)", def: "Two columns and a rafter joined together. Main frames carry the roof and walls." },
  { term: "Mezzanine", def: "Extra floor inside the building, often for offices or storage." },
  { term: "MTO (Material Take-Off)", def: "Quantity of every steel profile, plate, bolt and sheet, taken from the model." },
  { term: "Part mark", def: "Unique code painted on each piece of steel that matches the shop and erection drawings." },
  { term: "PEB", def: "Pre-Engineered Building: a steel building designed and made in a factory, then bolted together on site." },
  { term: "Purlin", def: "Light Z or C section running along the roof that the roof sheeting is fixed to." },
  { term: "Rafter", def: "Sloping main beam of the frame that carries the roof." },
  { term: "Ridge", def: "Highest line of the roof, where the two slopes meet." },
  { term: "Ridge vent", def: "Vent along the ridge that lets hot air out." },
  { term: "Roof slope", def: "How steep the roof is, often written as 1:10." },
  { term: "Sag rod", def: "Rod between purlins or girts that stops them sagging." },
  { term: "Shop drawing", def: "Workshop drawing with every size, hole, cut and weld needed to make one piece." },
  { term: "Skylight", def: "See-through roof sheet that lets daylight in." },
  { term: "Splice", def: "Bolted joint that connects two parts of a long member." },
  { term: "Tekla Structures", def: "3D software used to model steel buildings and make drawings and lists from the model." },
  { term: "Wind column", def: "Column in the end wall that carries wind on the end wall sheeting." },
];

export const comparison = [
  { aspect: "Design", peb: "Frames tapered to match forces, so steel goes where it is needed", conv: "Standard hot-rolled sections, often heavier than needed" },
  { aspect: "Steel weight", peb: "Usually lighter for the same span", conv: "Usually heavier" },
  { aspect: "Making", peb: "Made in a factory to drawings, then bolted on site", conv: "More cutting and welding on site" },
  { aspect: "Building time", peb: "Fast: foundations and steel making run side by side", conv: "Slower: more work done on site" },
  { aspect: "Clear span", peb: "Wide spans without interior columns", conv: "Wide spans need heavy trusses" },
  { aspect: "Future extension", peb: "Easy to add bays at the end walls", conv: "Harder to extend" },
  { aspect: "Quality", peb: "Factory-controlled cutting and welding", conv: "Depends a lot on site conditions" },
  { aspect: "Drawings needed", peb: "Full model, shop and erection drawings: detailing matters a lot", conv: "Fewer pieces, simpler drawings" },
];

export const briefChecklist = [
  { group: "The building", items: ["Width (span) and length", "Eave height and roof slope", "Bay spacing, or column-free areas you need", "Single span, multi-span, or lean-to"] },
  { group: "Site & loads", items: ["Site location (city / pin code)", "Design code to follow", "Crane capacity and span, if any", "Mezzanine, roof equipment or solar panels"] },
  { group: "Walls & roof", items: ["Roof and wall sheeting type", "Doors, windows, louvres and their sizes", "Skylights, ridge vents, turbo vents", "Canopies, fascia or parapet"] },
  { group: "What you need from us", items: ["Design support, or design already done?", "Which drawings: GA, anchor bolt, shop, erection", "MTO / BOQ format", "Your title block and drawing style"] },
  { group: "Timeline", items: ["When you need approval drawings", "When fabrication starts", "Any fixed site dates"] },
];
