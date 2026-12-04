"use client";

import { useCallback, useEffect, useState } from "react";
import { Play, X } from "lucide-react";
import type { JourneyFilmClip } from "@/content/journey-gallery";

type JourneyFilmInterludeProps = {
  clip: JourneyFilmClip;
};

export function JourneyFilmInterlude({ clip }: JourneyFilmInterludeProps) {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [close, open]);

  return (
    <>
      <section id={clip.id} className={`journey-film-interlude journey-film-${clip.tone}`}>
        <button type="button" className="journey-film-frame" onClick={() => setOpen(true)} aria-label={`播放 ${clip.title}`}>
          <img src={clip.poster} alt="" loading="lazy" />
          <span className="journey-film-play">
            <Play size={22} fill="currentColor" aria-hidden="true" />
          </span>
        </button>
        <div className="journey-film-copy">
          <p>{clip.kicker}</p>
          <h2>{clip.title}</h2>
          <span>{clip.caption}</span>
        </div>
      </section>

      {open && (
        <div className="journey-film-modal" role="dialog" aria-modal="true" aria-label={clip.title} onClick={close}>
          <button type="button" className="journey-film-close" onClick={close} aria-label="关闭">
            <X size={20} aria-hidden="true" />
          </button>
          <video src={clip.src} poster={clip.poster} controls autoPlay playsInline onClick={(event) => event.stopPropagation()} />
          <p>{clip.title}</p>
        </div>
      )}
    </>
  );
}
