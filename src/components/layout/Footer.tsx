'use client';

import { motion } from 'framer-motion';
import { useLanguage } from '@/lib/language-context';
import { useTranslation } from '@/lib/i18n';

export default function Footer() {
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const year = new Date().getFullYear();

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="relative overflow-hidden"
      style={{ backgroundColor: 'var(--navy)' }}
    >
      {/* Stripe decoration top */}
      <div className="w-full h-1 flex">
        {[...Array(13)].map((_, i) => (
          <div
            key={i}
            className="flex-1"
            style={{ backgroundColor: i % 2 === 0 ? '#B22234' : 'transparent' }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pb-[max(4rem,env(safe-area-inset-bottom))]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
                <span className="font-display font-bold text-xl text-gold">P</span>
              </div>
              <div>
                <span className="font-display font-bold text-xl text-white">
                  Providence <span className="text-gold">Academy</span>
                </span>
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/40">English School</p>
              </div>
            </div>
            <p className="font-body text-sm leading-relaxed text-white/60 max-w-xs mb-6">
              {t.footer.tagline}
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {['facebook', 'instagram', 'linkedin', 'whatsapp'].map((s) => (
                <motion.a
                  key={s}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-sm transition-colors"
                  style={{ backgroundColor: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)' }}
                >
                  {s === 'facebook' ? 'f' : s === 'instagram' ? '📸'[0] : s === 'linkedin' ? 'in' : '📱'[0]}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-body text-xs font-semibold uppercase tracking-widest text-gold mb-5">
              {t.footer.links}
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { href: '#accueil', label: t.nav.home },
                { href: '#formations', label: t.nav.courses },
                { href: '#apropos', label: t.nav.about },
                { href: '#temoignages', label: t.nav.testimonials },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="font-body text-sm text-white/60 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body text-xs font-semibold uppercase tracking-widest text-gold mb-5">
              {t.footer.contact}
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                '📍 Antananarivo, Madagascar',
                '📞 +261 34 00 000 00',
                '✉️ contact@providenceacademy.mg',
                '🕐 Lun–Sam 8h–18h',
              ].map((item, i) => (
                <li key={i} className="font-body text-sm text-white/60">{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          <p className="font-body text-xs text-white/40">
            © {year} Providence Academy. {t.footer.rights}
          </p>
          <p className="font-body text-xs text-white/30">
            🇲🇬 Made in Madagascar · Powered by Zaika
          </p>
        </div>
      </div>
    </footer>
  );
}
