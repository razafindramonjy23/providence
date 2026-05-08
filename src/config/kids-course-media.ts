import type { translations } from '@/lib/i18n';

/** Images pour les cartes « programmes enfants » (formations). */

function unsplashPhoto(path: string, w = 800) {
  return `https://images.unsplash.com/${path}?auto=format&fit=crop&w=${w}&q=80`;
}

export type KidsTitleKey = 'nursery_title' | 'daycare_title' | 'preschool_title' | 'kids_title';

export const kidsCourseCover: Record<
  KidsTitleKey,
  { src: string; altFr: string; altEn: string }
> = {
  nursery_title: {
    src: unsplashPhoto('photo-1516627145497-ae6968895b74'),
    altFr: 'Bébé et éveil en crèche bilingue.',
    altEn: 'Baby and play in bilingual nursery.',
  },
  daycare_title: {
    src: unsplashPhoto('photo-1503454537195-1dcabb73ffb9'),
    altFr: 'Enfant en garderie anglophone souriant.',
    altEn: 'Smiling child in English daycare.',
  },
  preschool_title: {
    src: unsplashPhoto('photo-1491013516836-7db643ee13a6'),
    altFr: 'Enfants en préscolaire avec des livres.',
    altEn: 'Preschool children with books.',
  },
  kids_title: {
    src: unsplashPhoto('photo-1587654780291-39c9404d746b'),
    altFr: 'Groupe d\'enfants en cours d\'anglais primaire.',
    altEn: 'Children in primary English class.',
  },
};

export function isKidsTitleKey(k: keyof typeof translations.fr.courses): k is KidsTitleKey {
  return k in kidsCourseCover;
}
