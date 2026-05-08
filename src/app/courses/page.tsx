'use client';

import PageWrapper from '@/components/layout/PageWrapper'
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import PageHeroBanner from '@/components/ui/PageHeroBanner';
import ImageScrollGallery from '@/components/ui/ImageScrollGallery';
import PromoStripBanner from '@/components/ui/PromoStripBanner';
import HorizontalCarouselSection from '@/components/ui/HorizontalCarouselSection';
import { coursesMedia } from '@/config/site-media';
import { adultCourseCover, isAdultTitleKey } from '@/config/adult-course-media';
import { BookOpen, Briefcase, Award, Users, ArrowRight, Baby, Smile } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { useTranslation } from '@/lib/i18n';
import Image from 'next/image';
import { isKidsTitleKey, kidsCourseCover } from '@/config/kids-course-media';

// Types
type CourseType = 'group' | 'individual' | 'both';
type CourseCategory = 'adult' | 'kids';

interface CourseConfig {
  icon: string;
  iconEl: any;
  level: string;
  duration: number;
  type: CourseType;
  color: string;
  accentColor: string;
  titleKey: keyof typeof translations.fr.courses;
  descKey: keyof typeof translations.fr.courses;
  featured?: boolean;
  category: CourseCategory;
  /** Liens vers pages détaillées (petite enfance). */
  detailPath?: string;
}

// Import translations type for proper typing
import type { translations } from '@/lib/i18n';

// Course definitions - organized by category
const ADULT_PROGRAMS: CourseConfig[] = [
  {
    icon: '📚',
    iconEl: BookOpen,
    level: 'A1–A2',
    duration: 3,
    type: 'group',
    color: 'from-blue-500/10 to-blue-600/5',
    accentColor: '#3b82f6',
    titleKey: 'beginner_title',
    descKey: 'beginner_desc',
    category: 'adult',
  },
  {
    icon: '💬',
    iconEl: Users,
    level: 'B1–B2',
    duration: 4,
    type: 'both',
    color: 'from-emerald-500/10 to-emerald-600/5',
    accentColor: '#10b981',
    titleKey: 'intermediate_title',
    descKey: 'intermediate_desc',
    category: 'adult',
  },
  {
    icon: '🎯',
    iconEl: Award,
    level: 'C1–C2',
    duration: 6,
    type: 'individual',
    color: 'from-purple-500/10 to-purple-600/5',
    accentColor: '#8b5cf6',
    titleKey: 'advanced_title',
    descKey: 'advanced_desc',
    category: 'adult',
  },
  {
    icon: '💼',
    iconEl: Briefcase,
    level: 'B1–C1',
    duration: 4,
    type: 'both',
    color: 'from-amber-500/10 to-amber-600/5',
    accentColor: 'rgb(173, 145, 45)',
    titleKey: 'business_title',
    descKey: 'business_desc',
    featured: true,
    category: 'adult',
  },
  {
    icon: '📝',
    iconEl: Award,
    level: 'B2+',
    duration: 3,
    type: 'group',
    color: 'from-red-500/10 to-red-600/5',
    accentColor: '#ef4444',
    titleKey: 'ielts_title',
    descKey: 'ielts_desc',
    category: 'adult',
  },
];

const KIDS_PROGRAMS: CourseConfig[] = [
  {
    icon: '👶',
    iconEl: Baby,
    level: '0–2 ans',
    duration: 4,
    type: 'group',
    color: 'from-orange-500/10 to-orange-600/5',
    accentColor: '#f97316',
    titleKey: 'nursery_title',
    descKey: 'nursery_desc',
    category: 'kids',
    detailPath: '/programmes/creche',
  },
  {
    icon: '🎨',
    iconEl: Smile,
    level: '2–3 ans',
    duration: 4,
    type: 'group',
    color: 'from-cyan-500/10 to-cyan-600/5',
    accentColor: '#06b6d4',
    titleKey: 'daycare_title',
    descKey: 'daycare_desc',
    category: 'kids',
    detailPath: '/programmes/garderie',
  },
  {
    icon: '🌱',
    iconEl: Smile,
    level: '3–5 ans',
    duration: 4,
    type: 'group',
    color: 'from-lime-500/10 to-lime-600/5',
    accentColor: '#84cc16',
    titleKey: 'preschool_title',
    descKey: 'preschool_desc',
    category: 'kids',
    detailPath: '/programmes/prescolaire',
  },
  {
    icon: '🌟',
    iconEl: Users,
    level: '5–12 ans',
    duration: 4,
    type: 'group',
    color: 'from-pink-500/10 to-pink-600/5',
    accentColor: '#ec4899',
    titleKey: 'kids_title',
    descKey: 'kids_desc',
    category: 'kids',
  },
];

function CourseCard({ course, index }: { course: CourseConfig; index: number }) {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const kidsCover =
    course.category === 'kids' && isKidsTitleKey(course.titleKey) ? kidsCourseCover[course.titleKey] : null;
  const adultCov =
    course.category === 'adult' && isAdultTitleKey(course.titleKey) ? adultCourseCover[course.titleKey] : null;
  const cover = kidsCover
    ? { src: kidsCover.src, alt: locale === 'fr' ? kidsCover.altFr : kidsCover.altEn }
    : adultCov
      ? { src: adultCov.src, alt: locale === 'fr' ? adultCov.altFr : adultCov.altEn }
      : null;
  const coverAlt = cover?.alt ?? '';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`card-hover relative rounded-2xl flex flex-col group overflow-hidden ${course.featured ? 'ring-1' : ''}`}
      style={{
        backgroundColor: 'var(--bg-card)',
        border: `1px solid ${course.featured ? course.accentColor + '60' : 'var(--border)'}`,
        boxShadow: course.featured
          ? `0 0 40px ${course.accentColor}20`
          : 'var(--shadow)',
        borderColor: course.featured ? course.accentColor : undefined,
      }}
    >
      {cover && (
        <div className="relative w-full h-44 shrink-0">
          <Image
            src={cover.src}
            alt={coverAlt}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, 380px"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"
            aria-hidden
          />
        </div>
      )}

      <div className={`relative p-6 flex flex-col flex-1 ${cover ? '' : ''}`}>
      {/* Featured badge */}
      {course.featured && (
        <div
          className={`absolute ${cover ? 'top-4' : '-top-3'} left-6 px-3 py-1 rounded-full text-xs font-semibold font-body text-white z-10`}
          style={{ backgroundColor: course.accentColor }}
        >
          ⭐ {locale === 'fr' ? 'Populaire' : 'Popular'}
        </div>
      )}

      {/* Top gradient */}
      <div
        className={`absolute top-0 right-0 w-32 h-32 rounded-tr-2xl bg-gradient-to-bl ${course.color} pointer-events-none`}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: course.accentColor + '18' }}
      >
        {course.icon}
      </div>

      {/* Content */}
      <h3
        className="font-display text-xl font-bold mb-2"
        style={{ color: 'var(--text-primary)' }}
      >
        {t.courses[course.titleKey]}
      </h3>
      <p
        className="font-body text-sm leading-relaxed flex-1 mb-5"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t.courses[course.descKey]}
      </p>

      {/* Meta info */}
      <div className="flex flex-wrap gap-2 mb-5">
        <span
          className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium font-body"
          style={{ backgroundColor: course.accentColor + '15', color: course.accentColor }}
        >
          📊 {t.courses.level}: {course.level}
        </span>
        <span
          className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium font-body"
          style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-muted)' }}
        >
          ⏱ {course.duration} {t.courses.months}
        </span>
      </div>

      {/* CTA */}
      {course.detailPath ? (
        <Link
          href={course.detailPath}
          className="flex items-center gap-2 text-sm font-semibold font-body transition-all group-hover:gap-3"
          style={{ color: course.accentColor }}
        >
          {t.courses.learn_more}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      ) : (
        <Link
          href="/contact"
          className="flex items-center gap-2 text-sm font-semibold font-body transition-all group-hover:gap-3"
          style={{ color: course.accentColor }}
        >
          {t.courses.learn_more}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      )}
      </div>
    </motion.div>
  );
}

function CoursesSection({ 
  courses, 
  categoryKey, 
  index 
}: { 
  courses: CourseConfig[], 
  categoryKey: 'adult_programs' | 'kids_programs',
  index: number 
}) {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div ref={ref} className="mb-20">
      {/* Category title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mb-8"
      >
        <h3
          className="font-display text-2xl sm:text-3xl font-bold mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          {t.courses[categoryKey]}
        </h3>
        <div
          className="w-12 h-0.5"
          style={{ backgroundColor: 'var(--gold)' }}
        />
      </motion.div>

      {/* Category courses grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, courseIndex) => (
          <CourseCard 
            key={`${categoryKey}-${courseIndex}`} 
            course={course} 
            index={courseIndex} 
          />
        ))}
      </div>
    </div>
  );
}

export default function Courses() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const cp = t.coursesPage;
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <PageWrapper>
      <PageHeroBanner
        badge={cp.heroBadge}
        title={cp.heroTitle}
        subtitle={cp.heroSubtitle}
        stats={[
          { value: t.hero.stat1_value, label: t.hero.stat1_label },
          { value: t.hero.stat2_value, label: t.hero.stat2_label },
          { value: t.hero.stat3_value, label: t.hero.stat3_label },
          { value: String(ADULT_PROGRAMS.length + KIDS_PROGRAMS.length), label: cp.stat_programs },
        ]}
        primaryCta={{ label: cp.ctaPrimary, href: '/contact' }}
        secondaryCta={{ label: cp.ctaSecondary, href: '/contact' }}
        heroImage={{
          src: coursesMedia.hero.src,
          alt: locale === 'fr' ? coursesMedia.hero.alt.fr : coursesMedia.hero.alt.en,
        }}
      />

      <section
        id="formations"
        className="py-16 lg:py-24"
        style={{ backgroundColor: 'var(--bg-secondary)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-4xl mx-auto">
            <PromoStripBanner
              text={cp.midBannerText}
              ctaLabel={cp.midBannerCta}
              href="/contact"
              accent="gold"
            />
          </div>

          {/* Section header (liste) */}
          <div className="text-center mb-14" ref={titleRef}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{
                backgroundColor: 'rgba(173, 145, 45, 0.1)',
                border: '1px solid var(--border)',
              }}
            >
              <span className="text-xs font-medium font-body uppercase tracking-widest" style={{ color: 'var(--gold)' }}>
                {t.courses.title}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.courses.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-body text-lg max-w-2xl mx-auto"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t.courses.subtitle}
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={titleInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-16 h-0.5 mx-auto mt-6 origin-center"
              style={{ backgroundColor: 'var(--gold)' }}
            />
          </div>

          <CoursesSection
            courses={ADULT_PROGRAMS}
            categoryKey="adult_programs"
            index={0}
          />

          <HorizontalCarouselSection
            title={cp.kidsCarouselTitle}
            subtitle={cp.kidsCarouselSubtitle}
          >
            {KIDS_PROGRAMS.map((course, courseIndex) => (
              <div
                key={`kid-${courseIndex}`}
                className="min-w-[min(100%,340px)] sm:min-w-[360px] max-w-[400px] flex-shrink-0 snap-center"
              >
                <CourseCard course={course} index={courseIndex} />
              </div>
            ))}
          </HorizontalCarouselSection>
        </div>
      </section>

      <ImageScrollGallery
        items={coursesMedia.gallery}
        locale={locale}
        title={cp.galleryTitle}
        subtitle={cp.gallerySubtitle}
        footerNote={cp.galleryPhotoNote}
      />
    </PageWrapper>
  )
}
