import React, { useEffect, useRef, useState } from 'react';
import { MARQUEE_ROW_1, MARQUEE_ROW_2, type MarqueeTile } from '../data/portfolioData';
import { calculateMarqueeOffset } from '../utils/portfolioMath';

const ROW_1_ITEMS = [...MARQUEE_ROW_1, ...MARQUEE_ROW_1, ...MARQUEE_ROW_1];
const ROW_2_ITEMS = [...MARQUEE_ROW_2, ...MARQUEE_ROW_2, ...MARQUEE_ROW_2];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    const updateOffset = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const nextOffset = calculateMarqueeOffset(
        window.scrollY,
        sectionTop,
        window.innerHeight
      );
      setOffset(nextOffset);
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOffset);
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="SilentDev projects and skills"
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-x-clip"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div className="overflow-hidden w-full flex justify-center">
          <div
            className="flex gap-3 shrink-0"
            style={{
              transform: `translate3d(${offset - 200}px, 0, 0)`,
              willChange: 'transform',
            }}
          >
            {ROW_1_ITEMS.map((tile, index) => (
              <MarqueeTileCard key={`row1-${index}`} tile={tile} index={index} />
            ))}
          </div>
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div className="overflow-hidden w-full flex justify-center">
          <div
            className="flex gap-3 shrink-0"
            style={{
              transform: `translate3d(${-(offset - 200)}px, 0, 0)`,
              willChange: 'transform',
            }}
          >
            {ROW_2_ITEMS.map((tile, index) => (
              <MarqueeTileCard key={`row2-${index}`} tile={tile} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MarqueeTileCard({ tile, index }: { tile: MarqueeTile; index: number }) {
  return (
    <div className={`relative w-[320px] sm:w-[420px] h-[220px] sm:h-[270px] shrink-0 rounded-2xl overflow-hidden bg-gradient-to-br ${tile.gradient} border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.35)]`}>
      <div className="absolute inset-0 opacity-25 bg-[linear-gradient(rgba(255,255,255,0.22)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] bg-[size:42px_42px]" />
      <div className="hero-orb -right-8 -top-10 h-36 w-36 bg-white/25" style={{ animationDelay: `${-(index % 5)}s` }} />
      <div className="hero-diamond right-8 bottom-8" style={{ animationDelay: `${-(index % 4)}s` }} />
      <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
        <p className="text-white/75 uppercase tracking-[0.28em] text-[11px] sm:text-xs font-semibold">SilentDev</p>
        <h3 className="mt-2 text-white font-black uppercase leading-[0.95] text-3xl sm:text-5xl drop-shadow-lg">{tile.title}</h3>
        <p className="mt-3 text-white/85 text-sm sm:text-base font-medium">{tile.subtitle}</p>
      </div>
    </div>
  );
}
