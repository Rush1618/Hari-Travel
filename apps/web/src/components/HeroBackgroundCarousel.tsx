'use client';

import { useEffect, useState } from 'react';

const HERO_SLIDES = [
  {
    src: '/images/hero-coast.jpg',
    alt: 'Sunlit Indian coastline with turquoise water and palm trees',
  },
  {
    src: '/images/dest-kerala.jpg',
    alt: 'Kerala backwaters houseboat cruising past palm groves',
  },
  {
    src: '/images/dest-maldives.jpg',
    alt: 'Maldives overwater villas above crystal lagoon',
  },
  {
    src: '/images/villa-panchgani.jpg',
    alt: 'Private luxury hillside villa in Panchgani',
  },
  {
    src: '/images/cruise-cordelia.jpg',
    alt: 'Ocean cruise liner sailing at sunset',
  },
  {
    src: '/images/dest-ladakh.jpg',
    alt: 'Pangong Lake in Ladakh framed by Himalayan peaks',
  },
] as const;

export function HeroBackgroundCarousel() {
  const [index, setIndex] = useState(0);
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        setParallaxY(y * 0.18);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <>
      <div
        className="absolute inset-0 overflow-hidden bg-[var(--bg-ink)] will-change-transform"
        style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
      >
        {HERO_SLIDES.map((slide, i) => {
          const isActive = i === index;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              aria-hidden={!isActive}
              className={`absolute inset-0 w-full h-full object-cover object-center will-change-transform transition-opacity duration-[1200ms] ease-in-out ${
                isActive ? 'opacity-100 animate-hero-pan' : 'opacity-0'
              }`}
            />
          );
        })}
      </div>

      {/* Gradient Scrim */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(16, 29, 34, 0.42) 0%, rgba(16, 29, 34, 0.24) 35%, rgba(16, 29, 34, 0.72) 72%, rgba(16, 29, 34, 0.92) 100%)',
        }}
      />
    </>
  );
}
