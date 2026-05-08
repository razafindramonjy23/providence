/** Préréglages Framer Motion réutilisables (mobile-friendly, once in view). */

export const viewportSoft = { once: true as const, amount: 0.15 as const, margin: '-0px 0px -8% 0px' as const };

export const viewportTight = { once: true as const, amount: 0.25 as const };

export const easeOut = [0.22, 1, 0.36, 1] as const;

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easeOut },
  },
};

export const stagger = (delay = 0.06) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: delay, delayChildren: 0.05 },
  },
});
