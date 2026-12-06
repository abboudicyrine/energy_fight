export type SupportedLang = 'fr' | 'ar' | 'en';

export type MediaStatus = 'TEMPORARY' | 'OFFICIAL';

export type MediaCategory =
  | 'hero'
  | 'salle'
  | 'musculation'
  | 'cardio'
  | 'boxe'
  | 'sports-combat'
  | 'fitness';

export interface LocalizedText {
  fr: string;
  ar: string;
  en: string;
}

export interface MediaAsset {
  id: string;
  category: MediaCategory;
  path: string;
  mobilePath: string;
  width: number;
  height: number;
  alt: LocalizedText;
  caption: LocalizedText;
  source: string;
  author: string;
  license: string;
  status: MediaStatus;
  focalPoint?: string;
}

/**
 * ENERGY FIGHT — Central Media Registry
 * -----------------------------------------------------------------------------
 * Pour remplacer une image temporaire par une véritable photo d'Energy Fight :
 * 1. Placez votre photo optimisée (.webp) dans public/assets/images/<categorie>/
 * 2. Mettez à jour `path`, `mobilePath`, `source`, `author`, `license`
 * 3. Changez `status: 'TEMPORARY'` en `status: 'OFFICIAL'`
 * Aucun composant Angular n'a besoin d'être modifié.
 */
export const MEDIA_ASSETS: readonly MediaAsset[] = [
  // HERO
  {
    id: 'hero-boxing-gym',
    category: 'hero',
    path: '/assets/images/hero/temporary/hero-boxing-gym.webp',
    mobilePath: '/assets/images/hero/temporary/hero-boxing-gym-sm.webp',
    width: 1920,
    height: 1282,
    alt: {
      fr: 'Ambiance sombre et dynamique dans un club de boxe et de préparation physique (visuel illustratif)',
      ar: 'أجواء تدريبية مكثفة في قاعة ملاكمة ولياقة بدنية (صورة توضيحية)',
      en: 'Atmospheric dark boxing and athletic conditioning gym interior (illustrative visual)',
    },
    caption: {
      fr: 'Atmosphère combat & performance',
      ar: 'أجواء القتال والأداء العالي',
      en: 'Combat & performance atmosphere',
    },
    source: 'Pexels',
    author: 'cottonbro studio (Pexels #4761352)',
    license: 'Pexels License',
    status: 'TEMPORARY',
    focalPoint: 'center 35%',
  },
  {
    id: 'hero-main-gym',
    category: 'hero',
    path: '/assets/images/hero/temporary/hero-main-gym.webp',
    mobilePath: '/assets/images/hero/temporary/hero-main-gym-sm.webp',
    width: 1920,
    height: 1280,
    alt: {
      fr: 'Espace de musculation moderne équipé de racks et haltères (visuel illustratif)',
      ar: 'فضاء كمال أجسام حديث مجهز بالأثقال (صورة توضيحية)',
      en: 'Modern strength training space equipped with racks and free weights (illustrative visual)',
    },
    caption: {
      fr: 'Espace force & musculation',
      ar: 'منطقة القوة وكمال الأجسام',
      en: 'Strength & iron zone',
    },
    source: 'Unsplash',
    author: 'Unsplash Photographer (photo-1558611848)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
    focalPoint: 'center center',
  },
  {
    id: 'hero-fight-arena',
    category: 'hero',
    path: '/assets/images/hero/temporary/hero-fight-arena.webp',
    mobilePath: '/assets/images/hero/temporary/hero-fight-arena-sm.webp',
    width: 1920,
    height: 1280,
    alt: {
      fr: 'Entraînement intensif de squat avec barre olympique en cage (visuel illustratif)',
      ar: 'تدريب سكوات مكثف بالبار الأولمبي (صورة توضيحية)',
      en: 'Intense Olympic barbell squat training inside power rack (illustrative visual)',
    },
    caption: {
      fr: 'Préparation physique avancée',
      ar: 'إعداد بدني متقدم',
      en: 'Advanced athletic conditioning',
    },
    source: 'Unsplash',
    author: 'Unsplash Contributor (photo-1541600383)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
    focalPoint: 'center 30%',
  },

  // SALLE
  {
    id: 'salle-modern-mirrors',
    category: 'salle',
    path: '/assets/images/salle/temporary/salle-modern-mirrors.webp',
    mobilePath: '/assets/images/salle/temporary/salle-modern-mirrors-sm.webp',
    width: 1440,
    height: 960,
    alt: {
      fr: 'Intérieur sombre haut de gamme avec éclairage architectural et haltères (visuel illustratif)',
      ar: 'قاعة رياضية حديثة بإضاءة عصرية وأثقال (صورة توضيحية)',
      en: 'Dark architectural fitness studio with backlit mirrors and dumbbells (illustrative visual)',
    },
    caption: {
      fr: 'Architecture sombre & éclairage maîtrisé',
      ar: 'تصميم عصري وإضاءة احترافية',
      en: 'Dark architectural lighting',
    },
    source: 'Unsplash',
    author: 'Unsplash Contributor (photo-1740895307)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
  },
  {
    id: 'salle-gym-overview',
    category: 'salle',
    path: '/assets/images/salle/temporary/salle-gym-overview.webp',
    mobilePath: '/assets/images/salle/temporary/salle-gym-overview-sm.webp',
    width: 1440,
    height: 960,
    alt: {
      fr: 'Plateau de musculation équipé de machines guidées et poids libres (visuel illustratif)',
      ar: 'فضاء تدريبي مجهز بالآلات والأوزان الحرة (صورة توضيحية)',
      en: 'Training floor equipped with strength machines and free weights (illustrative visual)',
    },
    caption: {
      fr: 'Plateau complet multi-zones',
      ar: 'مساحة تدريب متعددة المناطق',
      en: 'Multi-zone training floor',
    },
    source: 'Unsplash',
    author: 'Danielle Cerullo (Unsplash)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
  },
  {
    id: 'salle-spacious-floor',
    category: 'salle',
    path: '/assets/images/salle/temporary/salle-spacious-floor.webp',
    mobilePath: '/assets/images/salle/temporary/salle-spacious-floor-sm.webp',
    width: 1440,
    height: 961,
    alt: {
      fr: 'Grand espace fitness lumineux avec équipements cardio et renforcement (visuel illustratif)',
      ar: 'قاعة لياقة واسعة مجهزة بآلات الكارديو والتقوية (صورة توضيحية)',
      en: 'Spacious fitness club interior with cardio and strength machines (illustrative visual)',
    },
    caption: {
      fr: 'Espaces ouverts et circulation fluide',
      ar: 'فضاء واسع ومريح للتدريب',
      en: 'Open floor layout',
    },
    source: 'Pexels',
    author: 'Pexels Contributor (#7031706)',
    license: 'Pexels License',
    status: 'TEMPORARY',
  },

  // MUSCULATION
  {
    id: 'muscu-dumbbell-rack',
    category: 'musculation',
    path: '/assets/images/musculation/temporary/muscu-dumbbell-rack.webp',
    mobilePath: '/assets/images/musculation/temporary/muscu-dumbbell-rack-sm.webp',
    width: 1440,
    height: 2160,
    alt: {
      fr: 'Rangée d’haltères professionnels alignés dans une zone de musculation (visuel illustratif)',
      ar: 'صف من الأثقال اليدوية الاحترافية (صورة توضيحية)',
      en: 'Row of professional dumbbells in strength training zone (illustrative visual)',
    },
    caption: {
      fr: 'Zone charges libres & haltères',
      ar: 'منطقة الأوزان الحرة والدمبلز',
      en: 'Free weights & dumbbell rack',
    },
    source: 'Unsplash',
    author: 'Unsplash Photographer (photo-1576678927)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
  },
  {
    id: 'muscu-barbell-lift',
    category: 'musculation',
    path: '/assets/images/musculation/temporary/muscu-barbell-lift.webp',
    mobilePath: '/assets/images/musculation/temporary/muscu-barbell-lift-sm.webp',
    width: 1440,
    height: 962,
    alt: {
      fr: 'Athlète effectuant un mouvement de force avec barre olympique (visuel illustratif)',
      ar: 'رياضي يؤدي تمرين قوة بالبار الأولمبي (صورة توضيحية)',
      en: 'Athlete performing Olympic barbell clean lift (illustrative visual)',
    },
    caption: {
      fr: 'Force explosive & haltérophilie',
      ar: 'القوة الانفجارية ورفع الأثقال',
      en: 'Explosive strength & barbell work',
    },
    source: 'Pexels',
    author: 'Victor Freitas (Pexels #116078)',
    license: 'Pexels License',
    status: 'TEMPORARY',
  },
  {
    id: 'muscu-black-barbell',
    category: 'musculation',
    path: '/assets/images/musculation/temporary/muscu-black-barbell.webp',
    mobilePath: '/assets/images/musculation/temporary/muscu-black-barbell-sm.webp',
    width: 1440,
    height: 960,
    alt: {
      fr: 'Barre olympique chargée de disques noirs sur sol caoutchouté (visuel illustratif)',
      ar: 'بار أولمبي محمل بأقراص سوداء على أرضية مطاطية (صورة توضيحية)',
      en: 'Loaded black bumper plate barbell on gym floor (illustrative visual)',
    },
    caption: {
      fr: 'Plateforme deadlift & barres olympiques',
      ar: 'منصة الرفعة الميتة والبار الأولمبي',
      en: 'Deadlift & Olympic bar setup',
    },
    source: 'Pexels',
    author: 'Victor Freitas (Pexels #1092885)',
    license: 'Pexels License',
    status: 'TEMPORARY',
  },
  {
    id: 'muscu-barbell-rack',
    category: 'musculation',
    path: '/assets/images/musculation/temporary/muscu-barbell-rack.webp',
    mobilePath: '/assets/images/musculation/temporary/muscu-barbell-rack-sm.webp',
    width: 1440,
    height: 960,
    alt: {
      fr: 'Séance de musculation devant un rack rouge et noir (visuel illustratif)',
      ar: 'حصة كمال أجسام أمام جهاز السكوات (صورة توضيحية)',
      en: 'Strength training session at power rack (illustrative visual)',
    },
    caption: {
      fr: 'Racks de puissance & charges guidées',
      ar: 'أجهزة القوة والسكوات',
      en: 'Power racks & strength stations',
    },
    source: 'Pexels',
    author: 'Victor Freitas (Pexels #1480530)',
    license: 'Pexels License',
    status: 'TEMPORARY',
  },
  {
    id: 'muscu-dumbbells-zone',
    category: 'musculation',
    path: '/assets/images/musculation/temporary/muscu-dumbbells-zone.webp',
    mobilePath: '/assets/images/musculation/temporary/muscu-dumbbells-zone-sm.webp',
    width: 1440,
    height: 960,
    alt: {
      fr: 'Gros plan sur des disques et barres de musculation sombres (visuel illustratif)',
      ar: 'لقطة مقربة لأقراص وأوزان الحديد (صورة توضيحية)',
      en: 'Close-up of iron weight plates and barbell sleeve (illustrative visual)',
    },
    caption: {
      fr: 'Disques calibrés & charges lourdes',
      ar: 'أوزان احترافية للتدريب المكثف',
      en: 'Heavy plates & steel',
    },
    source: 'Unsplash',
    author: 'Unsplash Photographer (photo-1646492169)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
  },
  {
    id: 'muscu-plate-loading',
    category: 'musculation',
    path: '/assets/images/musculation/temporary/muscu-plate-loading.webp',
    mobilePath: '/assets/images/musculation/temporary/muscu-plate-loading-sm.webp',
    width: 1440,
    height: 2160,
    alt: {
      fr: 'Préparation de disques de musculation sur haltère en salle (visuel illustratif)',
      ar: 'تجهيز الأوزان قبل تمرين القوة (صورة توضيحية)',
      en: 'Loading weight plates onto dumbbell in dark gym (illustrative visual)',
    },
    caption: {
      fr: 'Précision & progression de charge',
      ar: 'دقة وتدرج في الأحمال',
      en: 'Progressive overload',
    },
    source: 'Pexels',
    author: 'Pexels Contributor (#4164761)',
    license: 'Pexels License',
    status: 'TEMPORARY',
  },

  // CARDIO
  {
    id: 'cardio-erg-machines',
    category: 'cardio',
    path: '/assets/images/cardio/temporary/cardio-erg-machines.webp',
    mobilePath: '/assets/images/cardio/temporary/cardio-erg-machines-sm.webp',
    width: 1440,
    height: 960,
    alt: {
      fr: 'Machines cardio ergomètres SkiErg et rameurs en salle sombre (visuel illustratif)',
      ar: 'أجهزة كارديو وتجديف عالية الأداء (صورة توضيحية)',
      en: 'Concept2 SkiErg and rowing cardio machines in industrial gym (illustrative visual)',
    },
    caption: {
      fr: 'Zone ergomètres & conditionnement métabolique',
      ar: 'منطقة أجهزة التجديف والتحمل',
      en: 'Ergometers & metabolic conditioning',
    },
    source: 'Pexels',
    author: 'Pexels Contributor (#9545914)',
    license: 'Pexels License',
    status: 'TEMPORARY',
  },
  {
    id: 'cardio-treadmill-sprint',
    category: 'cardio',
    path: '/assets/images/cardio/temporary/cardio-treadmill-sprint.webp',
    mobilePath: '/assets/images/cardio/temporary/cardio-treadmill-sprint-sm.webp',
    width: 1440,
    height: 2157,
    alt: {
      fr: 'Course rythmée sur tapis cardio en salle de sport (visuel illustratif)',
      ar: 'جري سريع على جهاز المشي في القاعة (صورة توضيحية)',
      en: 'High-pace treadmill running workout (illustrative visual)',
    },
    caption: {
      fr: 'Endurance & fractionné sur tapis',
      ar: 'التحمل والسرعة على جهاز المشي',
      en: 'Treadmill endurance & intervals',
    },
    source: 'Unsplash',
    author: 'Unsplash Contributor (photo-1648995361)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
  },
  {
    id: 'cardio-treadmill-endurance',
    category: 'cardio',
    path: '/assets/images/cardio/temporary/cardio-treadmill-endurance.webp',
    mobilePath: '/assets/images/cardio/temporary/cardio-treadmill-endurance-sm.webp',
    width: 1440,
    height: 960,
    alt: {
      fr: 'Entraînement cardio intensif sur machine elliptique ou tapis (visuel illustratif)',
      ar: 'تمرين كارديو لتحسين اللياقة القلبية (صورة توضيحية)',
      en: 'Focused cardio machine endurance training (illustrative visual)',
    },
    caption: {
      fr: 'Cardio training haute intensité',
      ar: 'تدريب الكارديو عالي الكثافة',
      en: 'High-intensity cardio training',
    },
    source: 'Unsplash',
    author: 'Unsplash Contributor (photo-1675026482)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
  },

  // BOXE
  {
    id: 'boxe-gloves-closeup',
    category: 'boxe',
    path: '/assets/images/boxe/temporary/boxe-gloves-closeup.webp',
    mobilePath: '/assets/images/boxe/temporary/boxe-gloves-closeup-sm.webp',
    width: 1440,
    height: 2160,
    alt: {
      fr: 'Gros plan cinématographique sur des gants de boxe noirs (visuel illustratif)',
      ar: 'لقطة مقربة لقفازات ملاكمة سوداء احترافية (صورة توضيحية)',
      en: 'Close-up of black leather boxing gloves (illustrative visual)',
    },
    caption: {
      fr: 'L’esprit du noble art',
      ar: 'روح فن الملاكمة',
      en: 'The spirit of boxing',
    },
    source: 'Unsplash',
    author: 'Bogdan Yukhymchuk (Unsplash)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
  },
  {
    id: 'boxe-heavy-bag-dark',
    category: 'boxe',
    path: '/assets/images/boxe/temporary/boxe-heavy-bag-dark.webp',
    mobilePath: '/assets/images/boxe/temporary/boxe-heavy-bag-dark-sm.webp',
    width: 1440,
    height: 2160,
    alt: {
      fr: 'Sac de frappe noir suspendu dans une salle de boxe tamisée (visuel illustratif)',
      ar: 'كيس ملاكمة أسود معلق في قاعة تدريب داكنة (صورة توضيحية)',
      en: 'Black heavy punching bag hanging in moody boxing gym (illustrative visual)',
    },
    caption: {
      fr: 'Zone sacs de frappe lourds',
      ar: 'منطقة أكياس الملاكمة الثقيلة',
      en: 'Heavy punching bag area',
    },
    source: 'Unsplash',
    author: 'Mathias Reding (Unsplash)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
  },
  {
    id: 'boxe-bag-training',
    category: 'boxe',
    path: '/assets/images/boxe/temporary/boxe-bag-training.webp',
    mobilePath: '/assets/images/boxe/temporary/boxe-bag-training-sm.webp',
    width: 1440,
    height: 1503,
    alt: {
      fr: 'Travail explosif au sac de frappe en clair-obscur (visuel illustratif)',
      ar: 'تمرين ضرب قوي على كيس الملاكمة (صورة توضيحية)',
      en: 'Explosive boxing punch on heavy bag in dramatic lighting (illustrative visual)',
    },
    caption: {
      fr: 'Puissance, vitesse et précision',
      ar: 'القوة والسرعة والدقة',
      en: 'Power, speed & precision',
    },
    source: 'Unsplash',
    author: 'Pete Alexopoulos (Unsplash)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
  },
  {
    id: 'boxe-hanging-bag-soft',
    category: 'boxe',
    path: '/assets/images/boxe/temporary/boxe-hanging-bag-soft.webp',
    mobilePath: '/assets/images/boxe/temporary/boxe-hanging-bag-soft-sm.webp',
    width: 1440,
    height: 960,
    alt: {
      fr: 'Salle de boxe équipée de sacs de frappe et tatamis de combat (visuel illustratif)',
      ar: 'قاعة ملاكمة مجهزة بأكياس اللكم وبساط القتال (صورة توضيحية)',
      en: 'Boxing training hall with suspended heavy bags and combat mats (illustrative visual)',
    },
    caption: {
      fr: 'Salle de combat & tatamis',
      ar: 'فضاء الملاكمة والقتال',
      en: 'Combat studio & mats',
    },
    source: 'Pexels',
    author: 'Pexels Contributor (#5750886)',
    license: 'Pexels License',
    status: 'TEMPORARY',
  },
  {
    id: 'boxe-ring-match',
    category: 'boxe',
    path: '/assets/images/boxe/temporary/boxe-ring-match.webp',
    mobilePath: '/assets/images/boxe/temporary/boxe-ring-match-sm.webp',
    width: 1440,
    height: 960,
    alt: {
      fr: 'Échange technique sur ring de boxe avec casques de protection (visuel illustratif)',
      ar: 'حصة سبارينغ ملاكمة على الحلبة مع خوذات حماية (صورة توضيحية)',
      en: 'Technical boxing sparring inside ring with protective headgear (illustrative visual)',
    },
    caption: {
      fr: 'Sparring encadré & technique de ring',
      ar: 'سبارينغ مؤطر وتقنيات الحلبة',
      en: 'Supervised sparring & ring craft',
    },
    source: 'Pexels',
    author: 'Pexels Contributor (#31403621)',
    license: 'Pexels License',
    status: 'TEMPORARY',
  },
  {
    id: 'boxe-bag-coaching',
    category: 'boxe',
    path: '/assets/images/boxe/temporary/boxe-bag-coaching.webp',
    mobilePath: '/assets/images/boxe/temporary/boxe-bag-coaching-sm.webp',
    width: 1440,
    height: 960,
    alt: {
      fr: 'Séance de boxe encadrée au sac de frappe (visuel illustratif)',
      ar: 'تدريب ملاكمة بإشراف مدرب على الكيس (صورة توضيحية)',
      en: 'Guided heavy bag boxing coaching session (illustrative visual)',
    },
    caption: {
      fr: 'Accompagnement technique boxe',
      ar: 'مرافقة تقنية في الملاكمة',
      en: 'Guided boxing technique',
    },
    source: 'Pexels',
    author: 'Pexels Contributor (#7991616)',
    license: 'Pexels License',
    status: 'TEMPORARY',
  },

  // SPORTS DE COMBAT
  {
    id: 'combat-high-kick',
    category: 'sports-combat',
    path: '/assets/images/sports-combat/temporary/combat-high-kick.webp',
    mobilePath: '/assets/images/sports-combat/temporary/combat-high-kick-sm.webp',
    width: 1440,
    height: 962,
    alt: {
      fr: 'Coup de pied haut en kickboxing dans une salle sombre éclairée (visuel illustratif)',
      ar: 'ركلة عالية في الكيك بوكسينغ داخل قاعة قتال (صورة توضيحية)',
      en: 'Kickboxer executing high kick inside dark combat ring (illustrative visual)',
    },
    caption: {
      fr: 'Kickboxing & Muay Thai — explosivité',
      ar: 'كيك بوكسينغ — قوة ومرونة',
      en: 'Kickboxing — speed & explosiveness',
    },
    source: 'Pexels',
    author: 'cottonbro studio (Pexels #4761788)',
    license: 'Pexels License',
    status: 'TEMPORARY',
  },
  {
    id: 'combat-kickboxing-pad',
    category: 'sports-combat',
    path: '/assets/images/sports-combat/temporary/combat-kickboxing-pad.webp',
    mobilePath: '/assets/images/sports-combat/temporary/combat-kickboxing-pad-sm.webp',
    width: 1440,
    height: 2160,
    alt: {
      fr: 'Travail de frappe pieds-poings sur paos en kickboxing (visuel illustratif)',
      ar: 'تدريب ركلات قوية على الوسائد في الكيك بوكسينغ (صورة توضيحية)',
      en: 'Kickboxing pad striking drill in dark studio (illustrative visual)',
    },
    caption: {
      fr: 'Travail aux paos & enchaînements',
      ar: 'تدريبات الوسائد والتركيبات القتالية',
      en: 'Pad work & striking combinations',
    },
    source: 'Pexels',
    author: 'Pexels Contributor (#13808098)',
    license: 'Pexels License',
    status: 'TEMPORARY',
  },
  {
    id: 'combat-mma-sparring',
    category: 'sports-combat',
    path: '/assets/images/sports-combat/temporary/combat-mma-sparring.webp',
    mobilePath: '/assets/images/sports-combat/temporary/combat-mma-sparring-sm.webp',
    width: 1440,
    height: 960,
    alt: {
      fr: 'Entraînement de MMA et sports de combat en cage (visuel illustratif)',
      ar: 'تدريب الفنون القتالية المختلطة MMA داخل القفص (صورة توضيحية)',
      en: 'Mixed martial arts sparring training inside cage (illustrative visual)',
    },
    caption: {
      fr: 'MMA & combat complet',
      ar: 'الفنون القتالية المختلطة MMA',
      en: 'MMA & complete combat arts',
    },
    source: 'Pexels',
    author: 'Pexels Contributor (#5616798)',
    license: 'Pexels License',
    status: 'TEMPORARY',
  },
  {
    id: 'combat-heavy-kick',
    category: 'sports-combat',
    path: '/assets/images/sports-combat/temporary/combat-heavy-kick.webp',
    mobilePath: '/assets/images/sports-combat/temporary/combat-heavy-kick-sm.webp',
    width: 1440,
    height: 960,
    alt: {
      fr: 'Combattant frappant au sac lourd dans une lumière rasante (visuel illustratif)',
      ar: 'مقاتل يتدرب على الكيس الثقيل بتركيز عالٍ (صورة توضيحية)',
      en: 'Fighter striking heavy bag in golden rim lighting (illustrative visual)',
    },
    caption: {
      fr: 'Discipline & mental de combattant',
      ar: 'الانضباط وروح المقاتل',
      en: 'Fighter discipline & mindset',
    },
    source: 'Unsplash',
    author: 'i yunmai (Unsplash)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
  },
  {
    id: 'combat-martial-salute',
    category: 'sports-combat',
    path: '/assets/images/sports-combat/temporary/combat-martial-salute.webp',
    mobilePath: '/assets/images/sports-combat/temporary/combat-martial-salute-sm.webp',
    width: 1440,
    height: 2160,
    alt: {
      fr: 'Salut martial symbolisant respect et maîtrise dans les arts de combat (visuel illustratif)',
      ar: 'تحية قتالية تعبر عن الاحترام والانضباط (صورة توضيحية)',
      en: 'Martial arts salute symbolizing respect and mastery (illustrative visual)',
    },
    caption: {
      fr: 'Respect, maîtrise & valeurs martiales',
      ar: 'الاحترام والانضباط والقيم القتالية',
      en: 'Respect & martial values',
    },
    source: 'Pexels',
    author: 'Pexels Contributor (#7045434)',
    license: 'Pexels License',
    status: 'TEMPORARY',
  },

  // FITNESS
  {
    id: 'fitness-functional-training',
    category: 'fitness',
    path: '/assets/images/fitness/temporary/fitness-functional-training.webp',
    mobilePath: '/assets/images/fitness/temporary/fitness-functional-training-sm.webp',
    width: 1440,
    height: 960,
    alt: {
      fr: 'Entraînement fonctionnel et renforcement musculaire à la barre (visuel illustratif)',
      ar: 'تدريب وظيفي وتقوية شاملة للجسم (صورة توضيحية)',
      en: 'Functional fitness barbell strength workout (illustrative visual)',
    },
    caption: {
      fr: 'Cross-training & fitness fonctionnel',
      ar: 'اللياقة الوظيفية والتدريب الشامل',
      en: 'Functional fitness & cross-training',
    },
    source: 'Unsplash',
    author: 'Victor Freitas (Unsplash)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
  },
  {
    id: 'fitness-hiit-conditioning',
    category: 'fitness',
    path: '/assets/images/fitness/temporary/fitness-hiit-conditioning.webp',
    mobilePath: '/assets/images/fitness/temporary/fitness-hiit-conditioning-sm.webp',
    width: 1440,
    height: 960,
    alt: {
      fr: 'Coaching personnalisé et circuit HIIT au sol (visuel illustratif)',
      ar: 'تدريب شخصي وحصة لياقة مكثفة (صورة توضيحية)',
      en: 'Personal coaching and HIIT floor conditioning drill (illustrative visual)',
    },
    caption: {
      fr: 'Coaching & séances encadrées',
      ar: 'التدريب الشخصي والمرافقة',
      en: 'Personal coaching & conditioning',
    },
    source: 'Unsplash',
    author: 'Bruce Mars (Unsplash)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
  },
  {
    id: 'fitness-athletic-bars',
    category: 'fitness',
    path: '/assets/images/fitness/temporary/fitness-athletic-bars.webp',
    mobilePath: '/assets/images/fitness/temporary/fitness-athletic-bars-sm.webp',
    width: 1440,
    height: 2160,
    alt: {
      fr: 'Préparation athlétique en noir et blanc dans un espace de musculation (visuel illustratif)',
      ar: 'إعداد بدني وتركيز رياضي بالأسود والأبيض (صورة توضيحية)',
      en: 'Monochrome athletic conditioning silhouette in gym (illustrative visual)',
    },
    caption: {
      fr: 'Conditionnement athlétique pur',
      ar: 'الإعداد البدني الصافي',
      en: 'Pure athletic conditioning',
    },
    source: 'Unsplash',
    author: 'Edgar Chaparro (Unsplash)',
    license: 'Unsplash License',
    status: 'TEMPORARY',
  },
  {
    id: 'fitness-strength-focus',
    category: 'fitness',
    path: '/assets/images/fitness/temporary/fitness-strength-focus.webp',
    mobilePath: '/assets/images/fitness/temporary/fitness-strength-focus-sm.webp',
    width: 1440,
    height: 2160,
    alt: {
      fr: 'Concentration pendant une séance de renforcement et fitness (visuel illustratif)',
      ar: 'تركيز عالٍ أثناء حصة تقوية عضلية ولياقة (صورة توضيحية)',
      en: 'Focused fitness strength training workout (illustrative visual)',
    },
    caption: {
      fr: 'Détermination & régularité',
      ar: 'العزيمة والاستمرارية',
      en: 'Focus & consistency',
    },
    source: 'Pexels',
    author: 'Pexels Contributor (#6550861)',
    license: 'Pexels License',
    status: 'TEMPORARY',
  },
];

export const MEDIA_BY_ID: ReadonlyMap<string, MediaAsset> = new Map(
  MEDIA_ASSETS.map((item) => [item.id, item]),
);

export function getMediaById(id: string): MediaAsset {
  return MEDIA_BY_ID.get(id) ?? MEDIA_ASSETS[0];
}

export function getMediaByCategory(category: MediaCategory): MediaAsset[] {
  return MEDIA_ASSETS.filter((item) => item.category === category);
}

export function hasTemporaryMedia(): boolean {
  return MEDIA_ASSETS.some((item) => item.status === 'TEMPORARY');
}
