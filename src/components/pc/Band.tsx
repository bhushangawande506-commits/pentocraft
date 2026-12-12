/** Full-width colour band. Teal and blue carry the grain texture. */
export default function Band({ tone, children }: { tone: "teal" | "blue" | "stone"; children: React.ReactNode }) {
  return <div className={`band-${tone}${tone === "stone" ? "" : " grain"}`}>{children}</div>;
}
