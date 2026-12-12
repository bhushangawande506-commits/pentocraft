import Band from "@/components/pc/Band";
import BeforeAfter from "@/components/pc/BeforeAfter";
import CtaBand from "@/components/pc/CtaBand";
import Marquee from "@/components/pc/Marquee";
import { CoatHeading, CountUp } from "@/components/pc/motion";
import PaintedHero from "@/components/pc/PaintedHero";
import ProcessSection from "@/components/pc/ProcessBand";
import ProjectsRail from "@/components/pc/ProjectsRail";
import ServiceRows from "@/components/pc/ServiceRows";
import SiteFooter from "@/components/pc/SiteFooter";
import { MARQUEE } from "@/lib/home";

export default function Home() {
  return (
    <div className="pc">
      <PaintedHero />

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
      </Band>

      <ProjectsRail />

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
        <CoatHeading>What we do</CoatHeading>
        <ServiceRows />
      </section>

      <Band tone="blue">
        <ProcessSection />
      </Band>

      <CtaBand />
      <SiteFooter />
    </div>
  );
}
