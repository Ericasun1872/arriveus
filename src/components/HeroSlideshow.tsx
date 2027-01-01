"use client";

import Image from "next/image";

export type HeroSlide = {
  src: string;
  alt: string;
  category: string;
  href: string;
  position?: string;
};

export function HeroSlideshow({
  slides,
  index,
}: {
  slides: HeroSlide[];
  index: number;
}) {
  return (
    <div className="absolute inset-0">
      {slides.map((slide, i) => {
        const active = i === index;
        return (
          <Image
            key={slide.src}
            src={slide.src}
            alt={active ? slide.alt : ""}
            fill
            preload={i === 0}
            sizes="100vw"
            className={`object-cover transition-opacity duration-[1400ms] ease-in-out ${
              slide.position ?? "object-[center_45%]"
            } ${active ? "opacity-100" : "opacity-0"}`}
          />
        );
      })}
    </div>
  );
}
