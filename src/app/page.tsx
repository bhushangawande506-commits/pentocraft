import Image from "next/image";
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
import Link from "next/link";

export default function Home() {
  return (
    <div className="pc">
      <PaintedHero />

      <TrustStrip />

      <Marquee items={MARQUEE} label="Interior painting, Exterior painting, Designer walls, Waterproofing, False ceiling and POP" />

      <Band tone="teal">
        <section className="pc-wrap st" aria-labelledby="about">
          <h2 id="about">
            <span>With 30+ years of paint industry expertise</span> <span>and collaborations with industry leaders such as Asian Paints and Dulux (AkzoNobel),</span> <span>we simplify your painting journey.</span> <span>Let us be your trusted partners in the world of colours and transformation.</span>
          </h2>
          <div className="figs">
            <div><CountUp value={30} /><span>years in the paint industry</span></div>
            <div><b>Excel</b><span>exact estimate before we start</span></div>
            <div><b>Less dust</b><span>mechanised, hassle-free process</span></div>
          </div>
        </section>
        <section className="pc-wrap ab" aria-labelledby="about-h">
          <ClipReveal className="ph">
            <Image src="/images/exterior-painter-on-site.jpg" alt="A Paintocraft painter at work on a house exterior" fill sizes="(min-width: 820px) 540px, 90vw" />
          </ClipReveal>
          <div>
            <p className="eyebrow">About us</p>
            <CoatHeading id="about-h" primer="#3E7078">30+ years of <em>paint industry expertise</em></CoatHeading>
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
            <CoatHeading primer="#DCD3C4">See the difference a coat makes.</CoatHeading>
            <p>Your vision, our expertise. Drag across the wall to compare it before and after.</p>
          </div>
          <div>
            <BeforeAfter />
            <div className="note">The before image is a digital mock-up of the same wall.</div>
          </div>
        </section>
      </Band>

      <section className="pc-wrap sv" id="services">
        <p className="eyebrow">What we do</p>
        <div className="intro">
          <div>
            <CoatHeading>Everything your walls and <em>ceilings need</em></CoatHeading>
            <p>From interiors and exteriors to designer wall finishes, we cover all your house painting needs from start to finish. Your vision, our expertise.</p>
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
