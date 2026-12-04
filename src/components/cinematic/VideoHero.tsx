"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";
import type { VideoAsset } from "@/content/videos";

type VideoHeroProps = {
  video?: VideoAsset;
  fallbackImage?: string;
  overlay?: React.ReactNode;
};

export function VideoHero({ video, fallbackImage, overlay }: VideoHeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useReducedMotion();
  const [canLoadVideo, setCanLoadVideo] = useState(false);

  useEffect(() => {
    setCanLoadVideo(false);
    if (!video || reducedMotion) return;

    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    const timer = window.setTimeout(() => setCanLoadVideo(true), 1200);
    return () => window.clearTimeout(timer);
  }, [video, reducedMotion]);

  const showVideo = video && !reducedMotion && canLoadVideo;
  const posterImage = video?.poster || fallbackImage;

  return (
    <section className={cn("video-hero")}>
      {showVideo ? (
        <video
          ref={videoRef}
          className="video-hero-media"
          src={video.src}
          poster={posterImage}
          autoPlay={video.autoplay ?? true}
          loop={video.loop ?? true}
          muted={video.muted ?? true}
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
      ) : (
        posterImage && (
          <img
            src={posterImage}
            alt=""
            className="video-hero-media"
            aria-hidden="true"
            fetchPriority="high"
            loading="eager"
            decoding="async"
          />
        )
      )}
      {overlay && <div className="video-hero-overlay">{overlay}</div>}
    </section>
  );
}
