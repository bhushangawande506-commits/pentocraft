export const SITE = {
  name: "Paintocraft",
  url: "https://paintocraft.in",
  phoneDisplay: "+91 91589 00012",
  phoneTel: "+919158900012",
  whatsapp: "919158900012",
  whatsappDefaultText: "I'm interested in house painting service",
  social: [
    { label: "Facebook", href: "https://www.facebook.com/PaintOcraftFULLhouse/" },
    { label: "Instagram", href: "https://www.instagram.com/paint.o.craft/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/vyomesh-shukla-b22b9b282/" },
    { label: "X (Twitter)", href: "https://twitter.com/Vyomeshshukla11" },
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
    text: "Expert interior painting that refreshes your living spaces with precision and care. Our skilled painters use premium materials for smooth, flawless finishes, whether you want a vibrant accent wall or a complete makeover.",
  },
  {
    title: "Exterior painting",
    text: "Exterior painting that protects and lifts the look of your home or building. We use durable, weather-resistant paints, and our experienced team delivers finishes that last and improve your curb appeal.",
  },
  {
    title: "Designer walls",
    text: "Textures, patterns and finishes that bring creativity and style to your interiors. Our team creates unique, personalised wall designs that reflect your taste and lift the mood of any room.",
  },
  {
    title: "Waterproofing",
    text: "Professional waterproofing to protect your home or building from moisture damage. Using proven techniques and quality materials, we guard against leaks, cracks and dampness.",
  },
  {
    title: "False ceiling & POP",
    text: "POP false ceilings, including wood-effect designs. We also handle stencil artwork and wood polish, so your walls, ceiling and woodwork come together in one job.",
  },
];

export const PROCESS = [
  { title: "Consultation & surface check", text: "We visit your home, listen to what you want and check the condition of your walls." },
  { title: "Sanding & putty", text: "We sand the surfaces and fill uneven spots with putty. Our mechanised process keeps dust and mess low." },
  { title: "Primer", text: "The right primer goes on first, so the paint goes on evenly." },
  { title: "Colour consultation", text: "Expert colour guidance from someone with 30+ years in the paint industry." },
  { title: "Painting", text: "We apply your chosen colours and finishes with care, from plain walls to designer finishes." },
  { title: "Quality check", text: "We check every wall for a clean, even finish before we call the job done." },
];

export const FEATURED = [
  { title: "Designer wall", area: "Belcastel, Keshavnagar", label: "Designer walls", file: "project-designer-wall-belcastel-keshavnagar.jpg", alt: "Blue designer stencil wall in Belcastel, Keshavnagar" },
  { title: "Wood effect POP", area: "Koregaon Park", label: "False ceiling & POP", file: "project-wood-effect-pop-koregaon-park.jpg", alt: "Wood effect POP ceiling in Koregaon Park" },
  { title: "Geometric wall design", area: "Kharadi", label: "Designer walls", file: "project-geometric-wall-kharadi.jpg", alt: "Geometric feature wall in Kharadi" },
];

// Gallery photos with no known project name or area: category only (never invent locations).
export const MORE_WORK = [
  { label: "Designer walls", file: "project-geometric-colour-wall.jpg", alt: "Bold geometric colour wall" },
  { label: "Designer walls", file: "designer-wall-orange-stripes.jpg", alt: "Orange and cream striped wall" },
  { label: "Interior painting", file: "interior-teal-living-room.jpg", alt: "Teal living room with a painted feature wall" },
];

export const TRUST_POINTS = [
  "Asian Paints & Dulux experience",
  "Exact quotation in Excel",
  "Less dust and mess, with our mechanised process",
  "Expert colour advice",
];

// About page copy (docs/content.md About text, split into paragraphs; "ensure" fixed to "ensures", British spelling)
export const ABOUT = {
  heading: ["30+ years of ", "paint industry expertise"],
  hindi: "अपने घर को सजाने का समय आ गया है!",
  paragraphs: [
    "With 30+ years of paint industry expertise and collaborations with industry leaders such as Asian Paints and Dulux (AkzoNobel), we simplify your painting journey.",
    "We expertly manage budget, measurements, and processes using cutting-edge tools, providing precise estimations in Excel format. Our mechanised process ensures swift and hassle-free painting.",
    "Book your appointment now for a comprehensive solution to all your painting and home improvement needs, and let us be your trusted partners in the world of colours and transformation.",
  ],
};
