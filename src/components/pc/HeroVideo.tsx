"use client";
import { useEffect, useRef } from "react";

const POSTER = "/videos/hero-poster.webp";

/**
 * Full-bleed hero video over its own poster. The poster is a plain server-rendered image, so the hero
 * paints at once and stays visible if the video is slow, blocked from autoplaying or never loaded.
 * Under prefers-reduced-motion no video is downloaded at all.
 */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const files = window.matchMedia("(max-width: 767px)").matches
      ? [["/videos/hero-720.mp4", "video/mp4"]]
      : [["/videos/hero-1080.webm", "video/webm"], ["/videos/hero-1080.mp4", "video/mp4"]];
    const sources = files.map(([src, type]) => Object.assign(document.createElement("source"), { src, type }));
    video.muted = true; // React does not reliably set this, and autoplay needs it
    video.autoplay = true;
    video.append(...sources);
    video.load();

    const play = () => { video.play().catch(() => {}); }; // refused: the poster stays
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) play(); else video.pause(); });
    io.observe(video);

    return () => {
      io.disconnect();
      video.pause();
      sources.forEach((s) => s.remove());
    };
  }, []);

  return (
    <div className="bg" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- same file as the video's poster, fetched once */}
      <img src={POSTER} alt="" width={1920} height={1080} fetchPriority="high" />
      <video ref={ref} poster={POSTER} muted loop playsInline preload="metadata" tabIndex={-1} disablePictureInPicture />
    </div>
  );
}
