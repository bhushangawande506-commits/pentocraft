export const SERVICES_INTRO =
  "From interiors and exteriors to designer finishes, we handle every part of your painting project, start to finish.";

export const SERVICES_CLOSING_HEADING = "Not sure where to start?";

export const SERVICES_CLOSING_LEAD =
  "With 30+ years in paint and experience alongside industry leaders, we'll plan your budget, measure precisely and guide you through every step.";

export const CONTACT_NOTE =
  "30+ years in paint, experience with industry leaders, and precise tools for budgets and measurements. Tell us what you need and we'll make home improvement simple.";

export const SERVICE_DETAILS = [
  {
    id: "interior-painting",
    title: "Interior painting",
    paragraphs: [
      "Rooms that feel fresh, calm and finished. Our skilled painters use premium materials for smooth, flawless walls, whether you want one vibrant accent wall or a complete makeover.",
    ],
    extra: {
      heading: "Painting without the hassle",
      subheading: "Your home, exactly as you imagined it",
      points: [
        "Colour guidance from an expert with 30+ years in the paint industry",
        "An exact quotation and estimate before any work begins",
        "A smooth, low-dust process that keeps your home liveable",
        "Designer walls, POP false ceilings, stencil art and wood polish, all in one place",
      ],
      quote: "Why settle for one-size-fits-all painting? Choose a service shaped entirely around your taste.",
    },
    file: "interior-green-bedroom.jpg",
    alt: "Bedroom with a deep green painted wall",
  },
  {
    id: "exterior-painting",
    title: "Exterior painting",
    paragraphs: [
      "Paint that looks good and holds up. We use durable, weather-resistant coatings that protect your home or building from the elements and lift its curb appeal for years.",
    ],
    extra: {
      heading: "A complete exterior transformation",
      text: "Every exterior project starts with a detailed consultation and a close look at your surfaces. We sand and fill every flaw, apply a high-quality primer for a level, well-bonded base, and help you choose a palette with our colour consultant. Then we paint with care and finish with a thorough quality check, so your home looks better and stays protected for longer.",
    },
    file: "exterior-pink-maroon-house.jpg",
    alt: "House exterior painted in maroon and white",
    secondary: { file: "exterior-painter-on-site.jpg", alt: "A painter at work on a house exterior" },
  },
  {
    id: "designer-walls",
    title: "Designer walls",
    paragraphs: [
      "Walls with real personality. Choose from textures, patterns, stencils and special finishes, and we'll create a design that reflects your taste and changes the feel of the room.",
    ],
    file: "designer-wall-spiral-texture.jpg",
    alt: "Spiral textured designer wall",
  },
  {
    id: "waterproofing",
    title: "Waterproofing",
    paragraphs: [
      "Protection where it matters most. Using proven techniques and quality materials, we seal roofs, terraces and exterior walls against leaks, cracks and damp, so your home stays stronger for longer.",
    ],
    file: "service-waterproofing-terrace.jpg",
    alt: "Workers applying waterproofing on a terrace",
    small: 300, // native width in px: shown at this size, never enlarged
  },
  {
    id: "false-ceiling-pop",
    title: "False ceiling & POP",
    paragraphs: [
      "The finishing touch overhead. POP false ceilings, wood-effect designs, stencil artwork and wood polish, all handled by the same team.",
    ],
    file: "ceiling-led-layered-fan.jpg",
    alt: "Layered POP false ceiling with lighting and a fan",
  },
] as const;
