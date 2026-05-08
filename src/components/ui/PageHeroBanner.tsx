'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { easeOut } from '@/lib/motion';

export type PageHeroBannerProps = {
  badge: string;
  title: string;
  subtitle: string;
  stats: { value: string; label: string }[];
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  /** Photo à droite (desktop) ; en mobile, affichée en haut du bloc texte. */
  heroImage?: { src: string; alt: string };
};

export default function PageHeroBanner({
  badge,
  title,
  subtitle,
  stats,
  primaryCta,
  secondaryCta,
  heroImage,
}: PageHeroBannerProps) {
  return (
    <section
      className="relative pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute -top-32 -right-32 w-[420px] h-[420px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, var(--navy) 0%, transparent 70%)' }}
        />
        <div className="absolute inset-0 stars-pattern opacity-35" />
        <div
          className="absolute bottom-0 left-0 right-0 h-px opacity-40"
          style={{ background: 'linear-gradient(90deg, transparent, var(--gold), transparent)' }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid gap-10 lg:gap-14 items-center ${
            heroImage ? 'lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]' : ''
          }`}
        >
          {heroImage && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.04 }}
              className="relative order-first lg:order-last h-[200px] sm:h-[260px] lg:h-[min(42vh,380px)] rounded-3xl overflow-hidden border shadow-xl lg:translate-y-1"
              style={{
                borderColor: 'var(--border)',
                boxShadow: '0 24px 64px rgba(20, 41, 71, 0.12)',
              }}
            >
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 520px"
                priority
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/15 pointer-events-none"
                aria-hidden
              />
            </motion.div>
          )}

          <div className={heroImage ? 'lg:order-first' : ''}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{
                backgroundColor: 'rgba(173, 145, 45, 0.1)',
                border: '1px solid var(--border)',
              }}
            >
              <span
                className="text-xs font-body font-medium uppercase tracking-widest"
                style={{ color: 'var(--gold)' }}
              >
                {badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 max-w-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              {title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="font-body text-lg sm:text-xl max-w-2xl mb-10"
              style={{ color: 'var(--text-secondary)' }}
            >
              {subtitle}
            </motion.p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-12">
              <motion.div whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                <Link
                  href={primaryCta.href}
                  className="btn-gold inline-flex items-center justify-center px-7 py-3.5 rounded-2xl text-sm font-semibold font-body text-white w-full sm:w-auto min-h-[48px] touch-manipulation"
                >
                  {primaryCta.label}
                </Link>
              </motion.div>
              {secondaryCta && (
                <motion.div whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
                  <Link
                    href={secondaryCta.href}
                    className="inline-flex items-center justify-center px-7 py-3.5 rounded-2xl text-sm font-semibold font-body border-2 transition-colors w-full sm:w-auto min-h-[48px] touch-manipulation"
                    style={{
                      borderColor: 'var(--border)',
                      color: 'var(--text-primary)',
                      backgroundColor: 'var(--bg-card)',
                    }}
                  >
                    {secondaryCta.label}
                  </Link>
                </motion.div>
              )}
            </div>
          </div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08, delayChildren: 0.18 } },
          }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 14 },
                show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: easeOut } },
              }}
              whileTap={{ scale: 0.98 }}
              className="rounded-2xl p-4 sm:p-5 text-center lg:text-left touch-manipulation"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border)',
                boxShadow: 'var(--shadow)',
              }}
            >
              <p className="font-display text-xl sm:text-2xl md:text-3xl font-bold mb-1" style={{ color: 'var(--gold)' }}>
                {s.value}
              </p>
              <p className="font-body text-[11px] sm:text-xs md:text-sm leading-snug" style={{ color: 'var(--text-muted)' }}>
                {s.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
