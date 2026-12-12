// Samples the dominant wall colour of each project photo.
// Each photo has a crop region (fractions of width/height) that covers the painted wall only,
// so floors, ceilings and furniture don't skew the result.
// Run: node scripts/sample-colours.mjs   -> writes src/lib/colours.json
import sharp from "sharp";
import { readFileSync, writeFileSync } from "node:fs";

// Hand-picked values in src/lib/colour-overrides.json always win over the sampled ones.
const overrides = JSON.parse(readFileSync("src/lib/colour-overrides.json", "utf8"));

const photos = {
  "project-designer-wall-belcastel-keshavnagar.jpg": [0.12, 0.2, 0.6, 0.45],
  "project-wood-effect-pop-koregaon-park.jpg": [0.42, 0.17, 0.28, 0.2],
  "project-geometric-wall-kharadi.jpg": [0.12, 0.1, 0.4, 0.6],
  "project-geometric-colour-wall.jpg": [0.05, 0.05, 0.9, 0.85],
  "designer-wall-orange-stripes.jpg": [0.05, 0.1, 0.7, 0.6, "vivid"],
  "interior-teal-living-room.jpg": [0.78, 0.2, 0.2, 0.35],
  // Services page
  "interior-green-bedroom.jpg": [0.35, 0.3, 0.6, 0.2],
  "exterior-painter-on-site.jpg": [0.05, 0.1, 0.35, 0.3],
  "designer-wall-spiral-texture.jpg": [0.05, 0.05, 0.5, 0.6],
  "service-waterproofing-terrace.jpg": [0.0, 0.75, 1, 0.25],
  "ceiling-led-layered-fan.jpg": [0.0, 0.0, 0.3, 0.5],
};

const hex = (r, g, b) => "#" + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("").toUpperCase();
const out = {};
for (const [file, [x, y, w, h, mode]] of Object.entries(photos)) {
  const img = sharp("public/images/" + file);
  const { width, height } = await img.metadata();
  const { data } = await img
    .extract({ left: Math.round(x * width), top: Math.round(y * height), width: Math.round(w * width), height: Math.round(h * height) })
    .resize(64, 64, { fit: "fill" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const bins = new Map();
  for (let i = 0; i < data.length; i += 3) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    if (r > 235 && g > 235 && b > 235) continue; // skip white
    const k = (r >> 4) << 8 | (g >> 4) << 4 | (b >> 4);
    const e = bins.get(k) ?? { n: 0, r: 0, g: 0, b: 0 };
    e.n++; e.r += r; e.g += g; e.b += b; bins.set(k, e);
  }
  const sat = (e) => { const r = e.r / e.n, g = e.g / e.n, b = e.b / e.n; const mx = Math.max(r, g, b); return mx ? (mx - Math.min(r, g, b)) / mx : 0; };
  // "vivid" mode favours the most saturated large colour (for striped or patterned walls)
  const score = (e) => (mode === "vivid" ? e.n * sat(e) ** 2 : e.n);
  const best = [...bins.values()].sort((a, c) => score(c) - score(a))[0];
  const sampled = hex(best.r / best.n, best.g / best.n, best.b / best.n);
  out[file] = overrides[file] ?? sampled;
  console.log(file, out[file], overrides[file] ? `(override; sampled ${sampled})` : "");
}
writeFileSync("src/lib/colours.json", JSON.stringify(out, null, 2) + "\n");
