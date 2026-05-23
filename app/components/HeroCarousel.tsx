"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Slide = { src: string; alt: string };

type Props = {
  images: Slide[];
  intervalMs?: number;
  className?: string;
};

/**
 * Crossfading carousel for the hero.
 * - Auto-advances; pauses on hover (hover-gated).
 * - Crossfades via opacity only — GPU-friendly, interruptible.
 * - Respects prefers-reduced-motion (no auto-advance).
 */
export default function HeroCarousel({
  images,
  intervalMs = 4500,
  className = "",
}: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mql.matches || paused) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [paused, intervalMs, images.length]);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-ink/5 ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {images.map((img, i) => (
        <div
          key={img.src}
          aria-hidden={i !== index}
          className="absolute inset-0"
          style={{
            opacity: i === index ? 1 : 0,
            transition: "opacity 700ms cubic-bezier(0.23, 1, 0.32, 1)",
            willChange: "opacity",
          }}
        >
          <Image
            src={img.src}
            alt={img.alt}
            fill
            priority={i === 0}
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      ))}

      {/* Soft bottom gradient so dots stay legible on light photos */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent"
      />

      {/* Dot indicators */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show photo ${i + 1} of ${images.length}`}
            aria-current={i === index}
            className="h-1.5 rounded-full bg-white/70 hover:bg-white"
            style={{
              width: i === index ? 26 : 6,
              transition:
                "width 400ms cubic-bezier(0.23, 1, 0.32, 1), background-color 200ms ease",
            }}
          />
        ))}
      </div>
    </div>
  );
}
