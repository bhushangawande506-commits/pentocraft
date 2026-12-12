import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap section">
      <p className="label">404</p>
      <h1 className="h-xl mt-5 max-w-[14ch]">Page <em>not found</em></h1>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn btn-primary">Back to home</Link>
        <Link href="/contact" className="btn btn-outline">Book a free visit</Link>
      </div>
    </section>
  );
}
