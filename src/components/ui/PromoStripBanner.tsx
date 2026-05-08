'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

type PromoStripBannerProps = {
  text: string;
  ctaLabel: string;
  href?: string;
  accent?: 'navy' | 'gold';
};

export default function PromoStripBanner({ text, ctaLabel, href = '/contact', accent = 'navy' }: PromoStripBannerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5 }}
      className="relative rounded-2xl overflow-hidden"
      style={{
        background:
          accent === 'navy'
            ? 'linear-gradient(135deg, var(--navy) 0%, #1a2d4a 50%, var(--navy) 100%)'
            : 'linear-gradient(135deg, rgba(173,145,45,0.95) 0%, rgba(173,145,45,0.75) 100%)',
        boxShadow: 'var(--shadow)',
      }}
    >
      <div className="absolute top-0 right-0 w-full h-1 flex opacity-90" aria-hidden>
        {Array.from({ length: 13 }).map((_, i) => (
          <div
            key={i}
            className="flex-1"
            style={{ backgroundColor: i % 2 === 0 ? '#B22234' : 'transparent' }}
          />
        ))}
      </div>
      <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-5 px-5 py-6 sm:px-10 sm:py-8">
        <p
          className={`font-body text-base sm:text-lg font-medium max-w-3xl ${
            accent === 'navy' ? 'text-white/95' : 'text-white'
          }`}
        >
          {text}
        </p>
        <motion.div whileTap={{ scale: 0.98 }} className="w-full md:w-auto shrink-0">
          <Link
            href={href}
            className={`w-full md:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold font-body transition-all hover:gap-3 touch-manipulation ${
              accent === 'navy' ? 'btn-gold text-white' : 'bg-white border border-white/90'
            }`}
            style={accent === 'gold' ? { color: 'var(--navy)' } : undefined}
          >
            {ctaLabel}
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}
