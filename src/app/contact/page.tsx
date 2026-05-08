'use client';

import PageWrapper from '@/components/layout/PageWrapper'
import { contactMedia } from '@/config/site-media';
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { MapPin, Clock, Phone, Mail, Send, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { useTranslation } from '@/lib/i18n';
import Image from 'next/image';

export default function Contact() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', level: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    backgroundColor: 'var(--bg-primary)',
    border: '1px solid var(--border)',
    color: 'var(--text-primary)',
    borderRadius: '12px',
    padding: '14px 16px',
    minHeight: '48px',
    width: '100%',
    fontSize: '16px',
    fontFamily: 'DM Sans, sans-serif',
    outline: 'none',
    transition: 'border-color 0.2s',
  } as const;

  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2', locale === 'fr' ? 'Je ne sais pas' : "I don't know"];

  return (
    <PageWrapper>
      <section
        id="contact"
        className="py-20 sm:py-24 lg:py-32 pb-[max(4rem,env(safe-area-inset-bottom))] relative overflow-hidden"
        style={{ backgroundColor: 'var(--bg-primary)' }}
        ref={ref}
      >
        {/* BG decoration */}
        <div
          className="absolute inset-0 stars-pattern opacity-30 pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                {t.contact.title}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
              style={{ color: 'var(--text-primary)' }}
            >
              {t.contact.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="font-body text-lg max-w-2xl mx-auto"
              style={{ color: 'var(--text-secondary)' }}
            >
              {t.contact.subtitle}
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="w-16 h-0.5 mx-auto mt-6 origin-center"
              style={{ backgroundColor: 'var(--gold)' }}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="relative mb-10 h-44 sm:h-52 rounded-3xl overflow-hidden border"
            style={{ borderColor: 'var(--border)', boxShadow: 'var(--shadow)' }}
          >
            <Image
              src={contactMedia.banner.src}
              alt={locale === 'fr' ? contactMedia.banner.alt.fr : contactMedia.banner.alt.en}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1152px"
            />
            <div
              className="absolute inset-0 pointer-events-none bg-gradient-to-r from-black/50 via-black/20 to-transparent"
              aria-hidden
            />
            <div className="absolute bottom-4 left-6 right-6 z-10">
              <p className="font-display text-lg sm:text-xl font-bold text-white drop-shadow-sm">
                {locale === 'fr' ? 'Parlons de votre projet' : "Let's discuss your goals"}
              </p>
              <p className="font-body text-sm text-white/90 mt-1 max-w-xl">
                {locale === 'fr'
                  ? 'Une question sur les formations ou la petite enfance ? Nous répondons rapidement.'
                  : 'Questions about adult courses or early years? We reply promptly.'}
              </p>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-10">
            {/* Left info */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="lg:col-span-2 flex flex-col gap-6"
            >
              {/* Info card */}
              <div
                className="rounded-3xl p-8 relative overflow-hidden"
                style={{
                  backgroundColor: 'var(--navy)',
                  minHeight: '240px',
                }}
              >
                {/* Stripe decoration */}
                <div className="absolute top-0 right-0 w-2 h-full flex flex-col">
                  {[...Array(7)].map((_, i) => (
                    <div
                      key={i}
                      className="flex-1"
                      style={{ backgroundColor: i % 2 === 0 ? '#B22234' : 'transparent' }}
                    />
                  ))}
                </div>

                <h3 className="font-display text-2xl font-bold text-white mb-6">
                  {locale === 'fr' ? 'Nous trouver' : 'Find Us'}
                </h3>

                {[
                  { icon: MapPin, text: t.contact.address },
                  { icon: Clock, text: t.contact.hours },
                  { icon: Phone, text: '+261 34 00 000 00' },
                  { icon: Mail, text: 'contact@providenceacademy.mg' },
                ].map(({ icon: Icon, text }, i) => (
                  <div key={i} className="flex items-center gap-3 mb-4 last:mb-0">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: 'rgba(173, 145, 45, 0.2)' }}
                    >
                      <Icon size={14} style={{ color: 'var(--gold)' }} />
                    </div>
                    <span className="font-body text-sm text-white/80">{text}</span>
                  </div>
                ))}
              </div>

              {/* Level test promo */}
              <div
                className="rounded-2xl p-6"
                style={{
                  backgroundColor: 'rgba(173, 145, 45, 0.08)',
                  border: '1px solid var(--border)',
                }}
              >
                <div className="text-3xl mb-3">🎯</div>
                <h4 className="font-display text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                  {locale === 'fr' ? 'Test de niveau gratuit' : 'Free Level Test'}
                </h4>
                <p className="font-body text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {locale === 'fr'
                    ? 'Passez notre test de niveau en ligne et obtenez des résultats instantanés avec nos recommandations personnalisées.'
                    : 'Take our online level test and get instant results with personalized recommendations.'}
                </p>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="lg:col-span-3"
            >
              <div
                className="rounded-3xl p-8"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  boxShadow: 'var(--shadow)',
                }}
              >
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <CheckCircle size={56} style={{ color: 'var(--gold)' }} className="mb-4" />
                    <h3 className="font-display text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                      {locale === 'fr' ? 'Message envoyé !' : 'Message sent!'}
                    </h3>
                    <p className="font-body" style={{ color: 'var(--text-secondary)' }}>
                      {locale === 'fr' ? 'Nous vous répondrons dans les 24h.' : 'We will reply within 24 hours.'}
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          className="block font-body text-xs font-semibold uppercase tracking-wider mb-2"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {t.contact.name}
                        </label>
                        <input
                          required
                          type="text"
                          style={inputStyle}
                          placeholder={locale === 'fr' ? 'Votre nom' : 'Your name'}
                          value={form.name}
                          onChange={e => setForm({ ...form, name: e.target.value })}
                          onFocus={e => (e.target.style.borderColor = 'var(--gold)')}
                          onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                        />
                      </div>
                      <div>
                        <label
                          className="block font-body text-xs font-semibold uppercase tracking-wider mb-2"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {t.contact.email}
                        </label>
                        <input
                          required
                          type="email"
                          style={inputStyle}
                          placeholder="email@exemple.mg"
                          value={form.email}
                          onChange={e => setForm({ ...form, email: e.target.value })}
                          onFocus={e => (e.target.style.borderColor = 'var(--gold)')}
                          onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          className="block font-body text-xs font-semibold uppercase tracking-wider mb-2"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {t.contact.phone}
                        </label>
                        <input
                          type="tel"
                          style={inputStyle}
                          placeholder="+261 34..."
                          value={form.phone}
                          onChange={e => setForm({ ...form, phone: e.target.value })}
                          onFocus={e => (e.target.style.borderColor = 'var(--gold)')}
                          onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                        />
                      </div>
                      <div>
                        <label
                          className="block font-body text-xs font-semibold uppercase tracking-wider mb-2"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {t.contact.level}
                        </label>
                        <select
                          style={{ ...inputStyle, cursor: 'pointer' }}
                          value={form.level}
                          onChange={e => setForm({ ...form, level: e.target.value })}
                          onFocus={e => (e.target.style.borderColor = 'var(--gold)')}
                          onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                        >
                          <option value="">—</option>
                          {levels.map(l => <option key={l} value={l}>{l}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        className="block font-body text-xs font-semibold uppercase tracking-wider mb-2"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {t.contact.message}
                      </label>
                      <textarea
                        style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' }}
                        placeholder={locale === 'fr' ? 'Décrivez votre objectif...' : 'Describe your goal...'}
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        onFocus={e => (e.target.style.borderColor = 'var(--gold)')}
                        onBlur={e => (e.target.style.borderColor = 'var(--border)')}
                      />
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-gold flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold font-body text-white text-base"
                    >
                      {t.contact.send}
                      <Send size={16} />
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
