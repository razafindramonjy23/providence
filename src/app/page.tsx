'use client';

import PageWrapper from '@/components/layout/PageWrapper'
import ImageScrollGallery from '@/components/ui/ImageScrollGallery';
import { homeMedia } from '@/config/site-media';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Play, Star } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { useTranslation } from '@/lib/i18n';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import Image from 'next/image';
import { useState } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  }),
};

function HowItWorksCarousel({ locale }: { locale: string }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const isNarrow = useMediaQuery('(max-width: 639px)');
  const slide = isNarrow ? 56 : 200;

  const steps = locale === 'fr'
    ? [
      { num: '01', tag: 'Gratuit & en ligne', title: 'Évaluation de niveau', text: 'Un test de placement gratuit détermine votre niveau exact (A1 à C2). Vous rejoignez un groupe parfaitement adapté.' },
      { num: '02', tag: 'Sur mesure', title: 'Programme personnalisé', text: 'Anglais général, des affaires, préparation aux examens ou juniors — le programme évolue à votre rythme.' },
      { num: '03', tag: 'Immersif', title: 'Apprentissage actif', text: 'Jeux de rôle, débats, simulations professionnelles dans un environnement 100% anglophone.' },
      { num: '04', tag: 'Résultats garantis', title: 'Suivi & certification', text: 'Tests mensuels, rapports de progression et coaching avant les examens officiels.' },
    ]
    : [
      { num: '01', tag: 'Free & online', title: 'Level assessment', text: 'A free placement test determines your exact level (A1 to C2). You join a perfectly matched group.' },
      { num: '02', tag: 'Tailored', title: 'Personalised programme', text: 'General, business, exam prep or junior English — the programme adapts to your pace.' },
      { num: '03', tag: 'Immersive', title: 'Active learning', text: 'Role plays, debates, professional simulations in a 100% English-speaking environment.' },
      { num: '04', tag: 'Guaranteed results', title: 'Progress & certification', text: 'Monthly tests, progress reports and coaching before official exams.' },
    ];

  const paginate = (dir: number) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + steps.length) % steps.length);
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? slide : -slide, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -slide : slide, opacity: 0 }),
  };

  return (
    <div>
      <div
        className="relative rounded-3xl overflow-hidden min-h-[280px] sm:min-h-[240px]"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
      >
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: isNarrow ? 0.28 : 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="p-5 pb-24 sm:p-8 sm:pb-20"
          >
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
              <span className="font-display text-4xl sm:text-5xl font-bold opacity-20 shrink-0" style={{ color: 'var(--gold)' }}>{steps[current].num}</span>
              <div className="min-w-0 flex-1">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-3"
                  style={{ backgroundColor: 'rgba(173,145,45,0.1)', color: 'var(--gold)', border: '1px solid rgba(173,145,45,0.3)' }}>
                  {steps[current].tag}
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{steps[current].title}</h3>
                <p className="font-body text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{steps[current].text}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="absolute bottom-5 left-5 sm:left-8 flex gap-2">
          {steps.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
              className="rounded-full transition-all duration-300 touch-manipulation min-w-[44px] min-h-[44px] flex items-center justify-center p-2 -m-2"
              style={{ width: i === current ? 24 : 10, height: 10, backgroundColor: i === current ? 'var(--gold)' : 'var(--border)' }}
              aria-label={`Étape ${i + 1}`}
            />
          ))}
        </div>

        {/* Nav */}
        <div className="absolute bottom-4 right-4 sm:right-6 flex gap-2">
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => paginate(-1)}
            className="w-11 h-11 rounded-full flex items-center justify-center touch-manipulation"
            style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}
            aria-label="Étape précédente"
          >
            <ChevronLeft size={16} />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => paginate(1)}
            className="w-11 h-11 rounded-full flex items-center justify-center touch-manipulation"
            style={{ backgroundColor: 'var(--gold)', color: 'white' }}
            aria-label="Étape suivante"
          >
            <ChevronRight size={16} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PageWrapper>
      <section
        id="accueil"
        className="relative min-h-[100dvh] flex items-center overflow-hidden hero-stripes"
        style={{ backgroundColor: 'var(--bg-primary)' }}
      >
        {/* Background decorations */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Large circle gradient */}
          <div
            className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, var(--navy) 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, var(--gold) 0%, transparent 70%)' }}
          />

          {/* Stars pattern grid */}
          <div className="absolute inset-0 stars-pattern opacity-50" />

          {/* American flag stars constellation - subtle */}
          {[...Array(13)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute star-decoration"
              style={{
                left: `${10 + (i % 5) * 18}%`,
                top: `${15 + Math.floor(i / 5) * 20}%`,
                opacity: 0.12,
              }}
              animate={{
                opacity: [0.08, 0.2, 0.08],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3 + i * 0.4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: i * 0.2,
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12 sm:pt-24 sm:pb-16 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left content */}
            <div>
              {/* Badge */}
              <motion.div
                custom={0}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                style={{
                  backgroundColor: 'rgba(173, 145, 45, 0.1)',
                  border: '1px solid var(--border)',
                }}
              >
                <span className="text-gold text-xs">★</span>
                <span className="text-xs font-medium font-body uppercase tracking-widest" style={{ color: 'var(--gold)' }}>
                  {t.hero.badge}
                </span>
              </motion.div>

              {/* Title */}
              <motion.h1
                custom={1}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] mb-6"
                style={{ color: 'var(--text-primary)' }}
              >
                {t.hero.title.split('\n').map((line, i) => (
                  <span key={i} className="block">
                    {i === 0 ? line : (
                      <>
                        {line}{' '}
                        <span
                          className="relative inline-block italic"
                          style={{ color: 'var(--gold)' }}
                        >
                          {t.hero.highlight}
                          <motion.span
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                            className="absolute -bottom-1 left-0 right-0 h-0.5 origin-left"
                            style={{ backgroundColor: 'var(--gold)', opacity: 0.4 }}
                          />
                        </span>
                      </>
                    )}
                  </span>
                ))}
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                custom={2}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="font-body text-base sm:text-lg leading-relaxed mb-8 max-w-lg"
                style={{ color: 'var(--text-secondary)' }}
              >
                {t.hero.subtitle}
              </motion.p>

              {/* CTAs */}
              <motion.div
                custom={3}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12 w-full max-w-lg"
              >
                <motion.button
                  onClick={() => scrollTo('#contact')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-gold flex items-center justify-center gap-2 px-7 py-4 rounded-2xl text-base font-semibold font-body text-white w-full sm:w-auto min-h-[48px] touch-manipulation"
                >
                  {t.hero.cta_primary}
                  <ArrowRight size={18} />
                </motion.button>
                <motion.button
                  onClick={() => scrollTo('#formations')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center justify-center gap-3 px-7 py-4 rounded-2xl text-base font-semibold font-body transition-all w-full sm:w-auto min-h-[48px] touch-manipulation"
                  style={{
                    color: 'var(--text-primary)',
                    border: '2px solid var(--border)',
                    backgroundColor: 'var(--bg-card)',
                  }}
                >
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(173, 145, 45, 0.1)' }}
                  >
                    <Play size={12} fill="var(--gold)" className="text-gold ml-0.5" />
                  </span>
                  {t.hero.cta_secondary}
                </motion.button>
              </motion.div>

              {/* Stats */}
              <motion.div
                custom={4}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                className="flex flex-wrap gap-5 sm:gap-8"
              >
                {[
                  { value: t.hero.stat1_value, label: t.hero.stat1_label },
                  { value: t.hero.stat2_value, label: t.hero.stat2_label },
                  { value: t.hero.stat3_value, label: t.hero.stat3_label },
                ].map((stat, i) => (
                  <div key={i} className="flex flex-col min-w-0">
                    <span
                      className="font-display text-2xl sm:text-3xl font-bold"
                      style={{ color: 'var(--gold)' }}
                    >
                      {stat.value}
                    </span>
                    <span className="font-body text-xs sm:text-sm max-w-[9rem] sm:max-w-none leading-snug" style={{ color: 'var(--text-muted)' }}>
                      {stat.label}
                    </span>
                  </div>
                ))}
              </motion.div>

              {/* Mobile hero photo */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative lg:hidden mt-10 h-[min(52vw,280px)] rounded-3xl overflow-hidden border shadow-xl"
                style={{ borderColor: 'var(--border)', boxShadow: '0 24px 60px rgba(20, 41, 71, 0.12)' }}
              >
                <Image
                  src={homeMedia.hero.src}
                  alt={locale === 'fr' ? homeMedia.hero.alt.fr : homeMedia.hero.alt.en}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  priority
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none"
                  aria-hidden
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="font-display text-lg font-bold text-white drop-shadow-sm">
                      Providence Academy
                    </p>
                    <p className="font-body text-xs text-white/85">Antananarivo</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="var(--gold)" className="text-gold drop-shadow" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right visual — photo hero desktop */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              className="relative hidden lg:flex items-center justify-center"
            >
              <div
                className="relative w-full max-w-md h-[min(72vh,540px)] rounded-3xl overflow-hidden shadow-2xl border"
                style={{
                  borderColor: 'var(--border)',
                  boxShadow: '0 32px 80px rgba(20, 41, 71, 0.15)',
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-1 z-20 flex rounded-t-3xl overflow-hidden">
                  <div className="flex-1" style={{ backgroundColor: 'var(--gold)' }} />
                  <div className="flex-1" style={{ backgroundColor: 'var(--navy)' }} />
                  <div className="flex-1 bg-white/90" />
                </div>
                <Image
                  src={homeMedia.hero.src}
                  alt={locale === 'fr' ? homeMedia.hero.alt.fr : homeMedia.hero.alt.en}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 0px, 1000px"
                  priority
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent pointer-events-none"
                  aria-hidden
                />

                <motion.div
                  animate={{ y: [-5, 5, -5] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute top-8 right-6 z-10 px-3 py-2 rounded-xl text-sm font-semibold shadow-lg"
                  style={{
                    backgroundColor: 'var(--gold)',
                    color: 'white',
                  }}
                >
                  B2 {locale === 'fr' ? 'Objectif' : 'track'}
                </motion.div>
                <motion.div
                  animate={{ y: [5, -5, 5] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute top-24 left-6 z-10 px-3 py-2 rounded-xl text-sm font-semibold shadow-lg"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                  }}
                >
                  IELTS / TOEFL
                </motion.div>

                <div className="absolute bottom-0 left-0 right-0 z-10 p-8 pt-16">
                  <div
                    className="rounded-2xl p-5 backdrop-blur-md border"
                    style={{
                      backgroundColor: 'rgba(20, 41, 71, 0.55)',
                      borderColor: 'rgba(255,255,255,0.12)',
                    }}
                  >
                    <p className="font-display text-xl font-bold text-white mb-1">Providence Academy</p>
                    <p className="font-body text-sm text-white/85 mb-4">
                      {locale === 'fr' ? 'Cours immersifs & suivi personnalisé' : 'Immersive courses & personal follow-up'}
                    </p>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill="var(--gold)" className="text-gold" />
                      ))}
                      <span className="text-sm font-body ml-2 text-white/90">4.9/5</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path
              d="M0 60L60 51.4C120 43 240 25.7 360 20C480 14.3 600 20.3 720 25.7C840 31 960 34.7 1080 31.4C1200 28 1320 17.3 1380 11.9L1440 6.6V60H0Z"
              fill="var(--bg-secondary)"
              opacity="0.5"
            />
          </svg>
        </div>
      </section>

      {/* ===== SECTION PRÉSENTATION ===== */}

      {/* --- Pourquoi nous choisir --- */}
      <section className="py-16 sm:py-20" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{ backgroundColor: 'rgba(173,145,45,0.1)', border: '1px solid var(--border)' }}>
              <span className="text-xs font-medium font-body uppercase tracking-widest" style={{ color: 'var(--gold)' }}>
                ★ Notre différence
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
              {locale === 'fr' ? 'Pourquoi choisir Providence Academy ?' : 'Why choose Providence Academy?'}
            </h2>
            <p className="font-body text-base sm:text-lg mb-4 max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
              {locale === 'fr'
                ? "Une école conçue pour les Malgaches ambitieux qui veulent maîtriser l'anglais américain."
                : 'A school designed for ambitious Malagasy people who want to master American English.'}
            </p>
            <div className="w-10 h-0.5 mb-10" style={{ backgroundColor: 'var(--gold)' }} />
          </motion.div>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.12 }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
            }}
          >
            {[
              {
                icon: '📚',
                title: locale === 'fr' ? 'Méthode communicative' : 'Communicative method',
                desc: locale === 'fr' ? 'Parler dès le premier cours, en pratiquant — pas en mémorisant.' : 'Speaking from day one, by practising — not memorising.',
              },
              {
                icon: '🕐',
                title: locale === 'fr' ? 'Horaires flexibles' : 'Flexible schedule',
                desc: locale === 'fr' ? 'Cours du matin, du soir et du week-end.' : 'Morning, evening and weekend classes.',
              },
              {
                icon: '🏆',
                title: locale === 'fr' ? 'Certifications reconnues' : 'Recognised certifications',
                desc: locale === 'fr' ? 'Préparation IELTS, TOEFL et TOEIC avec taux de réussite élevé.' : 'IELTS, TOEFL and TOEIC prep with a high pass rate.',
              },
              {
                icon: '👥',
                title: locale === 'fr' ? 'Classes réduites' : 'Small classes',
                desc: locale === 'fr' ? 'Maximum 12 élèves pour un suivi personnalisé.' : 'Maximum 12 students for personalised attention.',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 28 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
                }}
                whileTap={{ scale: 0.99 }}
                className="rounded-2xl p-5 sm:p-6"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
              >
                <div className="text-2xl mb-4">{item.icon}</div>
                <h3 className="font-body font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{item.title}</h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <ImageScrollGallery
        items={homeMedia.gallery}
        locale={locale}
        title={t.home.galleryTitle}
        subtitle={t.home.gallerySubtitle}
        footerNote={t.home.photoNote}
      />

      {/* --- Comment ça marche (Carousel) --- */}
      <section className="py-16 sm:py-20" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{ backgroundColor: 'rgba(173,145,45,0.1)', border: '1px solid var(--border)' }}>
              <span className="text-xs font-medium font-body uppercase tracking-widest" style={{ color: 'var(--gold)' }}>
                ★ {locale === 'fr' ? 'Notre méthode' : 'Our method'}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
              {locale === 'fr' ? 'Comment ça marche ?' : 'How does it work?'}
            </h2>
            <p className="font-body text-base sm:text-lg mb-4" style={{ color: 'var(--text-secondary)' }}>
              {locale === 'fr' ? 'Un parcours structuré en 4 étapes.' : 'A structured 4-step journey.'}
            </p>
            <div className="w-10 h-0.5 mb-8 sm:mb-10" style={{ backgroundColor: 'var(--gold)' }} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.05 }}
          >
            <HowItWorksCarousel locale={locale} />
          </motion.div>
        </div>
      </section>

      {/* --- Stats --- */}
      <section className="py-12 sm:py-16" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="grid grid-cols-3 rounded-2xl overflow-hidden divide-x"
            style={{ border: '1px solid var(--border)' }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.35 }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
            }}
          >
            {[
              { value: '500+', label: locale === 'fr' ? 'Apprenants formés' : 'Students trained' },
              { value: '4.9', label: locale === 'fr' ? 'Note moyenne / 5' : 'Average rating / 5' },
              { value: '92%', label: locale === 'fr' ? 'Taux de réussite' : 'Pass rate' },
            ].map((s, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
                }}
                className="py-6 sm:py-8 text-center px-1 sm:px-2" style={{ backgroundColor: 'var(--bg-card)' }}
              >
                <span className="font-display text-xl sm:text-3xl font-bold block" style={{ color: 'var(--gold)' }}>{s.value}</span>
                <span className="font-body text-[10px] sm:text-xs md:text-sm mt-1 block leading-tight" style={{ color: 'var(--text-muted)' }}>{s.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- Équipe --- */}
      <section className="py-16 sm:py-20" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{ backgroundColor: 'rgba(173,145,45,0.1)', border: '1px solid var(--border)' }}>
              <span className="text-xs font-medium font-body uppercase tracking-widest" style={{ color: 'var(--gold)' }}>
                ★ {locale === 'fr' ? 'Notre équipe' : 'Our team'}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
              {locale === 'fr' ? 'Des formateurs certifiés' : 'Certified trainers'}
            </h2>
            <div className="w-10 h-0.5 mb-8 sm:mb-10" style={{ backgroundColor: 'var(--gold)' }} />
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              { initials: 'JM', name: 'James Mitchell', role: locale === 'fr' ? 'Anglais des affaires' : 'Business English', flag: '🇺🇸', color: 'var(--navy)' },
              { initials: 'SR', name: 'Sarah Reynolds', role: 'IELTS / TOEFL', flag: '🇬🇧', color: 'var(--gold)' },
              { initials: 'AR', name: 'Aina Rakoto', role: locale === 'fr' ? 'Juniors & Débutants' : 'Juniors & Beginners', flag: '🇲🇬', color: '#0F6E56' },
              { initials: 'TC', name: 'Tom Crawford', role: locale === 'fr' ? 'Anglais général' : 'General English', flag: '🇨🇦', color: '#A32D2D' },
            ].map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileTap={{ scale: 0.98 }}
                className="rounded-2xl p-5 sm:p-6 text-center"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)' }}
              >
                <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: m.color }}>
                  {m.initials}
                </div>
                <p className="font-body font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{m.name}</p>
                <p className="font-body text-xs mb-2" style={{ color: 'var(--text-muted)' }}>{m.role}</p>
                <span className="text-lg">{m.flag}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA Final --- */}
      <section className="py-14 sm:py-16 pb-[max(2rem,env(safe-area-inset-bottom))]" style={{ backgroundColor: 'var(--bg-primary)' }}>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
              {locale === 'fr' ? 'Prêt à commencer ?' : 'Ready to start?'}
            </h2>
            <p className="font-body text-base sm:text-lg mb-8" style={{ color: 'var(--text-secondary)' }}>
              {locale === 'fr'
                ? 'Testez votre niveau gratuitement et rejoignez la prochaine session.'
                : 'Test your level for free and join the next session.'}
            </p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('#contact')}
              className="btn-gold w-full sm:w-auto min-h-[48px] px-8 py-4 rounded-2xl text-base font-semibold font-body text-white touch-manipulation"
            >
              {locale === 'fr' ? 'Tester mon niveau gratuitement' : 'Test my level for free'} →
            </motion.button>
          </motion.div>
        </div>
      </section>

    </PageWrapper>
  )
}
