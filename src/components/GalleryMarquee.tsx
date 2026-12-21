import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal } from './Reveal';
import { IMG } from '../lib/gym';

const TICKER = [
  'Morning 6:00–9:30 AM',
  'Evening 4:00–8:00 PM',
  'Deadlift 200KG Club',
  'GBPIET Student Favorite',
  '4.8★ on Google',
];

export function Marquee() {
  return (
    <div className="group overflow-hidden border-y border-white/10 bg-card py-5">
      <div className="flex w-max animate-marquee gap-0 group-hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {TICKER.map((item) => (
              <span
                key={`${copy}-${item}`}
                className="whitespace-nowrap px-6 font-display text-xl uppercase tracking-wider text-white sm:text-2xl"
              >
                <span className="text-lime-electric">★</span>
                <span className="ml-4">{item}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const SHOTS = [IMG.gymWide, IMG.treadmill, IMG.lift, IMG.deadlift, IMG.ourGym];

export function Gallery() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollBy = useCallback((dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 720), behavior: 'smooth' });
  }, []);

  return (
    <section id="gallery" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex items-end justify-between gap-6">
          <h2 className="font-display text-5xl uppercase leading-[0.95] tracking-tight sm:text-7xl">
            Explore
            <br />
            the gym
          </h2>
          <div className="flex gap-3 pb-1">
            <button
              aria-label="Previous photos"
              onClick={() => scrollBy(-1)}
              className="rounded-full border border-white/20 p-3 text-white transition-colors hover:border-lime-electric hover:text-lime-electric"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              aria-label="Next photos"
              onClick={() => scrollBy(1)}
              className="rounded-full border border-white/20 p-3 text-white transition-colors hover:border-lime-electric hover:text-lime-electric"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </Reveal>
      </div>

      <Reveal delay={0.1} scale className="mt-10">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SHOTS.map((src, i) => (
            <div
              key={src}
              className="group relative h-[300px] w-[82vw] shrink-0 snap-center overflow-hidden rounded-2xl border border-white/10 sm:h-[440px] sm:w-[560px]"
            >
              <img
                src={src}
                alt={`Inside easyFit — photo ${i + 1}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60" />
              <span className="absolute bottom-5 left-5 font-display text-sm uppercase tracking-[0.3em] text-white/80">
                0{i + 1}
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
