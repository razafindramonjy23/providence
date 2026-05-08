'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { useTranslation } from '@/lib/i18n';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { locale, setLocale } = useLanguage();
  const t = useTranslation(locale);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [mobileOpen]);

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/courses', label: t.nav.courses },
    { href: '/about', label: t.nav.about },
    { href: '/testimonials', label: t.nav.testimonials },
    { href: '/contact', label: t.nav.contact },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          backgroundColor: scrolled
            ? 'color-mix(in srgb, var(--bg-primary) 92%, transparent)'
            : 'transparent',
          borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
          boxShadow: scrolled ? 'var(--shadow)' : 'none',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
        }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 pt-[env(safe-area-inset-top,0px)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-3 group"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative w-12 h-12"
              >
                <Image
                  src="/images/logo.png"
                  alt="Providence Academy Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </motion.div>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-sm font-body font-medium group transition-colors"
                  style={{ color: isActive(link.href) ? 'var(--gold)' : 'var(--text-secondary)' }}
                >
                  <span className="relative z-10 group-hover:text-gold transition-colors duration-200">
                    {link.label}
                  </span>
                  <span 
                    className="absolute bottom-1 left-4 right-4 h-px bg-gold transition-transform duration-300 origin-left"
                    style={{
                      transform: isActive(link.href) ? 'scaleX(1)' : 'scaleX(0)',
                    }}
                  />
                </Link>
              ))}
            </nav>

            {/* Right controls */}
            <div className="flex items-center gap-2">
              {/* Language switcher */}
              <div className="relative">
                <motion.button
                  onClick={() => setLangOpen(!langOpen)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
                  style={{
                    color: 'var(--text-secondary)',
                    border: '1px solid var(--border)',
                    backgroundColor: 'var(--bg-card)',
                  }}
                >
                  <Globe size={14} />
                  <span className="uppercase font-mono text-xs">{locale}</span>
                </motion.button>

                <AnimatePresence>
                  {langOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-12 z-50 rounded-xl overflow-hidden shadow-lg"
                        style={{
                          backgroundColor: 'var(--bg-card)',
                          border: '1px solid var(--border)',
                          minWidth: '120px',
                        }}
                      >
                        {(['fr', 'en'] as const).map((lang) => (
                          <button
                            key={lang}
                            onClick={() => { setLocale(lang); setLangOpen(false); }}
                            className="flex items-center gap-2 w-full px-4 py-2.5 text-sm font-medium transition-colors hover:bg-gold/10 text-left"
                            style={{
                              color: locale === lang ? 'var(--gold)' : 'var(--text-secondary)',
                              fontWeight: locale === lang ? '600' : '400',
                            }}
                          >
                            <span className="text-base">{lang === 'fr' ? '🇫🇷' : '🇺🇸'}</span>
                            {lang === 'fr' ? 'Français' : 'English'}
                          </button>
                        ))}
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              {/* Theme toggle */}
              {mounted && (
                <motion.button
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-secondary)',
                  }}
                  aria-label="Toggle theme"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={theme}
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {theme === 'dark' ? <Sun size={16} className="text-gold" /> : <Moon size={16} />}
                    </motion.div>
                  </AnimatePresence>
                </motion.button>
              )}

              {/* CTA desktop */}
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="hidden sm:flex btn-gold items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold font-body text-white"
                >
                  {t.nav.cta}
                </motion.button>
              </Link>

              {/* Mobile hamburger */}
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                className="lg:hidden w-11 h-11 min-w-[44px] min-h-[44px] rounded-lg flex items-center justify-center transition-colors touch-manipulation"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-primary)',
                }}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[60] lg:hidden bg-black/30 backdrop-blur-[2px]"
              aria-label="Fermer le menu"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed inset-0 z-[61] lg:hidden flex flex-col shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-primary)',
              paddingBottom: 'env(safe-area-inset-bottom, 0px)',
            }}
          >
            {/* Mobile header */}
            <div
              className="flex items-center justify-between px-6 h-16 border-b"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="flex items-center gap-3">
                <div className="relative w-8 h-8">
                  <Image
                    src="/images/logo.png"
                    alt="Providence Academy Logo"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-primary)' }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Mobile links */}
            <nav className="flex-1 px-6 py-8 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                >
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, x: 28 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, type: 'spring', stiffness: 380, damping: 28 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full text-left px-5 py-4 rounded-xl text-base font-medium font-body transition-all min-h-[52px] touch-manipulation"
                    style={{
                      color: isActive(link.href) ? 'var(--gold)' : 'var(--text-primary)',
                      backgroundColor: isActive(link.href) ? 'var(--bg-card)' : 'transparent',
                      border: isActive(link.href) ? '1px solid var(--border)' : '1px solid transparent',
                    }}
                  >
                    {link.label}
                  </motion.button>
                </Link>
              ))}

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.08 }}
                className="mt-4 flex flex-col gap-3"
              >
                <Link href="/contact" onClick={() => setMobileOpen(false)}>
                  <button
                    type="button"
                    className="btn-gold w-full py-4 min-h-[52px] rounded-xl text-base font-semibold font-body text-white touch-manipulation"
                  >
                    {t.nav.cta}
                  </button>
                </Link>

                <div className="flex gap-3">
                  {(['fr', 'en'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => { setLocale(lang); }}
                      className="flex-1 py-3 rounded-xl text-sm font-medium transition-all"
                      style={{
                        backgroundColor: locale === lang ? 'rgba(173, 145, 45, 0.15)' : 'var(--bg-card)',
                        border: `1px solid ${locale === lang ? 'var(--gold)' : 'var(--border)'}`,
                        color: locale === lang ? 'var(--gold)' : 'var(--text-secondary)',
                      }}
                    >
                      {lang === 'fr' ? '🇫🇷 Français' : '🇺🇸 English'}
                    </button>
                  ))}
                </div>
              </motion.div>
            </nav>

            {/* Mobile footer info */}
            <div
              className="px-6 py-6 border-t"
              style={{ borderColor: 'var(--border)' }}
            >
              <p className="text-xs font-body" style={{ color: 'var(--text-muted)' }}>
                📍 Antananarivo, Madagascar
              </p>
            </div>
          </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
