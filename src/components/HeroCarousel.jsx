import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';
import { getItemThumbnail } from '../utils/thumbnails';

export default function HeroCarousel({ onLaunchById, onSelectTab }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[index];

  const handleCta = () => {
    if (slide.targetId) {
      onLaunchById(slide.targetId);
    } else if (slide.targetTab) {
      onSelectTab(slide.targetTab);
    }
  };

  return (
    <section className="relative mx-auto mt-3 max-w-6xl px-4">
      <div
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#d20c0c] via-zinc-900 to-black border-[3px] border-[#d20c0c] px-12 py-6 sm:px-16 sm:py-10 shadow-[0_10px_0_rgba(0,0,0,0.65)] transition-all duration-500"
      >
        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="max-w-xl text-center sm:text-left">
            <span className="inline-block rounded-full bg-black/80 px-3.5 py-1 text-xs font-extrabold tracking-wider text-white border border-[#d20c0c] shadow-sm">
              {slide.badge}
            </span>
            <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-white drop-shadow">
              {slide.title}
            </h1>
            <p className="mt-2 text-sm sm:text-base font-medium text-zinc-200">
              {slide.subtitle}
            </p>
            <button
              onClick={handleCta}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#d20c0c] px-6 py-3 text-base font-extrabold text-white border-2 border-white shadow-[0_5px_0_rgba(0,0,0,0.5)] hover:brightness-110 active:translate-y-0.5 transition cursor-pointer"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{slide.cta}</span>
            </button>
          </div>

          <div className="h-32 w-32 sm:h-44 sm:w-44 shrink-0 overflow-hidden rounded-full border-4 border-[#d20c0c] shadow-xl animate-float-slow bg-zinc-900">
            <img
              src={getItemThumbnail({ id: slide.targetId || (slide.targetTab === 'puzzles' ? 'dino-puzzle' : slide.targetTab === 'videos' ? 'universe-puzzle' : 'animal-quiz') })}
              alt={slide.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Left/Right Arrows */}
        <button
          onClick={() =>
            setIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          aria-label="Previous slide"
          className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-white hover:bg-black/50 transition cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => setIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
          aria-label="Next slide"
          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-black/30 text-white hover:bg-black/50 transition cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Dots */}
        <div className="mt-5 flex justify-center gap-2">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === index ? 'w-8 bg-[#d20c0c]' : 'w-2.5 bg-zinc-600 hover:bg-zinc-400'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
