"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";
import type { CGAsset } from "@/content/cg";

type CGRailProps = {
  images: CGAsset[];
  onSelect?: (cg: CGAsset) => void;
};

export function CGRail({ images, onSelect }: CGRailProps) {
  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const doubled = [...images, ...images];

  useEffect(() => {
    const node = trackRef.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setReady(true);
        observer.disconnect();
      },
      { rootMargin: "260px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="cg-rail" ref={trackRef}>
      <div className={cn("cg-rail-track", reducedMotion && "cg-rail-track-static")}>
        {ready && doubled.map((cg, index) => (
          <button
            key={`${cg.id}-${index}`}
            type="button"
            className="cg-rail-frame"
            onClick={() => onSelect?.(cg)}
            aria-label={`查看 ${cg.title}`}
          >
            <img src={cg.src} alt={cg.title} loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}
