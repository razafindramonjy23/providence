'use client';

import { motion } from 'framer-motion';
import { ReactNode, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type HorizontalCarouselSectionProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export default function HorizontalCarouselSection({ title, subtitle, children }: HorizontalCarouselSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const w = Math.min(el.clientWidth * 0.92, 360);
    el.scrollBy({ left: dir * w, behavior: 'smooth' });
  };

  return (
    <div className="mb-20">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <h3
            className="font-display text-2xl sm:text-3xl font-bold mb-2"
            style={{ color: 'var(--text-primary)' }}
          >
            {title}
          </h3>
          {subtitle && (
            <p className="font-body text-sm sm:text-base max-w-xl" style={{ color: 'var(--text-secondary)' }}>
              {subtitle}
            </p>
          )}
          <div className="w-12 h-0.5 mt-3" style={{ backgroundColor: 'var(--gold)' }} />
        </div>
        <div className="hidden sm:flex gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollBy(-1)}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border)',
              color: 'var(--text-secondary)',
            }}
            aria-label="Scroll left"
          >
            <ChevronLeft size={20} />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollBy(1)}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: 'var(--gold)', color: 'white' }}
            aria-label="Scroll right"
          >
            <ChevronRight size={20} />
          </motion.button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory -mx-1 px-1"
        style={{ scrollbarWidth: 'thin' }}
      >
        {children}
      </div>
    </div>
  );
}
