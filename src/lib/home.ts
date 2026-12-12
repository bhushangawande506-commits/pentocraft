// Home page content, as worded in the approved prototype (docs/paintocraft-prototype).
// Lines that are not in docs/content.md are listed in docs/text-fixes.md.

export const MARQUEE = ["Interior painting", "Exterior painting", "Designer walls", "Waterproofing", "False ceiling & POP"];

const img = (name: string) => `/images/home/${name}.webp`;

export const WORK = [
  { src: img("p-keshavnagar"), title: "Designer wall", area: "Belcastel, Keshavnagar", colour: "#2F72A5", tint: "#CFE0EE", alt: "Blue designer stencil wall" },
  { src: img("p-kharadi"), title: "Geometric wall design", area: "Kharadi", colour: "#3D4951", tint: "#D3DADF", alt: "Geometric feature wall in slate blue and white" },
  { src: img("p-koregaon"), title: "Wood effect POP", area: "Koregaon Park", colour: "#6B4130", tint: "#E9D9CB", alt: "Wood effect POP ceiling" },
  { src: img("p-geometric"), title: "Geometric colour wall", area: "Designer walls", colour: "#D15F56", tint: "#F5D2CC", alt: "Wall painted in bold geometric colours" },
  { src: img("p-teal"), title: "Living room", area: "Interior painting", colour: "#1F5E66", tint: "#C8E0DE", alt: "Living room painted teal grey" },
  { src: img("p-bedroom"), title: "Bedroom", area: "Interior painting", colour: "#5E8B3E", tint: "#DCE9CF", alt: "Bedroom with a green feature wall" },
  { src: img("p-exterior"), title: "House exterior", area: "Exterior painting", colour: "#8A3A4A", tint: "#EFD3D9", alt: "House exterior painted pink and maroon" },
];

export const SERVICE_ROWS = [
  { title: "Interior painting", text: "Smooth, flawless finishes with premium materials, from one accent wall to a complete makeover.", src: img("p-teal"), colour: "#163F45" },
  { title: "Exterior painting", text: "Durable, weather-resistant paints that protect your home and enhance curb appeal.", src: img("p-exterior"), colour: "#8A3A4A" },
  { title: "Designer walls", text: "Textures, patterns and finishes that create unique, personalised walls.", src: img("p-geometric"), colour: "#A8492F" },
  { title: "Waterproofing", text: "Protection against leaks, cracks and dampness for roofs and exterior walls.", src: img("p-waterproof"), colour: "#1F3D5C" },
  { title: "False ceiling & POP", text: "POP false ceilings, stencil artwork and wood polish, all covered.", src: img("p-koregaon"), colour: "#6B4130" },
];

export const STEPS = [
  { title: "Consultation & surface check", text: "We visit and examine every surface before we begin." },
  { title: "Sanding & putty", text: "Careful preparation to fix every flaw." },
  { title: "Primer", text: "A high-quality primer for perfect adhesion and a level surface." },
  { title: "Colour consultation", text: "Your palette, selected with our colour consultant." },
  { title: "Painting", text: "Meticulous painting with less dust and a smooth operation." },
  { title: "Quality check", text: "A thorough assessment before we hand your home back." },
];
