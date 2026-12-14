"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/images/alice-portrait.jpg", alt: "Alice Blade, content creator and AI agent developer", position: "object-center" },
  { src: "/images/alice-studio-close.jpg", alt: "Alice Blade in a grey blazer in her studio", position: "object-top" },
  { src: "/images/alice-profile.jpg", alt: "Alice Blade in profile, wearing a grey blazer", position: "object-center" },
  { src: "/images/alice-office-full.jpg", alt: "Alice Blade standing in her office", position: "object-top" },
];

const INTERVAL_MS = 5000;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div
      className="relative aspect-[4/5] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {slides.map((s, i) => (
        <Image
          key={s.src}
          src={s.src}
          alt={s.alt}
          fill
          priority={i === 0}
          sizes="(min-width: 1024px) 40vw, 90vw"
          aria-hidden={i !== index}
          className={`object-cover ${s.position} transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="absolute bottom-5 right-5 flex gap-2">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-current={i === index}
            className={`h-1.5 transition-all ${i === index ? "w-8 bg-paper" : "w-4 bg-paper/40 hover:bg-paper/70"}`}
          />
        ))}
      </div>
    </div>
  );
}
