import colours from "./colours.json";

const data = colours as Record<string, string>;
export const colourOf = (file: string) => data[file];

/** Mix a hex colour into the paper background to get a light tint. */
export function tint(hex: string, amount = 0.16, base = "#FAF8F4") {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [c, b] = [p(hex), p(base)];
  return "#" + c.map((v, i) => Math.round(v * amount + b[i] * (1 - amount)).toString(16).padStart(2, "0")).join("");
}
