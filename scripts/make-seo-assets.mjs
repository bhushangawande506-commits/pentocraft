// Generates the Open Graph image (1200x630) and favicons from existing photos and the logo.
// Run: node scripts/make-seo-assets.mjs
import sharp from "sharp";

const photo = await sharp("public/images/project-designer-wall-belcastel-keshavnagar.jpg")
  .resize(630, 630, { fit: "cover", position: "left" }).toBuffer();
const logoWhite = await sharp("public/images/logo.png").resize({ height: 190 }).toBuffer();
const text = Buffer.from(`<svg width="570" height="250" xmlns="http://www.w3.org/2000/svg">
  <text x="0" y="70" font-family="Georgia, 'Times New Roman', serif" font-size="68" fill="#FAF8F4">Paintocraft</text>
  <text x="0" y="130" font-family="Arial, Helvetica, sans-serif" font-size="22" letter-spacing="3" fill="#BDBDBD">HOUSE PAINTING &amp; HOME</text>
  <text x="0" y="162" font-family="Arial, Helvetica, sans-serif" font-size="22" letter-spacing="3" fill="#BDBDBD">IMPROVEMENT · PUNE</text>
</svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#141414" } })
  .composite([
    { input: photo, left: 0, top: 0 },
    { input: logoWhite, left: 690, top: 70 },
    { input: text, left: 690, top: 300 },
  ])
  .png().toFile("src/app/opengraph-image.png");
await sharp("src/app/opengraph-image.png").toFile("src/app/twitter-image.png");

// Favicon: dark logo on the paper colour, cropped to the house icon plus name.
const dark = await sharp("public/images/logo.png").linear(0, 0).toBuffer(); // white -> black, keeps alpha
const meta = await sharp(dark).metadata();
for (const [name, size] of [["icon.png", 256], ["apple-icon.png", 180]]) {
  const inner = Math.round(size * 0.78);
  const logo = await sharp(dark).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: "#FAF8F4" } })
    .composite([{ input: logo, gravity: "centre" }]).png().toFile("src/app/" + name);
}
console.log("done", meta.width, meta.height);
