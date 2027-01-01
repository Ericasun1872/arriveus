"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { HeroSlideshow, type HeroSlide } from "@/components/HeroSlideshow";

const INTERVAL_MS = 6500;

export function HomeHero({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const activeSlide = slides[index] ?? slides[0];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduceMotion || slides.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [reduceMotion, slides.length]);

  return (
    <section className="relative isolate min-h-[68vh] overflow-hidden sm:min-h-[72vh]">
      <HeroSlideshow slides={slides} index={index} />
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,22,46,0.62)_0%,rgba(8,22,46,0.28)_22%,rgba(8,22,46,0.08)_48%,rgba(8,22,46,0.52)_78%,rgba(8,22,46,0.8)_100%)]"
        aria-hidden
      />

      <div className="relative mx-auto min-h-[68vh] max-w-6xl px-4 sm:min-h-[72vh] sm:px-6">
        <div className="absolute inset-x-4 top-4 text-center sm:inset-x-6 sm:top-5 md:top-6">
          <p className="animate-rise font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] sm:text-5xl md:text-6xl">
            ArriveUS
          </p>
          <h1
            className="animate-rise mx-auto mt-2 max-w-2xl text-2xl font-semibold leading-snug text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)] sm:mt-3 sm:text-3xl"
            style={{ animationDelay: "80ms" }}
          >
            미국 정착, 필요한 정보만 깔끔하게
          </h1>
          {activeSlide ? (
            <Link
              href={activeSlide.href}
              className="animate-rise mt-3 inline-flex items-center rounded-full border border-white/40 bg-[rgba(8,22,46,0.55)] px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-[rgba(8,22,46,0.7)]"
              style={{ animationDelay: "110ms" }}
            >
              {activeSlide.category} 가이드
            </Link>
          ) : null}
        </div>

        <div className="absolute inset-x-4 bottom-2 sm:inset-x-6 sm:bottom-3 md:bottom-4">
          <p
            className="animate-rise max-w-xl text-[0.95rem] leading-relaxed text-white/92 sm:text-base"
            style={{ animationDelay: "140ms" }}
          >
            DMV부터 은행, 의료, 생활(첫 주), 세금, 이민국, 취업, 주거까지 —
            한국인 기준으로 정리한 단계별 가이드입니다.
          </p>
          <div
            className="animate-rise mt-3 flex flex-wrap gap-3"
            style={{ animationDelay: "200ms" }}
          >
            <Link
              href="/search"
              className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[var(--brand)] transition hover:bg-white/90"
            >
              검색·상황별 시작
            </Link>
            <Link
              href="/guides/life/first-week"
              className="inline-flex items-center justify-center rounded-lg border border-white/40 bg-white/12 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              도착 첫 7일부터
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
