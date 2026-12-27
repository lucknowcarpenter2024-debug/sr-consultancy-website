export const site = {
  name: "SR Consultancy",
  tagline: "Pre Engineered Building Solution",
  url: "https://sr-consultancy.in",
  phone: "+91 94521 57274",
  phoneHref: "tel:+919452157274",
  whatsapp: "919452157274",
  email: "srconsultance01@gmail.com",
  city: "Lucknow, Uttar Pradesh",
  hashtags: [
    "#PEB", "#PEBDesign", "#SteelStructure", "#StructuralEngineering", "#TeklaStructures",
    "#SteelDetailing", "#PEBConsultancy", "#StructuralDesign", "#FabricationDrawings",
    "#EngineeringSolutions", "#LucknowPEB", "#PEBGAD", "#AnchorBoltDrawing",
  ],
};

export const waLink = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const nav = [
  { href: "/services/", label: "Services" },
  { href: "/how-a-peb-is-built/", label: "How a PEB is built" },
  { href: "/building-types/", label: "Building types" },
  { href: "/process/", label: "Process" },
  {
    href: "/resources/", label: "Resources",
    children: [
      { href: "/locations/", label: "Global Markets (USA, UAE, UK...)" },
      { href: "/solutions/", label: "PEB Solutions" },
      { href: "/blog/", label: "Engineering Blog" },
      { href: "/drawing-finder/", label: "Which drawings do I need?" },
      { href: "/resources/glossary/", label: "PEB glossary" },
      { href: "/resources/peb-vs-conventional/", label: "PEB vs conventional steel" },
      { href: "/resources/brief-checklist/", label: "Project brief checklist" },
      { href: "/faq/", label: "FAQ" },
    ],
  },
  { href: "/about/", label: "About" },
];
