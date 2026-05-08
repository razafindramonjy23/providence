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
    const w = Math.min(el.clientWidth * 0.88, 380);
    el.scrollBy({ left: dir * w, behavior: 'smooth' });
  };

  const ArrowNav = () => (
    <div className="flex gap-2">
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => scrollBy(-1)}
        className="w-11 h-11 rounded-full flex items-center justify-center touch-manipulation"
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
        className="w-11 h-11 rounded-full flex items-center justify-center touch-manipulation"
        style={{ backgroundColor: 'var(--gold)', color: 'white' }}
        aria-label="Scroll right"
      >
        <ChevronRight size={20} />
      </motion.button>
    </div>
  );

  return (
    <div className="mb-16 sm:mb-20">
      <div className="flex flex-col gap-4 mb-6 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="min-w-0"
          >
            <h3
              className="font-display text-xl sm:text-2xl md:text-3xl font-bold mb-2"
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
          </motion.div>

          <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto shrink-0">
            <p className="sm:hidden font-body text-xs" style={{ color: 'var(--text-muted)' }}>
              ← →
            </p>
            <ArrowNav />
          </div>
        </div>
      </div>

      <motion.div
        ref={scrollRef}
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4 }}
        className="flex gap-4 sm:gap-5 overflow-x-auto pb-4 snap-x snap-mandatory -mx-1 px-1 scroll-touch-x"
        style={{ scrollbarWidth: 'thin' }}
      >
        {children}
      </motion.div>
    </div>
  );
}
