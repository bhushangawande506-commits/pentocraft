import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import { Reveal } from "@/components/Motion";
import { Eyebrow } from "@/components/Typography";

export const metadata: Metadata = {
  title: { absolute: "Painting projects in Pune | Paintocraft" },
  description:
    "Designer walls, interiors, exteriors and ceilings we've painted across Pune.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="wrap pb-10 pt-14 md:pb-14 md:pt-24">
        <Reveal>
          <Eyebrow>Projects</Eyebrow>
          <h1 className="ty-h2 mt-[14px]">Our recent projects in Pune</h1>
          <p lang="hi" className="ty-lead mt-5 text-ink">
            अपने घर को सजाने का समय आ गया है! हमारी पेंटिंग और होम डेकोर सेवा से अपने ख्वाबों को हकीकत में बदलें
          </p>
        </Reveal>
      </section>
      <section className="wrap pb-20 md:pb-28" aria-label="Project gallery">
        <Gallery />
      </section>
    </>
  );
}
