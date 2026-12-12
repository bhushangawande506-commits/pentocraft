export const SITE = {
  name: "Paintocraft",
  url: "https://paintocraft.in",
  phoneDisplay: "+91 91589 00012",
  phoneTel: "+919158900012",
  whatsapp: "919158900012",
  whatsappDefaultText: "I'm interested in house painting service",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/paint.o.craft/" },
    { label: "Facebook", href: "https://www.facebook.com/PaintOcraftFULLhouse/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/vyomesh-shukla-b22b9b282/" },
  ],
};

export const NAV = [
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "How we work", href: "/#process" },
  { label: "About", href: "/about" },
];

export function waLink(text: string = SITE.whatsappDefaultText) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const SERVICES = [
  {
    title: "Interior painting",
    text: "Smooth, even finishes in premium paints, whether it's a single accent wall or the whole home.",
  },
  {
    title: "Exterior painting",
    text: "Weather-resistant coatings that protect your home and lift its curb appeal for years.",
  },
  {
    title: "Designer walls",
    text: "Textures, stencils and patterns that give each room its own personality.",
  },
  {
    title: "Waterproofing",
    text: "Lasting protection against leaks, cracks and damp on roofs, terraces and outer walls.",
  },
  {
    title: "False ceiling & POP",
    text: "POP ceilings, wood-effect designs, stencil art and wood polish, finished with the same care.",
  },
];

export const PROCESS = [
  { title: "Visit and surface check", text: "We inspect every wall and listen to what you want." },
  { title: "Sanding and putty", text: "We repair cracks and smooth out every flaw." },
  { title: "Primer", text: "A quality primer for strong grip and an even base." },
  { title: "Colour consultation", text: "Choose your palette with our colour consultant." },
  { title: "Painting", text: "Careful, detailed work with less dust and disruption." },
  { title: "Quality check", text: "A final inspection before we hand your home back." },
];

export const FEATURED = [
  { title: "Designer wall", area: "Belcastel, Keshavnagar", label: "Designer walls", file: "project-designer-wall-belcastel-keshavnagar.jpg", alt: "Blue designer stencil wall in Belcastel, Keshavnagar" },
  { title: "Wood-effect POP ceiling", area: "Koregaon Park", label: "False ceiling & POP", file: "project-wood-effect-pop-koregaon-park.jpg", alt: "Wood-effect POP ceiling in Koregaon Park" },
  { title: "Geometric wall design", area: "Kharadi", label: "Designer walls", file: "project-geometric-wall-kharadi.jpg", alt: "Geometric feature wall in Kharadi" },
];

// Gallery photos with no known project name or area: category only (never invent locations).
export const MORE_WORK = [
  { label: "Designer walls", file: "project-geometric-colour-wall.jpg", alt: "Bold geometric colour wall" },
  { label: "Designer walls", file: "designer-wall-orange-stripes.jpg", alt: "Orange and cream striped wall" },
  { label: "Interior painting", file: "interior-teal-living-room.jpg", alt: "Teal living room with a painted feature wall" },
];

export const TRUST_POINTS = [
  "Experience with Asian Paints and Dulux",
  "An exact quote, in Excel, before work starts",
  "A mechanised process: less dust, less mess",
  "Colour advice from a 30-year expert",
];

export const ABOUT = {
  hindi: "अपने घर को सजाने का समय आ गया है!",
  lead: "To make painting your home easy, precise and genuinely enjoyable.",
  body: "For more than 30 years we've worked in the paint industry, alongside leaders like Asian Paints and Dulux (AkzoNobel). We bring that experience to every home in Pune we paint: we manage the budget, take exact measurements with modern tools and share a precise estimate in Excel before any work begins. Our mechanised process keeps things quick, clean and hassle-free.",
  closing: "Let us be your trusted partner in colour and transformation.",
};
