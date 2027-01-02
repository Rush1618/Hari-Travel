import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 xl:gap-3 select-none group shrink-0">
      {/* Bespoke Villa-Arch & Horizon Monogram */}
      <span
        className={`relative w-9 h-9 xl:w-10 xl:h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
          isLight
            ? 'bg-gradient-to-br from-amber-300/20 to-white/5 border border-amber-200/40 group-hover:border-amber-200/70'
            : 'bg-gradient-to-br from-[#0D4A52] to-[#082E34] border border-[#0D4A52]/20 shadow-sm group-hover:shadow-md'
        }`}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:scale-105"
        >
          {/* Architectural villa arch */}
          <path
            d="M4.5 19V11.5C4.5 7.358 7.858 4 12 4C16.142 4 19.5 7.358 19.5 11.5V19"
            stroke={isLight ? '#F5C76B' : '#F3C669'}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Horizon sun */}
          <circle
            cx="12"
            cy="11.5"
            r="2.6"
            stroke="#FFFFFF"
            strokeWidth="1.4"
          />
          {/* Coastal water lines */}
          <path
            d="M6.5 15.8C8.2 14.9 10.1 14.9 12 15.8C13.9 16.7 15.8 16.7 17.5 15.8"
            stroke={isLight ? '#F5C76B' : '#F3C669'}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M3.5 19H20.5"
            stroke={isLight ? 'rgba(255,255,255,0.7)' : 'rgba(255,255,255,0.75)'}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      </span>

      {/* Refined Editorial Wordmark */}
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span
          className={`font-serif text-[17px] sm:text-[18px] xl:text-[20px] font-semibold tracking-[0.03em] transition-colors ${
            isLight ? 'text-white' : 'text-[#142226]'
          }`}
        >
          Hari <span className={isLight ? 'text-amber-300 font-medium' : 'text-[var(--brand-accent)] font-medium'}>Holiday</span>
        </span>
        {!compact && (
          <span
            className={`hidden sm:block lg:hidden xl:block mt-1 text-[10px] font-medium uppercase tracking-[0.2em] transition-colors ${
              isLight ? 'text-stone-200/90' : 'text-[var(--text-muted)]'
            }`}
          >
            Home · Villas · Cruises
          </span>
        )}
      </span>
    </span>
  );
}
