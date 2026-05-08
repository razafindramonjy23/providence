'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import type { GalleryItem } from '@/config/early-years-media';
import type { Locale } from '@/lib/i18n';

type ImageScrollGalleryProps = {
  items: GalleryItem[];
  locale: Locale;
  title: string;
  subtitle: string;
  footerNote?: string;
};

export default function ImageScrollGallery({ items, locale, title, subtitle, footerNote }: ImageScrollGalleryProps) {
  const alt = (item: GalleryItem) => (locale === 'fr' ? item.alt.fr : item.alt.en);

  return (
    <section className="py-14 lg:py-18" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          className="mb-8"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            {title}
          </h2>
          <p className="font-body text-base max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            {subtitle}
          </p>
          <div className="w-16 h-0.5 mt-4" style={{ backgroundColor: 'var(--gold)' }} />
        </motion.div>

        {footerNote && (
          <p className="font-body text-xs mb-6 max-w-2xl opacity-75" style={{ color: 'var(--text-muted)' }}>
            {footerNote}
          </p>
        )}
        <div className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scrollbar-thin -mx-1 px-1 scroll-touch-x">
          {items.map((item, i) => (
            <motion.figure
              key={item.src + i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-24px' }}
              transition={{ delay: i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              whileTap={{ scale: 0.99 }}
              className="relative shrink-0 w-[min(100vw-2.5rem,320px)] sm:w-[360px] snap-center"
            >
              <div
                className="relative h-[220px] sm:h-[260px] rounded-2xl overflow-hidden border"
                style={{ borderColor: 'var(--border)', boxShadow: 'var(--shadow)' }}
              >
                <Image
                  src={item.src}
                  alt={alt(item)}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 640px) 90vw, 360px"
                />
                <div
                  className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/35 via-transparent to-transparent"
                  aria-hidden
                />
              </div>
              <figcaption className="mt-2 font-body text-xs sm:text-sm px-1" style={{ color: 'var(--text-muted)' }}>
                {alt(item)}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
