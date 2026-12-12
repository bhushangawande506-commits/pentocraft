import Link from "next/link";

/** Pill button with the paint-fill hover. External links open in a new tab. */
export default function Button({ href, solid, children }: { href: string; solid?: boolean; children: React.ReactNode }) {
  const className = solid ? "pc-btn solid" : "pc-btn";
  if (href.startsWith("http")) return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
  if (href.startsWith("#")) return <a className={className} href={href}>{children}</a>;
  return <Link className={className} href={href}>{children}</Link>;
}
