import type { GalleryItem } from '@/config/early-years-media';

function u(path: string, w = 1400) {
  return `https://images.unsplash.com/${path}?auto=format&fit=crop&w=${w}&q=82`;
}

/** Accueil : hero + galerie vie de l’école */
export const homeMedia = {
  hero: {
    src: u('photo-1523240795612-9a054b0db644', 1600),
    alt: {
      fr: 'Étudiants et ambiance conviviale sur le campus ; équivalent pour nos locaux d’Antananarivo.',
      en: 'Students in a welcoming campus setting — evocative of our Antananarivo learning environment.',
    },
  },
  gallery: [
    {
      src: u('photo-1524178232363-62107b20d9df', 1000),
      alt: {
        fr: 'Salle de cours avec élèves attentifs et tableau.',
        en: 'Classroom with engaged students.',
      },
    },
    {
      src: u('photo-1434030216411-0b793f4b4173', 1000),
      alt: {
        fr: 'Prise de notes et collaboration pendant un cours d’anglais.',
        en: 'Note-taking and collaboration during an English lesson.',
      },
    },
    {
      src: u('photo-1503676260728-1c00da094a0b', 1000),
      alt: {
        fr: 'Apprentissage et concentration en groupe restreint.',
        en: 'Focused learning in a small group.',
      },
    },
    {
      src: u('photo-1587654780291-39c9404d746b', 1000),
      alt: {
        fr: 'Jeunes enfants en activité pédagogique.',
        en: 'Young children in a learning activity.',
      },
    },
    {
      src: u('photo-1529390079861-591de354faf5', 1000),
      alt: {
        fr: 'Interaction orale et écoute active en cours.',
        en: 'Speaking practice and active listening.',
      },
    },
  ] satisfies GalleryItem[],
};

/** À propos : visuel principale */
export const aboutMedia = {
  story: {
    src: u('photo-1546410530-b0d678f48678', 1200),
    alt: {
      fr: 'Équipe pédagogique et collaboration autour de l’apprentissage.',
      en: 'Teaching team collaborating around learning goals.',
    },
  },
};

/** Contact : bandeau chaleureux */
export const contactMedia = {
  banner: {
    src: u('photo-1427504494785-3a9ca7044f45', 1200),
    alt: {
      fr: 'Accueil chaleureux — nous sommes à votre écoute.',
      en: 'A warm welcome — we are here to help.',
    },
  },
};

/** Témoignages : entête visuelle */
export const testimonialsMedia = {
  header: {
    src: u('photo-1517486808906-6ca8b3f04846', 1400),
    alt: {
      fr: 'Communauté d’apprenants et de formateurs.',
      en: 'Community of learners and trainers.',
    },
  },
};

/** Page formations / catalogue : hero + galerie */
export const coursesMedia = {
  hero: {
    src: u('photo-1524178232363-62107b20d9df', 1600),
    alt: {
      fr: 'Salle de cours active — ambiance Providence Academy.',
      en: 'Engaged classroom — Providence Academy feel.',
    },
  },
  gallery: [
    {
      src: u('photo-1523240795612-9a054b0db644', 1000),
      alt: {
        fr: 'Travail en équipe et écoute pendant un atelier d’anglais.',
        en: 'Teamwork and listening during an English workshop.',
      },
    },
    {
      src: u('photo-1546410530-b0d678f48678', 1000),
      alt: {
        fr: 'Accompagnement pédagogique et cercle de parole.',
        en: 'Teaching support and speaking circle.',
      },
    },
    {
      src: u('photo-1503676260728-1c00da094a0b', 1000),
      alt: {
        fr: 'Apprenants concentrés sur un exercice commun.',
        en: 'Learners focused on a shared task.',
      },
    },
    {
      src: u('photo-1552664730-d307ca884978', 1000),
      alt: {
        fr: 'Conseil et orientation vers le bon niveau.',
        en: 'Guidance toward the right level.',
      },
    },
    {
      src: u('photo-1573496359142-b8d87734a5a2', 1000),
      alt: {
        fr: 'Formateur et stagiaires en présentiel.',
        en: 'Trainer and trainees in the classroom.',
      },
    },
  ] satisfies GalleryItem[],
};
