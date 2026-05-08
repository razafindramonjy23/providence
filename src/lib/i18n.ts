export type Locale = 'fr' | 'en';

export type EarlyYearsProgramId = 'nursery' | 'daycare' | 'preschool';

/** Rich copy for crèche / garderie / préscolaire (structure identique FR/EN). */
export type EarlyYearsProgramCopy = {
  metaTitle: string;
  metaDescription: string;
  navShort: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  agePill: string;
  intro: string;
  highlights: { title: string; text: string }[];
  pedagogyTitle: string;
  pedagogyLead: string;
  pedagogyPoints: { title: string; text: string }[];
  inSettingTitle: string;
  inSettingText: string;
  routineTitle: string;
  routineText: string;
  settlingTitle: string;
  settlingText: string;
  inclusionTitle: string;
  inclusionText: string;
  partnershipTitle: string;
  partnershipText: string;
  nextStepTitle: string;
  nextStepText: string;
  heroStats: { value: string; label: string }[];
  /** Carte visuelle à droite du hero */
  sidebarBannerTitle: string;
  sidebarBannerBody: string;
  promoStripLine: string;
  promoStripCta: string;
  highlightsSectionTitle: string;
  momentsTitle: string;
  moments: { label: string; title: string; body: string }[];
  voicesTitle: string;
  voices: { quote: string; name: string; role: string }[];
};

export const translations = {
  fr: {
    nav: {
      home: 'Accueil',
      courses: 'Formations',
      about: 'À propos',
      testimonials: 'Témoignages',
      contact: 'Contact',
      cta: 'Commencer',
    },
    hero: {
      badge: 'École d\'anglais certifiée',
      title: 'Maîtrisez\nl\'anglais avec',
      highlight: 'confiance',
      subtitle: 'Des formations sur mesure adaptées à votre niveau et vos objectifs — pour les professionnels, étudiants et entreprises malgaches.',
      cta_primary: 'Commencer maintenant',
      cta_secondary: 'Voir les formations',
      stat1_value: '1200+',
      stat1_label: 'Étudiants formés',
      stat2_value: '15+',
      stat2_label: 'Années d\'expérience',
      stat3_value: '98%',
      stat3_label: 'Taux de satisfaction',
    },
    home: {
      galleryTitle: 'L’école en images',
      gallerySubtitle:
        'Cours, ambiance et vie de groupe — un aperçu de Providence Academy à Antananarivo.',
      photoNote:
        'Photos d’illustration. Remplacez-les par vos clichés dans public/images/ ou dans src/config/site-media.ts.',
    },
    courses: {
      title: 'Nos formations',
      subtitle: 'Des programmes conçus pour chaque étape de votre parcours',
      adult_programs: 'Formations Adultes',
      kids_programs: 'Programmes Enfants',
      beginner_title: 'Anglais Débutant',
      beginner_desc: 'Posez les bases solides de la langue anglaise. Vocabulaire, phonétique, grammaire essentielle.',
      intermediate_title: 'Niveau Intermédiaire',
      intermediate_desc: 'Développez votre aisance à l\'oral et à l\'écrit. Conversations courantes et rédaction professionnelle.',
      advanced_title: 'Niveau Avancé',
      advanced_desc: 'Perfectionnez votre maîtrise. Nuances culturelles, idiomes et expression académique.',
      business_title: 'Anglais des Affaires',
      business_desc: 'Spécialement conçu pour les professionnels. Négociation, présentations, emails d\'entreprise.',
      ielts_title: 'Préparation IELTS / TOEFL',
      ielts_desc: 'Préparez-vous aux examens internationaux avec nos experts certifiés.',
      nursery_title: 'Crèche Bilingue',
      nursery_desc: 'Initiation douce à l\'anglais dans un environnement sécurisé et ludique pour les tout-petits.',
      daycare_title: 'Garderie Anglophone',
      daycare_desc: 'Immersion progressive en anglais avec activités créatives adaptées aux jeunes enfants.',
      preschool_title: 'Préscolaire Anglais',
      preschool_desc: 'Préparation à l\'école maternelle avec apprentissage structuré et amusant de la langue.',
      kids_title: 'Anglais Primaire',
      kids_desc: 'Un apprentissage ludique et adapté aux enfants de 5 à 12 ans.',
      level: 'Niveau',
      duration: 'Durée',
      group: 'Groupe',
      individual: 'Individuel',
      months: 'mois',
      learn_more: 'En savoir plus',
    },
    coursesPage: {
      heroBadge: 'Catalogue complet',
      heroTitle: 'Des parcours pour tous les âges et tous les objectifs',
      heroSubtitle:
        'Anglais adultes, préparation aux examens et programmes petite enfance bilingues — une même exigence pédagogique, une équipe à votre écoute.',
      stat_trainees: 'Étudiants accompagnés',
      stat_years: 'Années d\'expérience',
      stat_satisfaction: 'Satisfaction',
      stat_programs: 'Parcours listés',
      ctaPrimary: 'Demander un devis',
      ctaSecondary: 'Voir le contact',
      midBannerText:
        'Que vous soyez parent ou professionnel, nos conseillers vous orientent vers le bon niveau en moins de 24 h.',
      midBannerCta: 'Prendre rendez-vous',
      kidsCarouselTitle: 'Petite enfance en anglais',
      kidsCarouselSubtitle:
        'Faites défiler pour parcourir crèche, garderie, préscolaire et primaire — ou ouvrez la fiche détaillée.',
      galleryTitle: 'Dans nos salles de cours',
      gallerySubtitle:
        'Ateliers, cercles de parole et préparation aux examens — le même esprit qu’en présentiel à Antananarivo.',
      galleryPhotoNote:
        'Illustrations. Remplacez par vos photos dans src/config/site-media.ts (coursesMedia.gallery).',
    },
    about: {
      title: 'Pourquoi nous choisir ?',
      subtitle: 'Une approche pédagogique unique alliant méthodes américaines et compréhension locale',
      feature1_title: 'Professeurs natifs & certifiés',
      feature1_desc: 'Nos formateurs sont des locuteurs natifs ou certifiés CELTA/DELTA, garantissant une qualité d\'enseignement optimale.',
      feature2_title: 'Méthode communicative',
      feature2_desc: 'Nous privilégions la pratique orale dès le premier cours, pour une progression rapide et naturelle.',
      feature3_title: 'Flexibilité totale',
      feature3_desc: 'Cours en présentiel, en ligne ou hybride. Planifiez selon votre rythme de vie.',
      feature4_title: 'Suivi personnalisé',
      feature4_desc: 'Chaque étudiant bénéficie d\'un plan d\'apprentissage adapté et de bilans réguliers.',
    },
    testimonials: {
      title: 'Ce que disent nos étudiants',
      subtitle: 'Des centaines de parcours transformés',
    },
    contact: {
      title: 'Commencez votre parcours',
      subtitle: 'Contactez-nous pour un test de niveau gratuit et un devis personnalisé',
      name: 'Nom complet',
      email: 'Adresse email',
      phone: 'Téléphone',
      level: 'Niveau actuel',
      message: 'Votre message',
      send: 'Envoyer la demande',
      address: 'Antananarivo, Madagascar',
      hours: 'Lun – Sam, 8h – 18h',
    },
    footer: {
      tagline: 'Ouvrez les portes du monde avec l\'anglais.',
      rights: 'Tous droits réservés.',
      links: 'Liens rapides',
      contact: 'Contact',
    },
    earlyYears: {
      backToCourses: 'Toutes les formations',
      bookVisit: 'Planifier une visite',
      contactTeam: 'Écrire à l\'équipe petite enfance',
      exploreAlso: 'Autres programmes 0–5 ans',
      galleryTitle: 'En images',
      gallerySubtitle: 'Aperçu de nos espaces et de la vie des enfants à Providence Academy.',
      photoNote:
        'Photos d’illustration (banque libre de droits). Remplacez-les par vos propres clichés dans le dossier public ou dans src/config/early-years-media.ts.',
      nursery: {
        metaTitle: 'Crèche bilingue | Providence Academy',
        metaDescription:
          'Crèche bilingue à Antananarivo : accueil bienveillant, immersion douce en anglais, routine sécurisante et suivi individualisé pour 0–2 ans.',
        navShort: 'Crèche',
        heroBadge: '0–2 ans · Premiers pas en anglais',
        heroTitle: 'Crèche bilingue',
        heroSubtitle:
          'Un premier milieu calme et stimulant : l\'anglais arrive par la voix, les comptines, les soins et le jeu — au rythme de votre bébé.',
        agePill: '0–2 ans',
        intro:
          'Les tout-petits apprennent d\'abord par les interactions de qualité. Nous offrons un cadre sécurisant, des professionnels attentifs et une présence anglophone constante dans les moments de la journée : accueil, change, repas, sieste et jeux sensoriels.',
        highlights: [
          {
            title: 'Milieux intimes et sécurisés',
            text: 'Effectifs maîtrisés, espaces adaptés et temps de présence pour rassurer l\'enfant et la famille.',
          },
          {
            title: 'Langue naturelle, pas forcée',
            text: 'L\'anglais s\'installe comme une seconde langue d\'écoute : chansons, routines fixes, mots du quotidien.',
          },
          {
            title: 'Partenariat parents',
            text: 'Échanges réguliers sur les habitudes, les besoins et les petits signaux de votre enfant.',
          },
          {
            title: 'Hygiène, repas, sieste',
            text: 'Une organisation claire pour des journées prévisibles — clé du bien-être des bébés.',
          },
        ],
        pedagogyTitle: 'Notre approche des tout-petits',
        pedagogyLead:
          'Inspirée des meilleures pratiques petite enfance : jeu libre guidé, observation attentive et langage riche, comme sur les sites d\'écoles maternelles engagées en faveur du développement global.',
        pedagogyPoints: [
          {
            title: 'Éveil sensoriel',
            text: 'Textures, matières naturelles, musique douce et manipulation pour éveiller la curiosité.',
          },
          {
            title: 'Attachement et cœur de métier',
            text: 'Référents stables aident l\'enfant à se sentir « vu » et à oser explorer.',
          },
          {
            title: 'Rituels en anglais',
            text: 'Bonjour, au revoir, coucou, thank you — les mêmes gestes, les mêmes mots, chaque jour.',
          },
        ],
        inSettingTitle: 'Dans la crèche',
        inSettingText:
          'Nous combinons temps calmes et temps de mouvement : parcours libre, cabanes, bacs sensoriels, lecture d\'albums bilingues. Chaque activité est une chance de comprendre et de nommer le monde.',
        routineTitle: 'Rythme, repas, temps extérieur',
        routineText:
          'Les repas sont des moments conviviaux ; nous veillons à l\'hydratation, aux siestes respectées et au mouvement quotidien adapté à l\'âge — à l\'intérieur comme dehors lorsque c\'est possible.',
        settlingTitle: 'Accueil progressif',
        settlingText:
          'L\'installation se fait en plusieurs visites : vous découvrez les locaux, rencontrez l\'équipe et définissez avec nous un rythme d\'adaptation. Votre référent reste votre contact privilégié aux départs et aux retours.',
        inclusionTitle: 'Inclusion & respect du rythme',
        inclusionText:
          'Chaque enfant est accueilli avec ses forces et ses besoins. Nous adaptons le matériel, l\'aménagement et les temps d\'activité pour favoriser la participation de tous.',
        partnershipTitle: 'Transparence et continuité',
        partnershipText:
          'Comme sur les sites d\'établissements qui travaillent en partenariat avec les familles, nous clarifions nos engagements : suivi, points d\'étape et passage vers la garderie lorsque l\'enfant est prêt.',
        nextStepTitle: 'Ensuite : la garderie anglophone',
        nextStepText:
          'Vers 2 ans, beaucoup d\'enfants rejoignent notre garderie pour enrichir le vocabulaire et les jeux de rôle en petit groupe.',
        heroStats: [
          { value: '0–2', label: 'Tranche d\'âge' },
          { value: '2 langues', label: 'Au quotidien' },
          { value: 'Référent', label: 'Accueil personnalisé' },
        ],
        sidebarBannerTitle: 'Douceur & stimulation',
        sidebarBannerBody:
          'Nos espaces favorisent calme et curiosité : l\'anglais accompagne les soins, les jeux et les chansons — jamais imposé.',
        promoStripLine:
          'Réservez une visite : découvrez les salles, l\'équipe et notre façon d\'accueillir les toutes premières séparations.',
        promoStripCta: 'Planifier une visite',
        highlightsSectionTitle: 'Points forts du programme',
        momentsTitle: 'Fil rouge d\'une journée type',
        moments: [
          { label: '08h00', title: 'Accueil personnalisé', body: 'Câlins, routine du manteau et petit message à l\'oreille en anglais doux pour démarrer en confiance.' },
          { label: '09h30', title: 'Éveil & manipulation', body: 'Bacs sensoriels, parcours rampant et albums tout-carton pour stimuler sans surcharger.' },
          { label: '11h30', title: 'Repas convivial', body: 'Temps calme, autonomie progressive et vocabulaire du repas en anglais et en français.' },
          { label: '15h00', title: 'Motricité & air', body: 'Espace moteur, chanson avec gestes et si possible un filet d\'air frais pour dépenser l\'énergie.' },
        ],
        voicesTitle: 'Ce que disent les familles',
        voices: [
          { quote: 'Notre fille a adoré la routine du « good morning ». Elle chante les comptines à la maison.', name: 'Famille R.', role: 'Parents d\'une petite de 20 mois' },
          { quote: 'L\'équipe prend le temps de nous expliquer chaque étape. On se sent vraiment partenaires.', name: 'Famille T.', role: 'Parents d\'un bébé de 14 mois' },
          { quote: 'Cadre propre, encadrement attentif — on a trouvé notre seconde maison anglophone.', name: 'Famille A.', role: 'Parents d\'un 8 mois' },
        ],
      } satisfies EarlyYearsProgramCopy,
      daycare: {
        metaTitle: 'Garderie anglophone | Providence Academy',
        metaDescription:
          'Garderie anglophone 2–3 ans : immersion progressive, jeux symboliques, routines en anglais et préparation douce aux apprentissages structurés.',
        navShort: 'Garderie',
        heroBadge: '2–3 ans · Immersion joyeuse',
        heroTitle: 'Garderie anglophone',
        heroSubtitle:
          'Une étape où l\'anglais devient langue de jeu, d\'amis et de petites missions : tout en gardant des repères rassurants.',
        agePill: '2–3 ans',
        intro:
          'Les deux-trois ans ont besoin de bouger, d\'imiter, de jouer à faire semblant. Nous construisons des journées équilibrées : ateliers courts, jeux libres prolongés, histoires, chant et temps dehors pour dépenser leur énergie.',
        highlights: [
          {
            title: 'Anglais dans l\'action',
            text: 'On range, on cuisine (factice), on joue au docteur — le vocabulaire se retient parce qu\'il sert à faire ensemble.',
          },
          {
            title: 'Socialisation positive',
            text: 'Apprendre à attendre son tour, inviter au jeu, dire stop : compétences de vie en groupe, nommées en français et en anglais.',
          },
          {
            title: 'Projets courts',
            text: 'Thèmes de quelques jours (couleurs, animaux, saisons) pour relier langage, motricité et créativité.',
          },
          {
            title: 'Pas de pression scolaire',
            text: 'Pas de fiches avant l\'âge ; nous poser les bases du plaisir d\'apprendre et de la concentration douce.',
          },
        ],
        pedagogyTitle: 'Apprendre en jouant sérieusement',
        pedagogyLead:
          'Nos équipes observent, prolongent les jeux et posent des questions ouvertes — une logique proche des pédagogies qui placent l\'enfant acteur de ses découvertes.',
        pedagogyPoints: [
          {
            title: 'Jeux symboliques',
            text: 'Déguisements, garage, marché, dînette : l\'anglais devient la langue du scénario.',
          },
          {
            title: 'Langage oral riche',
            text: 'Répétition des routines, comptines rythmées, jeux de sons et mime pour l\'oreille anglophone.',
          },
          {
            title: 'Autonomie encadrée',
            text: 'On s\'habille avec de l\'aide, on range son casier, on lave ses mains : fierté et responsabilités.',
          },
        ],
        inSettingTitle: 'Dans la garderie',
        inSettingText:
          'Ateliers manipulation, coin lecture cosy, espace moteur, coin construction. Nous alternons temps de concentration et grosses envolées de mouvement pour correspondre au développement des tout-petits.',
        routineTitle: 'Journée structurée, esprit ouvert',
        routineText:
          'Même trame quotidienne (accueil, cercle, explorations, repas, sieste, jeu libre) avec des variations pour suivre le groupe. Les repas restent sociaux et calmes.',
        settlingTitle: 'Quand votre enfant arrive de la crèche ou d\'ailleurs',
        settlingText:
          'Nous prenons le temps de connaître ses habitudes à la maison, ses « objets transitionnels » et ce qui le rassure. La passerelle vers le préscolaire se prépare dès qu\'il montre de l\'intérêt pour les jeux plus longs.',
        inclusionTitle: 'Chaque profil est le bienvenu',
        inclusionText:
          'Temps calmes pour les hypersensibles, coins retrait possibles, adaptation des consignes. Nous communiquons avec les familles pour ajuster l\'accompagnement.',
        partnershipTitle: 'Familles et équipe sur la même longueur d\'onde',
        partnershipText:
          'Points sur les progrès de langage, anecdotes de la journée et conseils simples pour prolonger l\'anglais à la maison sans « devoirs ». Une démarche proche des écoles qui mettent les familles au centre du parcours.',
        nextStepTitle: 'Ensuite : le préscolaire',
        nextStepText:
          'Vers 3–5 ans, nos élèves intègrent le préscolaire pour des ateliers plus longs, le pré-graphisme et une immersion anglaise plus soutenue avant l\'école primaire.',
        heroStats: [
          { value: '2–3', label: 'Tranche d\'âge' },
          { value: 'Jeu', label: 'Cœur de la journée' },
          { value: '100%', label: 'Deux langues vivantes' },
        ],
        sidebarBannerTitle: 'Anglais par l\'action',
        sidebarBannerBody:
          'On parle anglais en construisant, en négociant un rôle et en partageant les émotions du groupe.',
        promoStripLine:
          'Obtenez un créneau pour visiter la garderie et voir nos ateliers en conditions réelles.',
        promoStripCta: 'Planifier une visite',
        highlightsSectionTitle: 'Pourquoi cette étape compte',
        momentsTitle: 'Une journée rythmée comme à la maison — en mieux organisée',
        moments: [
          { label: '08h30', title: 'Arrivée & cercle', body: 'Chanson du jour, météo en anglais simple et annonce du « projet » de la matinée.' },
          { label: '10h00', title: 'Ateliers choisis', body: 'Construction, arts, binômes : les adultes prolongent le jeu en nommant et en reformulant.' },
          { label: '12h00', title: 'Pause déjeuner', body: 'On sert, on dit « please », on attend son tour : vie sociale en miniature.' },
          { label: '14h30', title: 'Motricité & plein air', body: 'Course, parcours, chasse au trésor en anglais — puis retour au calme avec histoire.' },
        ],
        voicesTitle: 'Ils témoignent',
        voices: [
          { quote: 'Notre fils réclame « circle time » le week-end ! Il a pris confiance pour parler devant les autres.', name: 'Maman D.', role: 'Enfant de 3 ans' },
          { quote: 'L\'équipe est incroyable pour la gestion des conflits. On apprend autant nous que les petits.', name: 'Papa K.', role: 'Enfant de 2 ans' },
          { quote: 'On voit la différence en anglais en quelques mois, sans pression ni devoirs.', name: 'Famille L.', role: 'Enfant de 2 ans 1/2' },
        ],
      } satisfies EarlyYearsProgramCopy,
      preschool: {
        metaTitle: 'Préscolaire anglais | Providence Academy',
        metaDescription:
          'Préscolaire bilingue 3–5 ans : préparation à la maternelle, phonologie anglaise, autonomie, projets et ouverture culturelle sans brûler les étapes.',
        navShort: 'Préscolaire',
        heroBadge: '3–5 ans · Prêt pour la grande école',
        heroTitle: 'Préscolaire anglais',
        heroSubtitle:
          'Renforcer la compréhension, oser parler, tenir des projets en groupe — tout en développant la concentration et la motricité fine utiles à la classe suivante.',
        agePill: '3–5 ans',
        intro:
          'Le préscolaire est la dernière étape avant les grands : nous renforçons la confiance en anglais, l\'écoute des consignes et la curiosité intellectuelle. Les activités mêlent mini-groupes, défis courts et réussites visibles.',
        highlights: [
          {
            title: 'Conscience phonologique',
            text: 'Rimes, syllabes, jeux de lettres ludiques pour préparer la lecture en anglais et faciliter le français aussi.',
          },
          {
            title: 'Projets interdisciplinaires',
            text: 'Une thématique par période : sciences douces, arts, géographie des « petits explorateurs ».',
          },
          {
            title: 'Préparation à la maternelle',
            text: 'Tenir crayon, tracer, écouter une consigne, attendre son tour : habiletés concrètes pour la suite.',
          },
          {
            title: 'Anglais comme outil, pas spectacle',
            text: 'On utilise la langue pour résoudre un problème, présenter un dessin, inventer une histoire.',
          },
        ],
        pedagogyTitle: 'Pédagogie structurée et joyeuse',
        pedagogyLead:
          'Nous construisons des séquences claires avec objectifs visibles pour les enfants — proche des programmes qui articulent « savoir-faire » et plaisir, sans surcharge.',
        pedagogyPoints: [
          {
            title: 'Ateliers rotatifs',
            text: 'Langage, maths concrètes, création, exploration : chaque enfant boucle des stations guidées.',
          },
          {
            title: 'Parler devant les autres',
            text: 'Show & tell mini, rôles distribués, temps cercle pour gagner en aisance orale.',
          },
          {
            title: 'Culture et ouverture',
            text: 'Fêtes, livres du monde, cartes simples : l\'anglais ouvre un horizon sans enfermer dans un seul pays.',
          },
        ],
        inSettingTitle: 'Dans les classes préscolaires',
        inSettingText:
          'Espaces rangés par zones d\'apprentissage, affichage en français et en anglais, routines d\'arrivée et de départ pour fluidifier les transitions.',
        routineTitle: 'Equilibre effort et décompression',
        routineText:
          'Alternance de moments actifs et de calme : après un défi mental ou moteur, on respire, on lit ou on dessine pour réapprendre à s\'écouter.',
        settlingTitle: 'Entrée au préscolaire',
        settlingText:
          'Quand un enfant arrive en milieu d\'année, nous construisons un plan d\'intégration et un binôme « copain tuteur » pour les premiers jours.',
        inclusionTitle: 'Différenciation bienveillante',
        inclusionText:
          'Extensions pour les avancés, scaffolds pour ceux qui ont besoin de plus de temps — sans étiquettes, avec des objectifs ajustables.',
        partnershipTitle: 'Familles, première équipe éducative',
        partnershipText:
          'Comme sur les pages « partenariat école-familles » de grands organismes éducatifs, nous expliquons clairement comment nous suivre, poser des questions et prolonger les apprentissages à la maison en douceur.',
        nextStepTitle: 'Après le préscolaire',
        nextStepText:
          'Beaucoup de nos élèves poursuivent en anglais primaire (5–12 ans) avec déjà une base orale solide et l\'habitude d\'apprendre dans les deux langues.',
        heroStats: [
          { value: '3–5', label: 'Tranche d\'âge' },
          { value: 'Ateliers', label: 'Par secteurs' },
          { value: 'Objectifs', label: 'Visibles pour l\'enfant' },
        ],
        sidebarBannerTitle: 'Prêt pour la suite',
        sidebarBannerBody:
          'Nous dressons un pont clair vers la maternelle : autonomie, langage et plaisir d\'apprendre ensemble.',
        promoStripLine:
          'Rencontrez l\'équipe préscolaire et recevez un aperçu de nos séquences pédagogiques.',
        promoStripCta: 'Planifier une visite',
        highlightsSectionTitle: 'Ce que vit votre enfant',
        momentsTitle: 'Structure d\'une journée préscolaire',
        moments: [
          { label: '08h45', title: 'Rituels d\'arrivée', body: 'Message du jour, plan visible et consignes courtes en anglais pour lancer la journée.' },
          { label: '10h15', title: 'Stations d\'apprentissage', body: 'Langage, pré-maths, création : l\'enseignant circule pour ajuster et valoriser.' },
          { label: '12h30', title: 'Temps calme', body: 'Albums riches, écoute d\'histoires et temps pour intégrer ce qu\'on a appris.' },
          { label: '15h00', title: 'Projet ou exploration', body: 'Mini recherche, débat en cercle ou présentation courte pour s\'entraîner à parler en public.' },
        ],
        voicesTitle: 'Retours de parents',
        voices: [
          { quote: 'Elle explique son plan de classe en anglais à la maison. Nous sommes bluffés par la progression.', name: 'Parents B.', role: 'Enfant de 4 ans' },
          { quote: 'L\'accent est mis sur l\'autonomie et le respect — exactement ce qu\'on cherchait avant l\'école française.', name: 'Maman S.', role: 'Enfant de 5 ans' },
          { quote: 'Les bilans avec l\'équipe sont clairs et bienveillants.', name: 'Famille N.', role: 'Enfant de 4 ans' },
        ],
      } satisfies EarlyYearsProgramCopy,
    },
  },
  en: {
    nav: {
      home: 'Home',
      courses: 'Courses',
      about: 'About',
      testimonials: 'Testimonials',
      contact: 'Contact',
      cta: 'Get Started',
    },
    hero: {
      badge: 'Certified English School',
      title: 'Master English\nwith',
      highlight: 'confidence',
      subtitle: 'Tailored programs adapted to your level and goals — for Malagasy professionals, students, and businesses.',
      cta_primary: 'Get Started',
      cta_secondary: 'View Courses',
      stat1_value: '1200+',
      stat1_label: 'Students trained',
      stat2_value: '15+',
      stat2_label: 'Years of experience',
      stat3_value: '98%',
      stat3_label: 'Satisfaction rate',
    },
    home: {
      galleryTitle: 'Our school in pictures',
      gallerySubtitle:
        'Classes, atmosphere, and community life — a glimpse of Providence Academy in Antananarivo.',
      photoNote:
        'Illustration photos. Replace with your own in public/images/ or in src/config/site-media.ts.',
    },
    courses: {
      title: 'Our Courses',
      subtitle: 'Programs designed for every step of your journey',
      adult_programs: 'Adult Programs',
      kids_programs: 'Kids Programs',
      beginner_title: 'Beginner English',
      beginner_desc: 'Build a strong foundation in English. Vocabulary, phonetics, essential grammar.',
      intermediate_title: 'Intermediate Level',
      intermediate_desc: 'Develop fluency in speaking and writing. Everyday conversations and professional writing.',
      advanced_title: 'Advanced Level',
      advanced_desc: 'Perfect your mastery. Cultural nuances, idioms, and academic expression.',
      business_title: 'Business English',
      business_desc: 'Specifically designed for professionals. Negotiation, presentations, business emails.',
      ielts_title: 'IELTS / TOEFL Prep',
      ielts_desc: 'Prepare for international exams with our certified experts.',
      nursery_title: 'Bilingual Nursery',
      nursery_desc: 'Gentle introduction to English in a safe and fun environment for toddlers.',
      daycare_title: 'English Daycare',
      daycare_desc: 'Progressive English immersion with creative activities tailored to young children.',
      preschool_title: 'English Preschool',
      preschool_desc: 'Kindergarten preparation with structured and fun language learning.',
      kids_title: 'Primary English',
      kids_desc: 'Fun and age-appropriate learning for children aged 5–12.',
      level: 'Level',
      duration: 'Duration',
      group: 'Group',
      individual: 'Individual',
      months: 'months',
      learn_more: 'Learn more',
    },
    coursesPage: {
      heroBadge: 'Full catalogue',
      heroTitle: 'Pathways for every age and ambition',
      heroSubtitle:
        'Adult English, exam prep and bilingual early years — the same teaching standards, advisors who listen.',
      stat_trainees: 'Learners supported',
      stat_years: 'Years of experience',
      stat_satisfaction: 'Satisfaction',
      stat_programs: 'Tracks available',
      ctaPrimary: 'Request a quote',
      ctaSecondary: 'Contact us',
      midBannerText:
        'Parents or professionals — our team helps you pick the right level, often within 24 hours.',
      midBannerCta: 'Schedule a call',
      kidsCarouselTitle: 'Early years in English',
      kidsCarouselSubtitle:
        'Swipe through nursery, daycare, preschool and primary — or open the detailed programme page.',
      galleryTitle: 'Inside our classrooms',
      gallerySubtitle:
        'Workshops, speaking circles and exam prep — the same energy as on-site learning in Antananarivo.',
      galleryPhotoNote:
        'Stock photos. Swap for your own in src/config/site-media.ts (coursesMedia.gallery).',
    },
    about: {
      title: 'Why choose us?',
      subtitle: 'A unique pedagogical approach combining American methods with local understanding',
      feature1_title: 'Native & Certified Teachers',
      feature1_desc: 'Our instructors are native speakers or CELTA/DELTA certified, ensuring optimal teaching quality.',
      feature2_title: 'Communicative Method',
      feature2_desc: 'We prioritize oral practice from the very first class, for rapid and natural progress.',
      feature3_title: 'Total Flexibility',
      feature3_desc: 'In-person, online, or hybrid classes. Schedule according to your lifestyle.',
      feature4_title: 'Personalized Support',
      feature4_desc: 'Each student benefits from an adapted learning plan and regular progress reviews.',
    },
    testimonials: {
      title: 'What Our Students Say',
      subtitle: 'Hundreds of transformed journeys',
    },
    contact: {
      title: 'Start Your Journey',
      subtitle: 'Contact us for a free level test and personalized quote',
      name: 'Full name',
      email: 'Email address',
      phone: 'Phone',
      level: 'Current level',
      message: 'Your message',
      send: 'Send request',
      address: 'Antananarivo, Madagascar',
      hours: 'Mon – Sat, 8am – 6pm',
    },
    footer: {
      tagline: 'Open the doors of the world with English.',
      rights: 'All rights reserved.',
      links: 'Quick links',
      contact: 'Contact',
    },
    earlyYears: {
      backToCourses: 'All courses',
      bookVisit: 'Plan a visit',
      contactTeam: 'Message the early years team',
      exploreAlso: 'Other programs (0–5)',
      galleryTitle: 'In pictures',
      gallerySubtitle: 'A glimpse of our spaces and children’s daily life at Providence Academy.',
      photoNote:
        'Illustration photos (stock). Replace them with your own shots in the public folder or in src/config/early-years-media.ts.',
      nursery: {
        metaTitle: 'Bilingual nursery | Providence Academy',
        metaDescription:
          'Bilingual nursery in Antananarivo: caring welcome, gentle English immersion, predictable routines and individualized follow-up for ages 0–2.',
        navShort: 'Nursery',
        heroBadge: '0–2 · First steps in English',
        heroTitle: 'Bilingual nursery',
        heroSubtitle:
          'A calm, stimulating first setting: English arrives through voice, rhymes, care routines and sensory play — at your baby’s pace.',
        agePill: 'Ages 0–2',
        intro:
          'Babies and toddlers learn first through warm, responsive adults. We offer secure spaces, attentive professionals and English woven into daily moments: arrivals, nappy time, meals, nap and sensory play.',
        highlights: [
          {
            title: 'Intimate, secure environments',
            text: 'Thoughtful ratios, adapted spaces and time to help your child (and you) feel safe.',
          },
          {
            title: 'Natural language exposure',
            text: 'English grows as a language of listening: songs, fixed routines and everyday words.',
          },
          {
            title: 'Partnership with parents',
            text: 'Regular exchanges about habits, needs and the small signals that matter at home.',
          },
          {
            title: 'Hygiene, meals, naps',
            text: 'Clear organization for predictable days — essential for little ones’ wellbeing.',
          },
        ],
        pedagogyTitle: 'How we support our youngest learners',
        pedagogyLead:
          'Inspired by strong early-years practice: guided free play, careful observation and rich talk — the kind of holistic approach highlighted by leading nursery networks.',
        pedagogyPoints: [
          {
            title: 'Sensory exploration',
            text: 'Textures, natural materials, gentle music and hands-on manipulation to spark curiosity.',
          },
          {
            title: 'Attachment & key people',
            text: 'Stable familiar adults help children feel “seen” and ready to explore.',
          },
          {
            title: 'English rituals',
            text: 'Hello, goodbye, peek-a-boo, thank you — the same gestures and words, every day.',
          },
        ],
        inSettingTitle: 'Inside the nursery',
        inSettingText:
          'We balance calm and movement: free-flow areas, cosy reading and sensory trays. Every moment is a chance to notice and name the world — in English and French as needed.',
        routineTitle: 'Rhythm, meals and movement',
        routineText:
          'Meals are social times; hydration, naps and age-appropriate physical activity are planned every day — indoors and outdoors when possible.',
        settlingTitle: 'Settling in gently',
        settlingText:
          'We start with visits: you meet the team, see the rooms and agree a phased settling plan. Your key person stays your main contact at drop-off and pick-up.',
        inclusionTitle: 'Inclusion & individual pacing',
        inclusionText:
          'Each child arrives with strengths and needs. We adapt materials, layout and activity timing so everyone can take part meaningfully.',
        partnershipTitle: 'Clarity & continuity',
        partnershipText:
          'Like schools that foreground family partnership, we’re explicit about what we offer: checkpoints and a smooth bridge to daycare when your child is ready.',
        nextStepTitle: 'Next: English daycare',
        nextStepText:
          'Around age 2, many children move into daycare for richer vocabulary and pretend play in small groups.',
        heroStats: [
          { value: '0–2', label: 'Age band' },
          { value: '2 langs', label: 'Every day' },
          { value: 'Key', label: 'Named contact' },
        ],
        sidebarBannerTitle: 'Calm & stimulation',
        sidebarBannerBody:
          'Bright, nurturing spaces where English sits alongside care, songs and play — never forced.',
        promoStripLine:
          'Book a visit to see the rooms, meet the team and talk through those first separations with confidence.',
        promoStripCta: 'Plan a visit',
        highlightsSectionTitle: 'Programme highlights',
        momentsTitle: 'A gentle daily rhythm',
        moments: [
          { label: '08:00', title: 'Warm welcome', body: 'Coats off, a smile and a soft English greeting so the day starts safely.' },
          { label: '09:30', title: 'Sensory play', body: 'Trays, textures and sturdy books that invite curiosity without overload.' },
          { label: '11:30', title: 'Shared lunch', body: 'Calm table time with English and French words for food and manners.' },
          { label: '15:00', title: 'Move & breathe', body: 'Gross motor space, action songs and fresh air when we can — then rest.' },
        ],
        voicesTitle: 'Family voices',
        voices: [
          { quote: 'She hums the “good morning” song at home now. It melted our hearts.', name: 'Family R.', role: 'Parents of a 20-month-old' },
          { quote: 'Staff explain every step. We truly feel like partners.', name: 'Family T.', role: 'Parents of a 14-month-old' },
          { quote: 'Spotless rooms and gentle hands — our little English hub.', name: 'Family A.', role: 'Parents of an 8-month-old' },
        ],
      } satisfies EarlyYearsProgramCopy,
      daycare: {
        metaTitle: 'English daycare | Providence Academy',
        metaDescription:
          'English daycare ages 2–3: progressive immersion, pretend play, English routines and a gentle bridge toward more structured learning.',
        navShort: 'Daycare',
        heroBadge: '2–3 · Playful immersion',
        heroTitle: 'English daycare',
        heroSubtitle:
          'The stage where English becomes the language of play, friends and little missions — still with reassuring routines.',
        agePill: 'Ages 2–3',
        intro:
          'Two- and three-year-olds need to move, imitate and pretend. We build balanced days: short workshops, plenty of free play, stories, singing and outdoor time to burn energy.',
        highlights: [
          {
            title: 'English in action',
            text: 'We tidy, “cook”, play doctor — vocabulary sticks because it does something useful.',
          },
          {
            title: 'Positive social skills',
            text: 'Waiting, inviting, saying stop: life skills practiced in both languages.',
          },
          {
            title: 'Short projects',
            text: 'A few days on colors, animals or seasons to connect language, motor skills and creativity.',
          },
          {
            title: 'No early formal pressure',
            text: 'No worksheets before it makes sense; we grow enjoyment, focus and curiosity first.',
          },
        ],
        pedagogyTitle: 'Serious play, serious learning',
        pedagogyLead:
          'Adults observe, extend play and ask open questions — a child-led approach similar to high-quality early-years settings.',
        pedagogyPoints: [
          {
            title: 'Pretend play',
            text: 'Dressing up, garage, market, home corner — English becomes the language of the story.',
          },
          {
            title: 'Rich oral language',
            text: 'Repeated routines, catchy rhymes, sound games and mime for English ears.',
          },
          {
            title: 'Supported independence',
            text: 'Getting dressed with help, looking after a cubby, handwashing: pride and responsibility.',
          },
        ],
        inSettingTitle: 'Inside daycare',
        inSettingText:
          'Manipulation corners, cosy reading, construction and big-movement zones. We alternate focus times and energy bursts to match toddlers’ development.',
        routineTitle: 'Structured day, flexible spirit',
        routineText:
          'A predictable arc (welcome, circle, explorations, meals, nap, free play) with room to follow the group. Meals stay calm and social.',
        settlingTitle: 'Joining from nursery or elsewhere',
        settlingText:
          'We learn home habits, transitional objects and what helps your child feel safe. We quietly prepare the shift toward preschool when longer projects feel exciting.',
        inclusionTitle: 'Every profile welcome',
        inclusionText:
          'Quiet corners, adapted instructions and close family dialogue when a child needs extra scaffolding.',
        partnershipTitle: 'Families and staff as one team',
        partnershipText:
          'Language snapshots, day stories and simple ideas to keep English alive at home without “homework”. Similar in spirit to school–family partnership pages from large educational providers.',
        nextStepTitle: 'Next: preschool',
        nextStepText:
          'From 3–5, many children join preschool for longer workshops, pre-writing and deeper English before primary.',
        heroStats: [
          { value: '2–3', label: 'Age band' },
          { value: 'Play', label: 'At the heart' },
          { value: 'EN+FR', label: 'Living languages' },
        ],
        sidebarBannerTitle: 'English in action',
        sidebarBannerBody:
          'We speak English while building, negotiating roles and naming big feelings together.',
        promoStripLine:
          'Arrange a tour to watch workshops live and feel the atmosphere with our toddlers.',
        promoStripCta: 'Plan a visit',
        highlightsSectionTitle: 'Why this stage matters',
        momentsTitle: 'A home-like rhythm — thoughtfully paced',
        moments: [
          { label: '08:30', title: 'Arrival & circle', body: 'Song of the day, simple weather chat and a preview of the morning project.' },
          { label: '10:00', title: 'Choice workshops', body: 'Construction, art or partner play — adults extend talk by naming and mirroring.' },
          { label: '12:00', title: 'Lunch club', body: 'Serving, “please”, waiting turns — social skills in miniature.' },
          { label: '14:30', title: 'Big moves', body: 'Obstacle courses and outdoor hunts in English, then a story to wind down.' },
        ],
        voicesTitle: 'What parents say',
        voices: [
          { quote: 'He asks for “circle time” at weekends! He finally loves speaking in front of friends.', name: 'Mum D.', role: 'Child aged 3' },
          { quote: 'Conflict coaching from staff teaches us techniques too. Huge respect.', name: 'Dad K.', role: 'Child aged 2' },
          { quote: 'English blossomed within months with zero pressure or worksheets.', name: 'Family L.', role: 'Child aged 2.5' },
        ],
      } satisfies EarlyYearsProgramCopy,
      preschool: {
        metaTitle: 'English preschool | Providence Academy',
        metaDescription:
          'Bilingual preschool 3–5: school readiness, English phonology, autonomy, projects and cultural breadth — without rushing childhood.',
        navShort: 'Preschool',
        heroBadge: '3–5 · Ready for big school',
        heroTitle: 'English preschool',
        heroSubtitle:
          'Grow understanding, speaking confidence and group projects — alongside focus and fine motor skills for what comes next.',
        agePill: 'Ages 3–5',
        intro:
          'Preschool is the last step before “big school”: we strengthen English confidence, listening skills and intellectual curiosity. Children work in mini-groups, short challenges and visible wins.',
        highlights: [
          {
            title: 'Phonological awareness',
            text: 'Rhymes, syllables and playful letter games to prepare English reading — and support French too.',
          },
          {
            title: 'Short interdisciplinary projects',
            text: 'A theme each cycle: gentle science, arts and “young explorer” geography.',
          },
          {
            title: 'School readiness',
            text: 'Pencil grip, tracing, following directions, turn-taking — concrete habits for the next setting.',
          },
          {
            title: 'English as a tool',
            text: 'The language solves problems, presents a drawing or tells a co-created story.',
          },
        ],
        pedagogyTitle: 'Structured — and still joyful',
        pedagogyLead:
          'Clear sequences with child-visible goals — akin to programs that balance skills and delight without overload.',
        pedagogyPoints: [
          {
            title: 'Rotating workshops',
            text: 'Language, concrete math, making and exploration through guided stations.',
          },
          {
            title: 'Speaking in front of others',
            text: 'Mini show-and-tell, assigned roles and circle time to build oral confidence.',
          },
          {
            title: 'Culture & horizons',
            text: 'Festivals, world books and simple maps: English opens a horizon beyond one country.',
          },
        ],
        inSettingTitle: 'Inside preschool classes',
        inSettingText:
          'Zoned learning spaces, French/English displays, smooth arrival and departure routines.',
        routineTitle: 'Balance effort and downtime',
        routineText:
          'After mental or physical challenges, we calm down with stories or drawing so children learn to notice their own needs.',
        settlingTitle: 'Joining mid-year',
        settlingText:
          'We build a short integration plan and a “buddy peer” for the first days when a child arrives later in the year.',
        inclusionTitle: 'Kind differentiation',
        inclusionText:
          'Stretch for fast learners, scaffolds for children who need more time — adjustable goals without labels.',
        partnershipTitle: 'Families as the first educators',
        partnershipText:
          'As on partnership-focused school pages, we spell out how to reach us, ask questions and extend learning gently at home.',
        nextStepTitle: 'After preschool',
        nextStepText:
          'Many continue into primary English (ages 5–12) with strong oral foundations and a habit of bilingual learning.',
        heroStats: [
          { value: '3–5', label: 'Age band' },
          { value: 'Labs', label: 'Zoned learning' },
          { value: 'Clear', label: 'Child-visible goals' },
        ],
        sidebarBannerTitle: 'Ready for what\'s next',
        sidebarBannerBody:
          'We build a confident bridge to kindergarten: autonomy, language and joy in learning side by side.',
        promoStripLine:
          'Meet the preschool team and preview how we sequence skills without rushing childhood.',
        promoStripCta: 'Plan a visit',
        highlightsSectionTitle: 'What children experience',
        momentsTitle: 'Inside a preschool day',
        moments: [
          { label: '08:45', title: 'Arrival rituals', body: 'Daily message, visible agenda and short English instructions to launch the day.' },
          { label: '10:15', title: 'Learning stations', body: 'Language, concrete numeracy, making — teachers float to scaffold and celebrate.' },
          { label: '12:30', title: 'Quiet integration', body: 'Rich read-alouds and downtime to digest new learning.' },
          { label: '15:00', title: 'Inquiry block', body: 'Mini research, debate or quick presentation to rehearse confident speaking.' },
        ],
        voicesTitle: 'Parent reflections',
        voices: [
          { quote: 'She debriefs her class day in English at home. The growth is visible week on week.', name: 'Parents B.', role: 'Child aged 4' },
          { quote: 'They balance autonomy and kindness — exactly what we wanted before French school.', name: 'Mum S.', role: 'Child aged 5' },
          { quote: 'Progress meetings feel honest and warm.', name: 'Family N.', role: 'Child aged 4' },
        ],
      } satisfies EarlyYearsProgramCopy,
    },
  }
};

export function useTranslation(locale: Locale) {
  return translations[locale];
}
