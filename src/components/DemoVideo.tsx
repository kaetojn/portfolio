"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { media } from "@/data/projects";

/**
 * A project's silent demo loop. Plays only while on screen (and `active`), never for reduced-motion visitors,
 * who get the poster frame instead.
 */
export function DemoVideo({
  slug,
  active = true,
  className = "",
  eager = false,
}: {
  slug: string;
  active?: boolean;
  className?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const { video, poster } = media(slug);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce || !active) {
      el.pause();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce, active]);

  return (
    <video
      ref={ref}
      src={video}
      poster={poster}
      muted
      loop
      playsInline
      preload={eager ? "auto" : "metadata"}
      aria-hidden
      className={`h-full w-full object-cover object-top ${className}`}
    />
  );
}
