'use client';

import PageWrapper from '@/components/layout/PageWrapper'
import { testimonialsMedia } from '@/config/site-media';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { useTranslation } from '@/lib/i18n';
import Image from 'next/image';

const testimonialsFr = [
  {
    name: 'Ravo Andriantsoa',
    role: 'Directeur Commercial, BNI Madagascar',
    avatar: 'RA',
    rating: 5,
    text: 'Grâce à Providence Academy Madagascar, j\'ai pu décrocher un poste international. La méthode communicative m\'a donné une vraie confiance en moi lors des négociations en anglais.',
  },
  {
    name: 'Mialy Rakotondrabe',
    role: 'Étudiante, Université d\'Antananarivo',
    avatar: 'MR',
    rating: 5,
    text: 'J\'ai obtenu un IELTS 7.5 après seulement 3 mois de préparation avec Providence Academy. Les professeurs sont extraordinaires et très disponibles.',
  },
  {
    name: 'Jean-Pierre Razafy',
    role: 'Ingénieur, Telma',
    avatar: 'JP',
    rating: 5,
    text: 'Les cours du soir s\'adaptent parfaitement à mon agenda professionnel chargé. La progression est rapide et mesurable. Je recommande vivement !',
  },
  {
    name: 'Fanja Randriamiarisoa',
    role: 'Enseignante',
    avatar: 'FR',
    rating: 5,
    text: 'Mon fils de 10 ans adore les cours Juniors. Il parle déjà de petites phrases en anglais à la maison. L\'équipe pédagogique est formidable.',
  },
];

const testimonialsEn = [
  {
    name: 'Ravo Andriantsoa',
    role: 'Sales Director, BNI Madagascar',
    avatar: 'RA',
    rating: 5,
    text: 'Thanks to Providence Academy, I landed an international position. The communicative method gave me real confidence during English negotiations.',
  },
  {
    name: 'Mialy Rakotondrabe',
    role: 'Student, University of Antananarivo',
    avatar: 'MR',
    rating: 5,
    text: 'I achieved an IELTS 7.5 after just 3 months of preparation with Providence Academy. The teachers are extraordinary and very available.',
  },
  {
    name: 'Jean-Pierre Razafy',
    role: 'Engineer, Telma',
    avatar: 'JP',
    rating: 5,
    text: 'Evening classes fit perfectly with my busy professional schedule. Progress is fast and measurable. Highly recommend!',
  },
  {
    name: 'Fanja Randriamiarisoa',
    role: 'Teacher',
    avatar: 'FR',
    rating: 5,
    text: 'My 10-year-old son loves the Junior classes. He already speaks small English phrases at home. The teaching team is wonderful.',
  },
];

export default function Testimonials() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);

  const testimonials = locale === 'fr' ? testimonialsFr : testimonialsEn;

  const paginate = (dir: number) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
  };

  return (
    <PageWrapper>
      <section
        id="temoignages"
        className="py-24 lg:py-32"
        style={{ backgroundColor: 'var(--bg-secondary)' }}
        ref={ref}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65 }}
            className="relative mb-12 h-44 sm:h-52 lg:h-60 rounded-3xl overflow-hidden border"
            style={{ borderColor: 'var(--border)', boxShadow: 'var(--shadow)' }}
          >
            <Image
              src={testimonialsMedia.header.src}
              alt={locale === 'fr' ? testimonialsMedia.header.alt.fr : testimonialsMedia.header.alt.en}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1152px"
              priority
            />
            <div
              className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/55 via-black/20 to-transparent"
              aria-hidden
            />
          </motion.div>

          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{
                backgroundColor: 'rgba(173, 145, 45, 0.1)',
                border: '1px solid var(--border)',
              }}
            >
              <span className="text-xs font-medium font-body uppercase tracking-widest" style={{ color: 'var(--gold)' }}>
                {t.testimonials.title}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.testimonials.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="font-body text-lg"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t.testimonials.subtitle}
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-16 h-0.5 mx-auto mt-6 origin-center"
              style={{ backgroundColor: 'var(--gold)' }}
            />
          </div>

          {/* Carousel + side cards layout */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Side cards - desktop only */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="hidden lg:flex flex-col gap-4"
            >
              {testimonials.slice(0, 2).map((t, i) => (
                <div
                  key={i}
                  onClick={() => { setDirection(i === 0 ? -1 : 1); setCurrent(i); }}
                  className={`rounded-2xl p-5 cursor-pointer transition-all duration-300 ${current === i ? 'ring-1' : 'opacity-60 hover:opacity-80'}`}
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white"
                      style={{ backgroundColor: 'var(--navy)' }}
                    >
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-body text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {t.name}
                      </p>
                      <p className="font-body text-xs" style={{ color: 'var(--text-muted)' }}>
                        {t.role}
                      </p>
                    </div>
                  </div>
                  <p className="font-body text-xs leading-relaxed line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
                    {t.text}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Main carousel card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="lg:col-span-1 relative"
            >
              <div
                className="relative rounded-3xl p-8 overflow-hidden"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  minHeight: '320px',
                }}
              >
                {/* Quote icon */}
                <Quote
                  size={40}
                  className="absolute top-6 right-6 opacity-10"
                  style={{ color: 'var(--gold)' }}
                />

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
                    {/* Stars */}
                    <div className="flex gap-1 mb-5">
                      {[...Array(testimonials[current].rating)].map((_, i) => (
                        <Star key={i} size={16} fill="var(--gold)" className="text-gold" />
                      ))}
                    </div>

                    <p
                      className="font-body text-base leading-relaxed mb-8 italic"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      "{testimonials[current].text}"
                    </p>

                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-sm"
                        style={{ backgroundColor: 'var(--navy)' }}
                      >
                        {testimonials[current].avatar}
                      </div>
                      <div>
                        <p className="font-body font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {testimonials[current].name}
                        </p>
                        <p className="font-body text-sm" style={{ color: 'var(--text-muted)' }}>
                          {testimonials[current].role}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation */}
                <div className="absolute bottom-6 right-6 flex gap-2">
                  <motion.button
                    onClick={() => paginate(-1)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      border: '1px solid var(--border)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <ChevronLeft size={14} />
                  </motion.button>
                  <motion.button
                    onClick={() => paginate(1)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--gold)', color: 'white' }}
                  >
                    <ChevronRight size={14} />
                  </motion.button>
                </div>

                {/* Dots */}
                <div className="absolute bottom-7 left-8 flex gap-1.5">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                      className="rounded-full transition-all duration-300"
                      style={{
                        width: i === current ? '20px' : '6px',
                        height: '6px',
                        backgroundColor: i === current ? 'var(--gold)' : 'var(--border)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right side cards - desktop */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="hidden lg:flex flex-col gap-4"
            >
              {testimonials.slice(2, 4).map((t, i) => (
                <div
                  key={i}
                  onClick={() => { setDirection(1); setCurrent(i + 2); }}
                  className={`rounded-2xl p-5 cursor-pointer transition-all duration-300 ${current === i + 2 ? 'ring-1' : 'opacity-60 hover:opacity-80'}`}
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white"
                      style={{ backgroundColor: 'var(--navy)' }}
                    >
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-body text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {t.name}
                      </p>
                      <p className="font-body text-xs" style={{ color: 'var(--text-muted)' }}>
                        {t.role}
                      </p>
                    </div>
                  </div>
                  <p className="font-body text-xs leading-relaxed line-clamp-3" style={{ color: 'var(--text-secondary)' }}>
                    {t.text}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
