"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";

type CGLoopBackdropProps = {
  images: string[];
  intervalMs?: number;
  fadeMs?: number;
  intensity?: "calm" | "normal" | "unstable";
  paused?: boolean;
  className?: string;
};

export function CGLoopBackdrop({
  images,
  intervalMs = 6200,
  intensity = "calm",
  paused = false,
  className,
}: CGLoopBackdropProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [ready, setReady] = useState(!paused);
  const reducedMotion = useReducedMotion();
  const imageKey = images.join("|");

  useEffect(() => {
    setActive(0);
  }, [imageKey]);

  useEffect(() => {
    if (!paused) {
      setReady(true);
      return;
    }

    setReady(false);
    const node = rootRef.current;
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
      { rootMargin: "120px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [imageKey, paused]);

  useEffect(() => {
    if (!ready || paused || reducedMotion || images.length <= 1) return;
    const id = window.setInterval(() => {
      setActive((value) => (value + 1) % images.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [images.length, intervalMs, paused, ready, reducedMotion]);

  if (!images.length) return null;

  return (
    <div ref={rootRef} className={cn("cg-loop-backdrop", `cg-loop-${intensity}`, className)} aria-hidden="true">
      {ready && images.map((image, index) => (
        <img
          key={image}
          src={image}
          alt=""
          loading={index === 0 && !paused ? "eager" : "lazy"}
          className={cn("cg-loop-image", index === active && "cg-loop-image-active")}
        />
      ))}
      <div className="cg-loop-wash" />
    </div>
  );
}

