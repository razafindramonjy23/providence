'use client';

import PageWrapper from '@/components/layout/PageWrapper'
import { aboutMedia } from '@/config/site-media';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';
import { useLanguage } from '@/lib/language-context';
import { useTranslation } from '@/lib/i18n';

const features = [
  { emoji: '👨‍🏫', key: 'feature1' as const, gradient: 'from-blue-500 to-blue-600' },
  { emoji: '🗣️', key: 'feature2' as const, gradient: 'from-emerald-500 to-teal-600' },
  { emoji: '📅', key: 'feature3' as const, gradient: 'from-amber-500 to-orange-600' },
  { emoji: '📈', key: 'feature4' as const, gradient: 'from-purple-500 to-violet-600' },
];

export default function About() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <PageWrapper>
      <section
        id="apropos"
        className="py-24 lg:py-32 relative overflow-hidden"
        style={{ backgroundColor: 'var(--bg-primary)' }}
      >
        {/* Background decoration */}
        <div
          className="absolute right-0 top-0 w-1/2 h-full opacity-5 pointer-events-none"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 28px, var(--navy) 28px, var(--navy) 30px)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{
                backgroundColor: 'rgba(173, 145, 45, 0.1)',
                border: '1px solid var(--border)',
              }}
            >
              <span className="text-xs font-medium font-body uppercase tracking-widest" style={{ color: 'var(--gold)' }}>
                {locale === 'fr' ? 'Notre Approche' : 'Our Approach'}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.about.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-body text-lg max-w-2xl mx-auto"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t.about.subtitle}
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-16 h-0.5 mx-auto mt-6 origin-center"
              style={{ backgroundColor: 'var(--gold)' }}
            />
          </div>

          {/* Two-column layout */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Visual */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="relative"
            >
              {/* Main visual card */}
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{
                  minHeight: '400px',
                }}
              >
                <Image
                  src={aboutMedia.story.src}
                  alt={locale === 'fr' ? aboutMedia.story.alt.fr : aboutMedia.story.alt.en}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 560px"
                />
                <div
                  className="absolute inset-0 z-[1]"
                  style={{
                    background:
                      'linear-gradient(135deg, color-mix(in srgb, var(--navy) 92%, transparent) 0%, color-mix(in srgb, var(--navy) 78%, transparent) 45%, color-mix(in srgb, var(--navy) 65%, transparent) 100%)',
                  }}
                />

                {/* American flag stripe decoration */}
                <div className="absolute top-0 right-0 w-3 h-full flex flex-col z-[2]">
                  {[...Array(7)].map((_, i) => (
                    <div
                      key={i}
                      className="flex-1"
                      style={{ backgroundColor: i % 2 === 0 ? '#B22234' : 'transparent' }}
                    />
                  ))}
                </div>

                {/* Stars canton */}
                <div
                  className="absolute top-0 right-3 w-12 h-28 flex flex-wrap gap-1 p-2 items-center justify-center z-[2]"
                  style={{ backgroundColor: '#3C3B6E' }}
                >
                  {[...Array(15)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="star-decoration"
                      style={{ width: '6px', height: '6px', opacity: 0.8 }}
                      animate={{ opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>

                {/* Content */}
                <div className="relative z-10 p-8">
                  <p className="font-display text-5xl font-bold text-white mb-2">
                    The
                  </p>
                  <p className="font-display text-5xl font-bold mb-6" style={{ color: 'var(--gold)' }}>
                    American
                  </p>
                  <p className="font-display text-3xl font-bold text-white mb-8">
                    Way of Learning
                  </p>

                  {/* Method steps */}
                  {[
                    { n: '01', text: locale === 'fr' ? 'Immersion totale' : 'Total immersion' },
                    { n: '02', text: locale === 'fr' ? 'Pratique intensive' : 'Intensive practice' },
                    { n: '03', text: locale === 'fr' ? 'Confiance acquise' : 'Confidence gained' },
                  ].map((step) => (
                    <div key={step.n} className="flex items-center gap-4 mb-4 last:mb-0">
                      <span
                        className="font-mono text-sm font-bold"
                        style={{ color: 'var(--gold)' }}
                      >
                        {step.n}
                      </span>
                      <div className="w-12 h-px" style={{ backgroundColor: 'var(--gold)', opacity: 0.3 }} />
                      <span className="text-white/80 font-body text-sm">{step.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating stat card */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -left-6 rounded-2xl p-4 shadow-xl"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                    style={{ backgroundColor: 'rgba(173, 145, 45, 0.1)' }}
                  >
                    🏆
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold" style={{ color: 'var(--gold)' }}>
                      #1
                    </p>
                    <p className="font-body text-xs" style={{ color: 'var(--text-muted)' }}>
                      {locale === 'fr' ? 'École à Tana' : 'School in Tana'}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right - Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.key}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="card-hover rounded-2xl p-6"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                    style={{ backgroundColor: 'rgba(173, 145, 45, 0.1)' }}
                  >
                    {feature.emoji}
                  </div>
                  <h3
                    className="font-display text-lg font-bold mb-2"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {t.about[`${feature.key}_title` as keyof typeof t.about]}
                  </h3>
                  <p
                    className="font-body text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {t.about[`${feature.key}_desc` as keyof typeof t.about]}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
