"use client";
import Image from "next/image";
import { useRef } from "react";
import { SITE, waLink } from "@/lib/site";
import Button from "./Button";
import { CoatHeading, parallax, useScrollFrame } from "./motion";

/** Closing call to action over the rollers photo, with parallax. */
export default function CtaBand() {
  const photo = useRef<HTMLImageElement>(null);
  useScrollFrame(() => parallax(photo.current!, 0.12));
  return (
    <section className="cta" id="contact">
      <Image ref={photo} src="/images/home/rollers.webp" alt="Paint rollers laying down stripes of green, red, orange and blue" width={1200} height={1600} sizes="100vw" />
      <div className="shade" />
      <div className="in">
        <CoatHeading primer="rgba(255,255,255,.22)">Your vision, our expertise. <em>Let&apos;s paint it together.</em></CoatHeading>
        <div>
          <div className="row">
            <Button href="/contact" solid>Book a free site visit</Button>
            <Button href={waLink()}>WhatsApp us</Button>
          </div>
          <small>WhatsApp {SITE.phoneDisplay} · Serving homes across Pune</small>
        </div>
      </div>
    </section>
  );
}
