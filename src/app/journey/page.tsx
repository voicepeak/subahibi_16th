"use client";

import { useEffect, useState } from "react";
import { ChapterProgress } from "@/components/cinematic/ChapterProgress";
import { CGChapterGallery } from "@/components/cinematic/CGChapterGallery";
import { CGLightbox } from "@/components/cinematic/CGLightbox";
import { CGRail } from "@/components/cinematic/CGRail";
import { JourneyFilmInterlude } from "@/components/cinematic/JourneyFilmInterlude";
import { selectedCGAssets, type CGAsset } from "@/content/cg";
import { journeyCGSections, journeyFilmClips } from "@/content/journey-gallery";

const heroImages = [
  selectedCGAssets.find((cg) => cg.id === "selected-ev0001"),
  selectedCGAssets.find((cg) => cg.id === "selected-ev0008a"),
  selectedCGAssets.find((cg) => cg.id === "selected-afterend-03"),
].filter((cg): cg is CGAsset => Boolean(cg));

export default function JourneyPage() {
  const [activeId, setActiveId] = useState(journeyCGSections[0]?.id);
  const [lightboxCGs, setLightboxCGs] = useState<CGAsset[] | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    const sections = journeyCGSections
      .map((scene) => document.getElementById(scene.id))
      .filter((section): section is HTMLElement => Boolean(section));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActiveId(visible.target.id);
      },
      { threshold: [0.28, 0.46, 0.62] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const openCGLightbox = (cgs: CGAsset[], index: number) => {
    setLightboxCGs(cgs);
    setLightboxIndex(index);
  };

  const openRailLightbox = (cg: CGAsset) => {
    const index = selectedCGAssets.findIndex((item) => item.id === cg.id);
    openCGLightbox(selectedCGAssets, index >= 0 ? index : 0);
  };

  return (
    <main className="journey-page journey-gallery-page">
      <ChapterProgress scenes={journeyCGSections} activeId={activeId} />

      <section className="journey-opener journey-opener-gallery">
        <div className="journey-opener-bg" />
        <div className="journey-opener-copy">
          <p className="landing-kicker">Journey</p>
          <h1>素晴らしき日々</h1>
          <p>The End Sky / Down the Rabbit-Hole / Looking-glass / Jabberwocky / Wonderful Everyday</p>
        </div>
        <div className="journey-hero-collage" aria-label="精选 CG">
          {heroImages.map((cg, index) => (
            <button
              key={cg.id}
              type="button"
              className={`journey-hero-card journey-hero-card-${index + 1}`}
              onClick={() => openCGLightbox(heroImages, index)}
              aria-label={`查看 ${cg.title}`}
            >
              <img src={cg.src} alt={cg.title} />
              <span>{cg.title}</span>
            </button>
          ))}
        </div>
      </section>

      <JourneyFilmInterlude clip={journeyFilmClips.opening} />

      <CGChapterGallery section={journeyCGSections[0]} onSelect={openCGLightbox} />
      <CGChapterGallery section={journeyCGSections[1]} onSelect={openCGLightbox} />
      <CGChapterGallery section={journeyCGSections[2]} onSelect={openCGLightbox} />

      <JourneyFilmInterlude clip={journeyFilmClips.signal} />

      <CGChapterGallery section={journeyCGSections[3]} onSelect={openCGLightbox} />
      <CGChapterGallery section={journeyCGSections[4]} onSelect={openCGLightbox} />

      <section className="journey-ending-theater" aria-label="Ending theater">
        <div className="journey-ending-copy">
          <p className="landing-kicker">Ending Theater</p>
          <h2>film after image</h2>
          <span>片尾素材作为终幕入口保留，点击后再播放，不拖慢首屏。</span>
        </div>
        <div className="journey-ending-films">
          <JourneyFilmInterlude clip={journeyFilmClips.ending} />
          <JourneyFilmInterlude clip={journeyFilmClips.after} />
        </div>
      </section>

      <section className="journey-media-section" aria-label="All selected CG film">
        <div className="journey-rail-copy">
          <p className="landing-kicker">Selected CG</p>
          <span>全部精选仍保留为胶片速览，但不再是唯一展示方式。</span>
        </div>
        <CGRail images={selectedCGAssets} onSelect={openRailLightbox} />
      </section>

      {lightboxCGs && (
        <CGLightbox images={lightboxCGs} initialIndex={lightboxIndex} onClose={() => setLightboxCGs(null)} />
      )}
    </main>
  );
}
