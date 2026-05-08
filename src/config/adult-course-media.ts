import type { translations } from '@/lib/i18n';

function unsplashPhoto(path: string, w = 800) {
  return `https://images.unsplash.com/${path}?auto=format&fit=crop&w=${w}&q=80`;
}

export type AdultTitleKey =
  | 'beginner_title'
  | 'intermediate_title'
  | 'advanced_title'
  | 'business_title'
  | 'ielts_title';

export const adultCourseCover: Record<
  AdultTitleKey,
  { src: string; altFr: string; altEn: string }
> = {
  beginner_title: {
    src: unsplashPhoto('photo-1434030216411-0b793f4b4173'),
    altFr: 'Débutants : cours d’anglais collectif et participation active.',
    altEn: 'Beginners: group English class with active participation.',
  },
  intermediate_title: {
    src: unsplashPhoto('photo-1523240795612-9a054b0db644'),
    altFr: 'Échange et travail en petit groupe pour gagner en aisance.',
    altEn: 'Discussion and small-group work to build fluency.',
  },
  advanced_title: {
    src: unsplashPhoto('photo-1529390079861-591de354faf5'),
    altFr: 'Niveau avancé : expression orale et nuance de la langue.',
    altEn: 'Advanced level: speaking polish and language nuance.',
  },
  business_title: {
    src: unsplashPhoto('photo-1553877522-43269d4ea984'),
    altFr: 'Anglais professionnel : réunion et collaboration.',
    altEn: 'Business English: meetings and collaboration.',
  },
  ielts_title: {
    src: unsplashPhoto('photo-1456513080510-7bf3a84b82f8'),
    altFr: 'Préparation examen : concentration et méthode.',
    altEn: 'Exam preparation: focus and method.',
  },
};

export function isAdultTitleKey(k: keyof typeof translations.fr.courses): k is AdultTitleKey {
  return k in adultCourseCover;
}
