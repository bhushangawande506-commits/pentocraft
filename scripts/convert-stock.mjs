import sharp from "sharp";
const src = "public/images for pentocraft/";
const map = {
  "SM304350.jpg": "hero-couple-colour-fan.webp",
  "SM675544.jpg": "services-painter-pouring-paint.webp",
  "SM705464.jpg": "process-painter-rolling-blue-wall.webp",
  "SM705432.jpg": "booking-couple-relaxing-at-home.webp",
  "SM315343.jpg": "about-painter-roller-yellow-wall.webp",
  "CG498277.jpg": "about-colourful-brushes-and-paint.webp",
};
for (const [f, out] of Object.entries(map)) {
  const info = await sharp(src + f).rotate().resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 80 }).toFile("public/images/stock/" + out);
  console.log(out, info.width + "x" + info.height, Math.round(info.size / 1024) + "K");
}
