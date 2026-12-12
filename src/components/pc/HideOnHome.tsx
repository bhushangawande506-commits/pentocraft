"use client";
import { usePathname } from "next/navigation";

/** Home brings its own header and footer (new design); other pages keep the site-wide ones for now. */
export default function HideOnHome({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? null : <>{children}</>;
}
