import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Band from "@/components/pc/Band";
import BeforeAfter from "@/components/pc/BeforeAfter";
import CtaBand from "@/components/pc/CtaBand";
import Marquee from "@/components/pc/Marquee";
import Button from "@/components/pc/Button";
import { Booking, InteriorDesigns, Reviews, TrustStrip } from "@/components/pc/Restored";
import { ClipReveal, CoatHeading, CountUp } from "@/components/pc/motion";
import PaintedHero from "@/components/pc/PaintedHero";
import ProcessSection from "@/components/pc/ProcessBand";
import ProjectsRail from "@/components/pc/ProjectsRail";
import ServiceRows from "@/components/pc/ServiceRows";
import SiteFooter from "@/components/pc/SiteFooter";
import { IconArrow } from "@/components/Icons";
import { MARQUEE } from "@/lib/home";
import { ABOUT } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Paintocraft | House painting and home improvement in Pune" },
  description:
    "Interior, exterior and designer wall painting, waterproofing and POP ceilings in Pune. 30+ years in paint, an exact estimate before we start.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="pc">
      <PaintedHero />

      <TrustStrip />

      <Marquee items={MARQUEE} label="Interior painting, Exterior painting, Designer walls, Waterproofing, False ceiling & POP" />

      <Band tone="teal">
        <section className="pc-wrap st" aria-labelledby="about">
          <h2 id="about">
            <span>For more than 30 years we&apos;ve worked in paint,</span>{" "}
            <span>alongside industry leaders like Asian Paints and Dulux (AkzoNobel).</span>{" "}
            <span>That experience lets us make painting simple for you.</span>{" "}
            <span>We take care of the budget, the measurements and the process, so you can enjoy the&nbsp;transformation.</span>
          </h2>
          <div className="figs">
            <div><CountUp value={30} /><span>years in paint</span></div>
            <div><b>Excel</b><span>an exact estimate before we start</span></div>
            <div><b>Less dust</b><span>a mechanised, hassle-free process</span></div>
          </div>
        </section>
        <section className="pc-wrap ab" aria-labelledby="about-h">
          <ClipReveal className="ph">
            <Image src="/images/exterior-painter-on-site.jpg" alt="A Paintocraft painter at work on a house exterior" fill sizes="(min-width: 820px) 540px, 90vw" />
          </ClipReveal>
          <div>
            <p className="eyebrow">About Paintocraft</p>
            <CoatHeading id="about-h" primer="#3E7078">30+ years of paint industry expertise</CoatHeading>
            <p lang="hi">{ABOUT.hindi}</p>
            <p className="body">With collaborations with industry leaders such as Asian Paints and Dulux (AkzoNobel), we simplify your painting journey. We manage budget, measurements and process with modern tools and give you a precise estimate in Excel. Our mechanised process keeps painting swift and hassle-free.</p>
            <Button href="/about">Read our story</Button>
          </div>
        </section>
      </Band>

      <ProjectsRail />

      <InteriorDesigns />

      <Band tone="stone">
        <section className="pc-wrap ba" aria-label="Before and after">
          <div>
            <p className="eyebrow">The difference</p>
            <CoatHeading primer="#DCD3C4">See what one <em>fresh coat</em> can do</CoatHeading>
            <p className="lead">Drag across the wall to compare before and after.</p>
          </div>
          <div>
            <BeforeAfter />
            <div className="note">The before image is a digital mock-up for this preview. Real before-and-after photos coming soon.</div>
          </div>
        </section>
      </Band>

      <section className="pc-wrap sv" id="services">
        <div className="intro">
          <div>
            <p className="eyebrow">What we do</p>
            <CoatHeading>Every surface, <em>one</em> trusted team</CoatHeading>
            <p className="lead">From interiors and exteriors to designer finishes, we handle every part of your painting project, start to finish.</p>
            <Link href="/services" className="more">See all services <IconArrow className="h-4 w-4" /></Link>
          </div>
          <ClipReveal className="ph">
            <Image src="/images/stock/services-painter-pouring-paint.webp" alt="A painter pouring paint into a tray" fill sizes="(min-width: 820px) 480px, 90vw" />
          </ClipReveal>
        </div>
        <ServiceRows />
      </section>

      <Band tone="blue">
        <ProcessSection />
      </Band>

      <Reviews />

      <Band tone="stone">
        <Booking />
      </Band>

      <CtaBand />
      <SiteFooter />
    </div>
  );
}
