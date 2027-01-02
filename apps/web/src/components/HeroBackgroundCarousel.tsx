'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { withBasePath } from '@/lib/assets';

const HERO_SLIDES = [
  {
    src: withBasePath('/images/hero-coast.jpg'),
    alt: 'Sunlit Indian coastline with turquoise water and palm trees',
  },
  {
    src: withBasePath('/images/dest-kerala.jpg'),
    alt: 'Kerala backwaters houseboat cruising past palm groves',
  },
  {
    src: withBasePath('/images/dest-maldives.jpg'),
    alt: 'Maldives overwater villas above crystal lagoon',
  },
  {
    src: withBasePath('/images/villa-panchgani.jpg'),
    alt: 'Private luxury hillside villa in Panchgani',
  },
  {
    src: withBasePath('/images/cruise-cordelia.jpg'),
    alt: 'Ocean cruise liner sailing at sunset',
  },
  {
    src: withBasePath('/images/dest-ladakh.jpg'),
    alt: 'Pangong Lake in Ladakh framed by Himalayan peaks',
  },
] as const;

export function HeroBackgroundCarousel() {
  const [index, setIndex] = useState(0);
  const [mountedSlides, setMountedSlides] = useState<number[]>([0]);
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const preloadNext = window.setTimeout(() => {
      const next = (index + 1) % HERO_SLIDES.length;
      setMountedSlides((prev) => (prev.includes(next) ? prev : [...prev, next]));
    }, 1500);
    return () => window.clearTimeout(preloadNext);
  }, [index]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => {
        const next = (prev + 1) % HERO_SLIDES.length;
        setMountedSlides((loaded) => (loaded.includes(next) ? loaded : [...loaded, next]));
        return next;
      });
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!parallaxRef.current) return;
        const y = Math.min(window.scrollY, window.innerHeight);
        parallaxRef.current.style.transform = `translate3d(0, ${y * 0.16}px, 0)`;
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
        ref={parallaxRef}
        className="absolute inset-0 overflow-hidden bg-[var(--bg-ink)] will-change-transform"
      >
        {HERO_SLIDES.map((slide, i) => {
          if (!mountedSlides.includes(i)) return null;
          const isActive = i === index;
          return (
            <Image
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="100vw"
              quality={76}
              priority={i === 0}
              loading={i === 0 ? 'eager' : 'lazy'}
              aria-hidden={!isActive}
              className={`object-cover object-center will-change-transform transition-opacity duration-[1200ms] ease-in-out ${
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
            'linear-gradient(180deg, rgba(16, 29, 34, 0.48) 0%, rgba(16, 29, 34, 0.28) 35%, rgba(16, 29, 34, 0.74) 72%, rgba(16, 29, 34, 0.92) 100%)',
        }}
      />
    </>
  );
}
