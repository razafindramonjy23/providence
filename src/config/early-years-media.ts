import type { EarlyYearsProgramId } from '@/lib/i18n';

/** Paramètres Unsplash : remplacez par vos fichiers dans /public/images/programmes/ quand vous les avez. */
function unsplashPhoto(path: string, w = 1400) {
  return `https://images.unsplash.com/${path}?auto=format&fit=crop&w=${w}&q=82`;
}

export type LocalizedAlt = { fr: string; en: string };

export type GalleryItem = { src: string; alt: LocalizedAlt };

export const earlyYearsMedia: Record<
  EarlyYearsProgramId,
  {
    hero: GalleryItem;
    gallery: GalleryItem[];
  }
> = {
  nursery: {
    hero: {
      src: unsplashPhoto('photo-1516627145497-ae6968895b74', 1400),
      alt: {
        fr: 'Très jeune enfant et adulte dans un moment de jeu bienveillant en crèche.',
        en: 'Toddler and caregiver sharing a gentle moment during nursery play.',
      },
    },
    gallery: [
      {
        src: unsplashPhoto('photo-1587654780291-39c9404d746b', 900),
        alt: {
          fr: 'Enfants en petite enfance participant à une activité de groupe calme.',
          en: 'Young children joined in a calm group activity.',
        },
      },
      {
        src: unsplashPhoto('photo-1503454537195-1dcabb73ffb9', 900),
        alt: {
          fr: 'Enfant souriant lors d\'un atelier ludique.',
          en: 'Smiling child during a playful learning activity.',
        },
      },
      {
        src: unsplashPhoto('photo-1544776193-352d25ca82cd', 900),
        alt: {
          fr: 'Matériel d\'éveil et couleurs douces pour les tout-petits.',
          en: 'Soft colours and sensory materials for little ones.',
        },
      },
      {
        src: unsplashPhoto('photo-1472162072942-cd5147eb3902', 900),
        alt: {
          fr: 'Moment de jeu libre en intérieur sécurisé.',
          en: 'Free play in a safe indoor space.',
        },
      },
    ],
  },
  daycare: {
      hero: {
        src: unsplashPhoto('photo-1503454537195-1dcabb73ffb9', 1400),
        alt: {
          fr: 'Jeune enfant heureux lors d\'activités à la garderie.',
          en: 'Happy toddler enjoying daycare activities.',
        },
      },
      gallery: [
        {
          src: unsplashPhoto('photo-1587654780291-39c9404d746b', 900),
          alt: {
            fr: 'Groupe d\'enfants autour d\'une table d\'activités.',
            en: 'Children gathered for a table activity.',
          },
        },
        {
          src: unsplashPhoto('photo-1516627145497-ae6968895b74', 900),
          alt: {
            fr: 'Accompagnement attentif par un professionnel de la petite enfance.',
            en: 'Attentive early years professional with a child.',
          },
        },
        {
          src: unsplashPhoto('photo-1491013516836-7db643ee13a6', 900),
          alt: {
            fr: 'Lecture d\'album partagée entre enfants.',
            en: 'Shared picture book time.',
          },
        },
        {
          src: unsplashPhoto('photo-1544776193-352d25ca82cd', 900),
          alt: {
            fr: 'Créativité et manipulation pour les 2–3 ans.',
            en: 'Creative hands-on play for ages 2–3.',
          },
        },
      ],
  },
  preschool: {
      hero: {
        src: unsplashPhoto('photo-1491013516836-7db643ee13a6', 1400),
        alt: {
          fr: 'Enfants en âge préscolaire découvrant des livres illustrés.',
          en: 'Preschoolers exploring illustrated books together.',
        },
      },
      gallery: [
        {
          src: unsplashPhoto('photo-1472162072942-cd5147eb3902', 900),
          alt: {
            fr: 'Collaboration et jeu structuré en petite groupe.',
            en: 'Small-group structured play and teamwork.',
          },
        },
        {
          src: unsplashPhoto('photo-1587654780291-39c9404d746b', 900),
          alt: {
            fr: 'Salle d\'activités lumineuse pour le préscolaire.',
            en: 'Bright activity space for preschool learners.',
          },
        },
        {
          src: unsplashPhoto('photo-1503454537195-1dcabb73ffb9', 900),
          alt: {
            fr: 'Enfant concentré sur un projet créatif.',
            en: 'Child focused on a creative project.',
          },
        },
        {
          src: unsplashPhoto('photo-1544776193-352d25ca82cd', 900),
          alt: {
            fr: 'Atelier artistique et motricité fine.',
            en: 'Art corner and fine motor skills practice.',
          },
        },
      ],
  },
};
