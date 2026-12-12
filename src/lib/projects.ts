export type ProjectType = "Interior" | "Exterior" | "Designer wall" | "Ceiling";
export const PROJECT_TYPES: ProjectType[] = ["Interior", "Exterior", "Designer wall", "Ceiling"];

export type Project = { file: string; type: ProjectType; alt: string; title?: string; area?: string };

// Only the three projects with names from the old site have a title and area.
// Everything else shows its category only (never invented locations).
export const PROJECTS: Project[] = [
  { file: "project-designer-wall-belcastel-keshavnagar.jpg", type: "Designer wall", title: "Designer wall", area: "Belcastel, Keshavnagar", alt: "Blue designer stencil wall in Belcastel, Keshavnagar" },
  { file: "project-wood-effect-pop-koregaon-park.jpg", type: "Ceiling", title: "Wood effect POP", area: "Koregaon Park", alt: "Wood effect POP ceiling in Koregaon Park" },
  { file: "project-geometric-wall-kharadi.jpg", type: "Designer wall", title: "Geometric wall design", area: "Kharadi", alt: "Geometric feature wall in Kharadi" },
  { file: "project-geometric-colour-wall.jpg", type: "Designer wall", alt: "Bold geometric colour wall" },
  { file: "designer-wall-orange-stripes.jpg", type: "Designer wall", alt: "Orange and cream striped wall" },
  { file: "designer-wall-blue-stencil.jpg", type: "Designer wall", alt: "Blue stencil wall with white pattern" },
  { file: "designer-wall-grey-stencil-headboard.jpg", type: "Designer wall", alt: "Grey stencil pattern wall behind a bed headboard" },
  { file: "designer-wall-spiral-texture.jpg", type: "Designer wall", alt: "Spiral textured wall" },
  { file: "designer-wall-butterflies-white.jpg", type: "Designer wall", alt: "White wall with coloured butterfly artwork" },
  { file: "designer-wall-butterflies-blue.jpg", type: "Designer wall", alt: "White wall with blue butterfly artwork" },
  { file: "designer-wall-stone-texture.jpg", type: "Designer wall", alt: "Stone effect textured wall" },
  { file: "interior-teal-living-room.jpg", type: "Interior", alt: "Teal living room with a painted feature wall" },
  { file: "interior-green-bedroom.jpg", type: "Interior", alt: "Bedroom with a deep green painted wall" },
  { file: "interior-lime-accent-wall.jpg", type: "Interior", alt: "Lime green accent wall" },
  { file: "interior-blue-living-room.jpg", type: "Interior", alt: "Living room with a blue feature wall and chandelier" },
  { file: "interior-door-and-wall.jpg", type: "Interior", alt: "Painted wall with a wood-finish door" },
  { file: "interior-wood-panelled-bedroom-1.jpg", type: "Interior", alt: "Bedroom with wood panelling and a false ceiling" },
  { file: "interior-wood-panelled-bedroom-2.jpg", type: "Interior", alt: "Bedroom with a wood-panelled feature wall" },
  { file: "exterior-pink-maroon-house.jpg", type: "Exterior", alt: "House exterior painted in maroon and white" },
  { file: "exterior-glass-brick-building.jpg", type: "Exterior", alt: "Building exterior with glass and brick front" },
  { file: "exterior-painter-on-site.jpg", type: "Exterior", alt: "A painter at work on a house exterior" },
  { file: "exterior-brick-texture.jpg", type: "Exterior", alt: "Brick effect exterior finish" },
  { file: "ceiling-led-layered-fan.jpg", type: "Ceiling", alt: "Layered POP false ceiling with lighting and a fan" },
  { file: "ceiling-red-triangle.jpg", type: "Ceiling", alt: "False ceiling with a red triangle design" },
  { file: "ceiling-led-panel.jpg", type: "Ceiling", alt: "False ceiling with LED lighting and a panel" },
];
