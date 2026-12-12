// Expanded service copy for the Services page. All text comes from docs/content.md,
// with "their / Paintocraft" rewritten as "our / we". Cut-off sentences are left out, not completed.
export const SERVICES_INTRO =
  "Elevate your space with our comprehensive range of services! From transforming your interiors and exteriors to adding creative flair with designer wall finishes, we've got all your house painting needs covered. Plus, our end-to-end services ensure a seamless and hassle-free experience. Your vision, our expertise – let's paint your world together!";

export const SERVICES_CONTACT =
  "With 30+ years of experience in paint, including partnerships with industry leaders, we expertly manage budgets, measurements, and processes using advanced tools. Contact us for seamless home improvement...";

export const SERVICE_DETAILS = [
  {
    id: "interior-painting",
    title: "Interior painting",
    paragraphs: [
      "Experience expert interior painting services designed to transform and refresh your living spaces with precision and care. With a focus on quality and attention to detail, our skilled painters use premium materials to deliver smooth, flawless finishes that enhance the beauty of any room. Whether you're looking to create a vibrant accent wall or a complete makeover, we ensure professional results that bring your vision to life.",
    ],
    extra: {
      heading: "Hassle-free painting!",
      subheading: "Paint your home the way you imagine",
      points: [
        "Expert colour consultancy and guidance from a person having 30+ years of experience in the painting industry",
        "Get an exact quotation and estimate before painting",
        "Hassle-free painting, less dust and smooth operation",
        "Designer walls, POP false ceiling, stencil artwork, wood polish, we have it all covered",
      ],
      quote:
        "Isn't it time to bid farewell to one-size-fits-all painting solutions and embrace a service that caters exclusively to your aesthetic preference?",
    },
    file: "interior-green-bedroom.jpg",
    alt: "Bedroom with a deep green painted wall",
  },
  {
    id: "exterior-painting",
    title: "Exterior painting",
    paragraphs: [
      "We provide top-notch exterior painting services that protect and elevate the appearance of your home or building. Using durable, weather-resistant paints, our experienced team ensures long-lasting finishes that can withstand the elements while enhancing curb appeal.",
    ],
    extra: {
      heading: "Transformative Painting Experience with Paintocraft",
      text: "We offer a methodical exterior painting process that starts with a comprehensive consultation and surface examination. In order to fix flaws, surface preparation entails deft sanding and careful putty application. A high-quality primer is used to provide perfect adherence and a level surface. To add colour and protection, selection of a unique paint palette is done by a colour consultant. A striking makeover is achieved through meticulous painting and attention to detail. A thorough quality assessment marks the end of the procedure and guarantees the improved durability and appearance of the home.",
    },
    file: "exterior-pink-maroon-house.jpg",
    alt: "House exterior painted in maroon and white",
    secondary: { file: "exterior-painter-on-site.jpg", alt: "A painter at work on a house exterior" },
  },
  {
    id: "designer-walls",
    title: "Designer walls",
    paragraphs: [
      "We offer stunning designer wall services that bring creativity and style to your interiors. With a variety of textures, patterns, and finishes, our expert team creates unique, personalised wall designs that reflect your taste and enhance the ambiance of any room.",
    ],
    file: "designer-wall-spiral-texture.jpg",
    alt: "Spiral textured designer wall",
  },
  {
    id: "waterproofing",
    title: "Waterproofing",
    paragraphs: [
      "We specialise in professional waterproofing services to safeguard your home or building from moisture damage. Using advanced waterproofing techniques and high-quality materials, our team ensures effective protection against leaks, cracks, and dampness, enhancing the durability and longevity of your property.",
    ],
    file: "service-waterproofing-terrace.jpg",
    alt: "Workers applying waterproofing on a terrace",
    small: 300, // native width in px: shown at this size, never enlarged
  },
  {
    id: "false-ceiling-pop",
    title: "False ceiling & POP",
    paragraphs: [
      "POP false ceilings, including wood-effect designs. We also handle stencil artwork and wood polish, so your walls, ceiling and woodwork come together in one job.",
    ],
    file: "ceiling-led-layered-fan.jpg",
    alt: "Layered POP false ceiling with lighting and a fan",
  },
] as const;
