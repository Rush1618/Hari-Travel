'use client';

import { useEffect, useRef, useState } from 'react';

type RevealVariant = 'up' | 'scale' | 'left' | 'right';

interface ScrollRevealProps {
  children: React.ReactNode;
  delayMs?: number;
  variant?: RevealVariant;
  className?: string;
}

const HIDDEN_CLASSES: Record<RevealVariant, string> = {
  up: 'opacity-0 translate-y-8 blur-[2px]',
  scale: 'opacity-0 scale-[0.95] translate-y-5 blur-[2px]',
  left: 'opacity-0 -translate-x-7 blur-[2px]',
  right: 'opacity-0 translate-x-7 blur-[2px]',
};

export function ScrollReveal({
  children,
  delayMs = 0,
  variant = 'up',
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
        visible ? 'opacity-100 translate-x-0 translate-y-0 scale-100 blur-0' : HIDDEN_CLASSES[variant]
      } ${className}`}
      style={{ transitionDelay: `${delayMs}ms` }}
    >
      {children}
    </div>
  );
}
