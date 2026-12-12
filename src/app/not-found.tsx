import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/Typography";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap section">
      <Eyebrow>404</Eyebrow>
      <h1 className="ty-h2 mt-[14px]">Page not found</h1>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-primary">Back to home</Link>
        <Link href="/contact" className="btn btn-outline">Book a free visit</Link>
      </div>
    </section>
  );
}
