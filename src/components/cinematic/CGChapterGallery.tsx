"use client";

import type { CSSProperties } from "react";
import { ImagePlus } from "lucide-react";
import type { CGAsset } from "@/content/cg";
import type { JourneyCGSection } from "@/content/journey-gallery";

type CGChapterGalleryProps = {
  section: JourneyCGSection;
  onSelect: (images: CGAsset[], index: number) => void;
};

export function CGChapterGallery({ section, onSelect }: CGChapterGalleryProps) {
  const [featured, ...supporting] = section.images;
  const style = { "--journey-accent": section.accent } as CSSProperties;

  if (!featured) return null;

  return (
    <section id={section.id} className={`journey-cg-chapter journey-cg-${section.tone}`} style={style}>
      <div className="journey-cg-copy">
        <p className="journey-cg-kicker">{section.chapter} / {section.kicker}</p>
        <h2>{section.title}</h2>
        <p className="journey-cg-subtitle">{section.subtitle}</p>
        <p className="journey-cg-note">{section.note}</p>
      </div>

      <div className="journey-cg-stage">
        <button
          type="button"
          className="journey-cg-featured"
          onClick={() => onSelect(section.images, 0)}
          aria-label={`查看 ${featured.title}`}
        >
          <img src={featured.src} alt={featured.title} loading="lazy" />
          <span>
            <ImagePlus size={16} aria-hidden="true" />
            {featured.title}
          </span>
        </button>

        <div className="journey-cg-grid">
          {supporting.map((cg, index) => (
            <button
              key={cg.id}
              type="button"
              className="journey-cg-thumb"
              onClick={() => onSelect(section.images, index + 1)}
              aria-label={`查看 ${cg.title}`}
            >
              <img src={cg.src} alt={cg.title} loading="lazy" />
              <span>{cg.title}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
