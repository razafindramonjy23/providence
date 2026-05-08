'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export type MotionCarouselSlide = {
  key: string;
  label?: string;
  title: string;
  body: string;
  tag?: string;
};

type MotionCarouselProps = {
  slides: MotionCarouselSlide[];
  minHeightClass?: string;
  className?: string;
  variant?: 'light' | 'dark';
};

export default function MotionCarousel({
  slides,
  minHeightClass = 'min-h-[220px] sm:min-h-[200px]',
  className = '',
  variant = 'light',
}: MotionCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const paginate = (dir: number) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + slides.length) % slides.length);
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 120 : -120, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -120 : 120, opacity: 0 }),
  };

  const isDark = variant === 'dark';
  const borderStyle = isDark ? 'rgba(255,255,255,0.15)' : 'var(--border)';
  const bgCard = isDark ? 'rgba(255,255,255,0.06)' : 'var(--bg-card)';

  return (
    <div className={`relative rounded-3xl overflow-hidden ${minHeightClass} ${className}`}>
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{
          backgroundColor: bgCard,
          border: `1px solid ${borderStyle}`,
        }}
      />
      <div className="relative p-6 sm:p-8 pb-16 sm:pb-14">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            {slides[current].label && (
              <span
                className="inline-block font-mono text-xs font-bold mb-3 tracking-wide"
                style={{ color: 'var(--gold)' }}
              >
                {slides[current].label}
              </span>
            )}
            {slides[current].tag && (
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-3"
                style={{
                  backgroundColor: 'rgba(173,145,45,0.15)',
                  color: 'var(--gold)',
                  border: '1px solid rgba(173,145,45,0.35)',
                }}
              >
                {slides[current].tag}
              </span>
            )}
            <h3
              className="font-display text-xl sm:text-2xl font-bold mb-3"
              style={{ color: isDark ? 'white' : 'var(--text-primary)' }}
            >
              {slides[current].title}
            </h3>
            <p
              className="font-body text-sm sm:text-base leading-relaxed"
              style={{ color: isDark ? 'rgba(255,255,255,0.78)' : 'var(--text-secondary)' }}
            >
              {slides[current].body}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="absolute bottom-5 left-6 sm:left-8 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Slide ${i + 1}`}
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === current ? '22px' : '7px',
                height: '7px',
                backgroundColor: i === current
                  ? 'var(--gold)'
                  : (isDark ? 'rgba(255,255,255,0.25)' : 'var(--border)'),
              }}
            />
          ))}
        </div>

        <div className="absolute bottom-4 right-5 sm:right-8 flex gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => paginate(-1)}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'var(--bg-secondary)',
              border: `1px solid ${borderStyle}`,
              color: isDark ? 'white' : 'var(--text-secondary)',
            }}
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => paginate(1)}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ backgroundColor: 'var(--gold)', color: 'white' }}
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
