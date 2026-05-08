'use client';

import Link from 'next/link';
import PageWrapper from '@/components/layout/PageWrapper';
import { motion, useInView } from 'framer-motion';
import { useMemo, useRef } from 'react';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { useTranslation } from '@/lib/i18n';
import type { EarlyYearsProgramId } from '@/lib/i18n';
import MotionCarousel from '@/components/ui/MotionCarousel';
import PromoStripBanner from '@/components/ui/PromoStripBanner';
import ImageScrollGallery from '@/components/ui/ImageScrollGallery';
import { earlyYearsMedia } from '@/config/early-years-media';
import Image from 'next/image';

const CROSS_LINKS: Record<EarlyYearsProgramId, { href: string; program: EarlyYearsProgramId }[]> = {
  nursery: [
    { href: '/programmes/garderie', program: 'daycare' },
    { href: '/programmes/prescolaire', program: 'preschool' },
  ],
  daycare: [
    { href: '/programmes/creche', program: 'nursery' },
    { href: '/programmes/prescolaire', program: 'preschool' },
  ],
  preschool: [
    { href: '/programmes/creche', program: 'nursery' },
    { href: '/programmes/garderie', program: 'daycare' },
  ],
};

export default function EarlyYearsProgramPage({ programId }: { programId: EarlyYearsProgramId }) {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const copy = t.earlyYears[programId];
  const common = t.earlyYears;
  const media = earlyYearsMedia[programId];
  const heroAlt = locale === 'fr' ? media.hero.alt.fr : media.hero.alt.en;
  const topRef = useRef(null);
  const inView = useInView(topRef, { once: true, margin: '-80px' });

  const highlightSlides = useMemo(
    () =>
      copy.highlights.map((h, i) => ({
        key: `hl-${i}`,
        title: h.title,
        body: h.text,
        tag: locale === 'fr' ? 'Atout' : 'Highlight',
      })),
    [copy.highlights, locale],
  );

  const momentSlides = useMemo(
    () =>
      copy.moments.map((m, i) => ({
        key: `mo-${i}`,
        label: m.label,
        title: m.title,
        body: m.body,
      })),
    [copy.moments],
  );

  const voiceSlides = useMemo(
    () =>
      copy.voices.map((v, i) => ({
        key: `vo-${i}`,
        tag: v.role,
        title: v.name,
        body: `« ${v.quote} »`,
      })),
    [copy.voices],
  );

  return (
    <PageWrapper>
      {/* —— Hero + bannière latérale —— */}
      <section
        className="relative pt-28 pb-12 lg:pt-36 lg:pb-16 overflow-hidden"
        style={{ backgroundColor: 'var(--bg-primary)' }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, var(--navy) 0%, transparent 70%)' }}
          />
          <div className="absolute inset-0 stars-pattern opacity-40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={topRef}>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 text-sm font-medium font-body transition-colors hover:opacity-80"
              style={{ color: 'var(--gold)' }}
            >
              <ArrowLeft size={16} />
              {common.backToCourses}
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.05 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                style={{
                  backgroundColor: 'rgba(173, 145, 45, 0.1)',
                  border: '1px solid var(--border)',
                }}
              >
                <Sparkles size={14} style={{ color: 'var(--gold)' }} />
                <span className="text-xs font-body font-medium uppercase tracking-widest" style={{ color: 'var(--gold)' }}>
                  {copy.heroBadge}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.08 }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-4"
                style={{ color: 'var(--text-primary)' }}
              >
                {copy.heroTitle}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.12 }}
                className="font-body text-lg leading-relaxed mb-6"
                style={{ color: 'var(--text-secondary)' }}
              >
                {copy.heroSubtitle}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="font-body text-base leading-relaxed max-w-2xl"
                style={{ color: 'var(--text-secondary)' }}
              >
                {copy.intro}
              </motion.p>
            </div>

            <motion.aside
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="lg:col-span-5 space-y-5"
            >
              <div
                className="relative rounded-3xl overflow-hidden h-[300px] sm:h-[340px] lg:h-[400px] border"
                style={{ borderColor: 'var(--border)', boxShadow: 'var(--shadow)' }}
              >
                <Image
                  src={media.hero.src}
                  alt={heroAlt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[rgb(20,41,71)] via-[rgb(20,41,71)]/35 to-transparent"
                  aria-hidden
                />
                <div className="absolute top-0 right-0 w-2 h-full flex flex-col opacity-70 z-[1]" aria-hidden>
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div
                      key={i}
                      className="flex-1"
                      style={{ backgroundColor: i % 2 === 0 ? '#B22234' : 'transparent' }}
                    />
                  ))}
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 z-[2]">
                  <p className="font-display text-lg sm:text-xl font-bold text-white mb-2">{copy.sidebarBannerTitle}</p>
                  <p className="font-body text-sm leading-relaxed text-white/88 line-clamp-4">{copy.sidebarBannerBody}</p>
                  <span
                    className="inline-block mt-4 px-4 py-2 rounded-xl font-display text-sm font-bold"
                    style={{ backgroundColor: 'rgba(173,145,45,0.35)', color: 'white' }}
                  >
                    {copy.agePill}
                  </span>
                </div>
              </div>

              <motion.div
                className="grid grid-cols-3 gap-2 sm:gap-3"
                initial="hidden"
                animate={inView ? 'show' : 'hidden'}
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
                }}
              >
                {copy.heroStats.map((s, i) => (
                  <motion.div
                    key={i}
                    variants={{
                      hidden: { opacity: 0, y: 12 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="rounded-2xl p-3 sm:p-4 text-center touch-manipulation"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    <p className="font-display text-base sm:text-lg md:text-xl font-bold mb-1" style={{ color: 'var(--gold)' }}>
                      {s.value}
                    </p>
                    <p className="font-body text-[9px] sm:text-xs leading-tight" style={{ color: 'var(--text-muted)' }}>
                      {s.label}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.aside>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.28 }}
            className="mt-12 max-w-5xl"
          >
            <PromoStripBanner
              text={copy.promoStripLine}
              ctaLabel={copy.promoStripCta}
              href="/contact"
              accent="navy"
            />
          </motion.div>
        </div>
      </section>

      <ImageScrollGallery
        items={media.gallery}
        locale={locale}
        title={common.galleryTitle}
        subtitle={common.gallerySubtitle}
        footerNote={common.photoNote}
      />

      {/* —— Carrousel points forts —— */}
      <section className="py-16 lg:py-20" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            {copy.highlightsSectionTitle}
          </h2>
          <div className="w-16 h-0.5 mb-10" style={{ backgroundColor: 'var(--gold)' }} />
          <div className="max-w-4xl">
            <MotionCarousel slides={highlightSlides} minHeightClass="min-h-[240px]" />
          </div>
        </div>
      </section>

      {/* —— Journée type —— */}
      <section className="py-16 lg:py-20" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            {copy.momentsTitle}
          </h2>
          <div className="w-16 h-0.5 mb-10" style={{ backgroundColor: 'var(--gold)' }} />
          <MotionCarousel slides={momentSlides} minHeightClass="min-h-[260px]" />
        </div>
      </section>

      {/* —— Pédagogie + bannière or —— */}
      <section className="py-16 lg:py-20" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
            {copy.pedagogyTitle}
          </h2>
          <p className="font-body text-lg max-w-3xl mb-10" style={{ color: 'var(--text-secondary)' }}>
            {copy.pedagogyLead}
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {copy.pedagogyPoints.map((pt, i) => (
              <div
                key={i}
                className="rounded-2xl p-6 card-hover"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
              >
                <h3 className="font-body font-semibold mb-2" style={{ color: 'var(--gold)' }}>
                  {pt.title}
                </h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {pt.text}
                </p>
              </div>
            ))}
          </div>
          <PromoStripBanner
            text={copy.partnershipText}
            ctaLabel={common.contactTeam}
            href="/contact"
            accent="gold"
          />
        </div>
      </section>

      {/* —— Blocs détail —— */}
      <section className="py-16 lg:py-20" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
          {[
            { title: copy.inSettingTitle, body: copy.inSettingText },
            { title: copy.routineTitle, body: copy.routineText },
            { title: copy.settlingTitle, body: copy.settlingText },
            { title: copy.inclusionTitle, body: copy.inclusionText },
          ].map((block, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="rounded-3xl p-8"
              style={{
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border)',
              }}
            >
              <h2 className="font-display text-2xl font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                {block.title}
              </h2>
              <p className="font-body leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {block.body}
              </p>
            </motion.article>
          ))}
        </div>
      </section>

      {/* —— Témoignages / mentions —— */}
      <section className="py-16 lg:py-20" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2 text-center" style={{ color: 'var(--text-primary)' }}>
            {copy.voicesTitle}
          </h2>
          <div className="w-16 h-0.5 mx-auto mb-10" style={{ backgroundColor: 'var(--gold)' }} />
          <div className="max-w-3xl mx-auto">
            <MotionCarousel slides={voiceSlides} variant="dark" minHeightClass="min-h-[280px]" />
          </div>
        </div>
      </section>

      {/* —— CTA final —— */}
      <section className="py-20 relative overflow-hidden" style={{ backgroundColor: 'var(--navy)' }}>
        <div className="absolute inset-0 stars-pattern opacity-20 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">{copy.partnershipTitle}</h2>
            <p className="font-body text-lg leading-relaxed text-white/75 mb-8">{copy.partnershipText}</p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold font-body text-white"
              >
                {common.bookVisit}
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold font-body transition-colors border"
                style={{
                  borderColor: 'rgba(255,255,255,0.25)',
                  color: 'white',
                  backgroundColor: 'rgba(255,255,255,0.06)',
                }}
              >
                {common.contactTeam}
              </Link>
            </div>
          </div>

          <div
            className="mt-12 rounded-3xl p-8"
            style={{ backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)' }}
          >
            <h3 className="font-display text-xl font-bold text-white mb-2">{copy.nextStepTitle}</h3>
            <p className="font-body text-white/70 max-w-2xl mb-6">{copy.nextStepText}</p>
            <p className="font-body text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--gold)' }}>
              {common.exploreAlso}
            </p>
            <div className="flex flex-wrap gap-3">
              {CROSS_LINKS[programId].map((x) => (
                <Link
                  key={x.href}
                  href={x.href}
                  className="px-4 py-2 rounded-xl text-sm font-medium font-body border transition-colors hover:bg-white/10"
                  style={{ borderColor: 'rgba(255,255,255,0.25)', color: 'white' }}
                >
                  {t.earlyYears[x.program].navShort}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
