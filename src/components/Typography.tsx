import type { ReactNode } from "react";

/** Section eyebrow: sentence case, Inter Tight 500, preceded by a 28px × 1px rule. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`ty-eyebrow ${className}`.trim()}>{children}</p>;
}

/** Lead paragraph under a section heading. */
export function Lead({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`ty-lead ${className}`.trim()}>{children}</p>;
}

/** Body paragraph. */
export function Body({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`ty-body ${className}`.trim()}>{children}</p>;
}

/** Small supporting text (14px). */
export function Small({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`ty-small ${className}`.trim()}>{children}</p>;
}

/** Big display number (40 -> 64px Instrument Serif 400). */
export function BigNumber({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`ty-num ${className}`.trim()}>{children}</span>;
}

/** Reusable eyebrow -> heading -> lead section header stack. */
export function SectionHeader({
  eyebrow,
  heading,
  lead,
  as = "h2",
  id,
  className = "",
}: {
  eyebrow?: ReactNode;
  heading: ReactNode;
  lead?: ReactNode;
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}) {
  const Tag = as;
  return (
    <div className={`ty-stack ${className}`.trim()}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag id={id} className="ty-h2">
        {heading}
      </Tag>
      {lead && <Lead>{lead}</Lead>}
    </div>
  );
}
