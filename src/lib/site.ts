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
    text: "Layered POP and wood-effect false ceilings with lighting details that give a room a finished, designed look.",
  },
];

export const PROCESS = [
  { title: "Consultation", text: "We visit your home, listen to what you want and look at the surfaces." },
  { title: "Exact estimate", text: "We measure the job and send a precise quotation in Excel format." },
  { title: "Surface prep", text: "Walls are cleaned, repaired and levelled with our mechanized process, with less dust and mess." },
  { title: "Primer", text: "The right primer goes on first, so the paint bonds well and lasts." },
  { title: "Colour & paint", text: "We help you choose colours, then apply your chosen paint with care." },
  { title: "Quality check", text: "We inspect every wall together with you before we call the job done." },
];

export const FEATURED = [
  { title: "Designer wall", area: "Belcastel, Keshavnagar", src: "/images/project-designer-wall-belcastel-keshavnagar.jpg" },
  { title: "Wood effect POP", area: "Koregaon Park", src: "/images/project-wood-effect-pop-koregaon-park.jpg" },
  { title: "Geometric wall design", area: "Kharadi", src: "/images/project-geometric-wall-kharadi.jpg" },
];
