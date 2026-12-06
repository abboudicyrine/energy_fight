import { LocalizedText } from './media.config';

export interface ActivityConfig {
  id: string;
  slug: string;
  category: 'strength' | 'combat' | 'cardio' | 'coaching';
  mediaId: string;
  icon: 'dumbbell' | 'flame' | 'heart-pulse' | 'swords' | 'zap' | 'shield' | 'user-check' | 'users';
  confirmed: boolean;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  highlights: {
    fr: string[];
    ar: string[];
    en: string[];
  };
  intensity: 'moderate' | 'high' | 'intense';
}

export interface EquipmentZoneConfig {
  id: string;
  mediaId: string;
  secondaryMediaId: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  equipmentList: {
    fr: string[];
    ar: string[];
    en: string[];
  };
}

export interface ProgramConfig {
  id: string;
  mediaId: string;
  badge: LocalizedText;
  title: LocalizedText;
  goal: LocalizedText;
  description: LocalizedText;
  focusAreas: {
    fr: string[];
    ar: string[];
    en: string[];
  };
}

export interface ScheduleSession {
  id: string;
  day: 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
  startTime: string;
  endTime: string;
  activityId: string;
  activityName: LocalizedText;
  coach?: string;
  level?: LocalizedText;
}

export interface CoachProfile {
  id: string;
  name: string;
  photoMediaId?: string;
  photoPath?: string;
  specialty: LocalizedText;
  bio: LocalizedText;
  instagram?: string;
  facebook?: string;
}

export interface PricingPlan {
  id: string;
  name: LocalizedText;
  duration: LocalizedText;
  priceTnd: number;
  featured?: boolean;
  promoLabel?: LocalizedText;
  benefits: {
    fr: string[];
    ar: string[];
    en: string[];
  };
}

export interface TestimonialItem {
  id: string;
  author: string;
  role?: LocalizedText;
  quote: LocalizedText;
  date?: string;
}

export interface NewsItem {
  id: string;
  date: string;
  category: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  mediaId: string;
  externalUrl?: string;
}

export interface OpeningHourRow {
  days: LocalizedText;
  hours: string;
}

export interface GymConfig {
  brand: {
    name: string;
    primaryWord: string;
    accentWord: string;
    logoType: 'TYPOGRAPHIC' | 'IMAGE';
    logoImagePath: string | null;
    siteUrl: string;
    demoVisualsNoticeEnabled: boolean;
  };
  location: {
    locality: string;
    region: string;
    country: string;
    countryCode: string;
    streetAddress: string | null;
    displayLocation: LocalizedText;
    mapsQuery: string;
    mapsDirectUrl: string;
  };
  contact: {
    phoneDisplay: string | null;
    phoneHref: string | null;
    whatsappNumber: string | null; // Format international sans +, ex: '216XXXXXXXX'
    email: string | null;
    openingHours: OpeningHourRow[];
  };
  socials: {
    instagramUrl: string;
    instagramHandle: string;
    facebookUrl: string | null;
    tiktokUrl: string | null;
    youtubeUrl: string | null;
  };
  activities: ActivityConfig[];
  equipmentZones: EquipmentZoneConfig[];
  programs: ProgramConfig[];
  schedule: ScheduleSession[];
  coaches: CoachProfile[];
  pricing: PricingPlan[];
  testimonials: TestimonialItem[];
  news: NewsItem[];
}

/**
 * ENERGY FIGHT — Configuration Commerciale Centralisée
 * -----------------------------------------------------------------------------
 * Modifiez uniquement ce fichier pour activer :
 * - le logo officiel (`logoType: 'IMAGE'`, `logoImagePath: '/assets/images/logo/logo.svg'`)
 * - le téléphone, WhatsApp, Facebook, adresse exacte et horaires
 * - les activités confirmées (`confirmed: true`)
 * - le planning, les tarifs en TND, les coachs, les avis et les actualités
 *
 * IMPORTANT : Aucune donnée commerciale non confirmée n'est inventée dans cette V1.
 */
export const GYM_CONFIG: GymConfig = {
  brand: {
    name: 'ENERGY FIGHT',
    primaryWord: 'ENERGY',
    accentWord: 'FIGHT',
    logoType: 'TYPOGRAPHIC',
    logoImagePath: null,
    siteUrl: 'https://energy-fight.vercel.app',
    demoVisualsNoticeEnabled: true,
  },
  location: {
    locality: 'El Mourouj 6',
    region: 'Ben Arous',
    country: 'Tunisie',
    countryCode: 'TN',
    streetAddress: null,
    displayLocation: {
      fr: 'El Mourouj 6, Ben Arous, Tunisie',
      ar: 'المروج 6، بن عروس، تونس',
      en: 'El Mourouj 6, Ben Arous, Tunisia',
    },
    mapsQuery: 'El Mourouj 6, Ben Arous, Tunisia',
    mapsDirectUrl: 'https://www.google.com/maps/search/?api=1&query=El+Mourouj+6,+Ben+Arous,+Tunisia',
  },
  contact: {
    phoneDisplay: null,
    phoneHref: null,
    whatsappNumber: null,
    email: null,
    openingHours: [],
  },
  socials: {
    instagramUrl: 'https://www.instagram.com/energyfight6/',
    instagramHandle: '@energyfight6',
    facebookUrl: null,
    tiktokUrl: null,
    youtubeUrl: null,
  },
  activities: [
    {
      id: 'musculation',
      slug: 'musculation',
      category: 'strength',
      mediaId: 'muscu-barbell-lift',
      icon: 'dumbbell',
      confirmed: false,
      title: {
        fr: 'Musculation',
        ar: 'كمال الأجسام',
        en: 'Strength & Bodybuilding',
      },
      shortDescription: {
        fr: 'Développe ta force brute, ton volume musculaire et ta posture grâce à un travail progressif sur charges libres et machines.',
        ar: 'طوّر قوتك البدنية وبنيتك العضلية عبر تمارين متدرجة بالأوزان الحرة والآلات.',
        en: 'Build raw strength, lean muscle, and athletic structure with progressive free-weight and machine training.',
      },
      fullDescription: {
        fr: 'Un entraînement structuré autour des mouvements fondamentaux et de l’isolation musculaire, adapté aux débutants comme aux pratiquants confirmés souhaitant repousser leurs limites en toute sécurité.',
        ar: 'تدريب متكامل يجمع بين الحركات الأساسية وتمارين العزل العضلي، مناسب للمبتدئين والمتقدمين لتحقيق تطور آمن ومستمر.',
        en: 'Structured training centered around compound movements and targeted hypertrophy work, designed for both beginners and experienced lifters looking to progress safely.',
      },
      highlights: {
        fr: ['Charges libres & barres olympiques', 'Hypertrophie & force', 'Progression structurée'],
        ar: ['أوزان حرة وبار أولمبي', 'تضخيم وقوة عضلية', 'تطور تدريجي آمن'],
        en: ['Free weights & Olympic bars', 'Hypertrophy & pure strength', 'Structured progression'],
      },
      intensity: 'high',
    },
    {
      id: 'boxe',
      slug: 'boxe',
      category: 'combat',
      mediaId: 'boxe-bag-training',
      icon: 'swords',
      confirmed: false,
      title: {
        fr: 'Boxe',
        ar: 'الملاكمة',
        en: 'Boxing',
      },
      shortDescription: {
        fr: 'Travail de garde, déplacements, vitesse de frappe et mental de combattant sur sacs lourds et exercices techniques.',
        ar: 'إتقان الوقفة والحركة وسرعة اللكم وبناء عقلية المقاتل عبر التدريب التقني وأكياس الملاكمة.',
        en: 'Master footwork, guard, punching speed, and fighter grit through heavy bag rounds and technical drills.',
      },
      fullDescription: {
        fr: 'Le noble art développe coordination, explosivité, souffle et confiance en soi. Chaque séance associe échauffement spécifique, technique de poings, travail au sac et renforcement du tronc.',
        ar: 'تجمع الملاكمة بين التناسق الحركي والقوة الانفجارية واللياقة القلبية والثقة بالنفس في حصص متوازنة وتقنية.',
        en: 'Boxing builds razor-sharp coordination, explosive speed, conditioning, and self-confidence through footwork drills, heavy bag combos, and core conditioning.',
      },
      highlights: {
        fr: ['Technique & déplacements', 'Travail au sac lourd', 'Cardio & mental'],
        ar: ['تقنيات وحركة الأقدام', 'تدريب على الكيس الثقيل', 'لياقة قلبية وعزيمة'],
        en: ['Footwork & striking mechanics', 'Heavy bag rounds', 'Conditioning & mindset'],
      },
      intensity: 'intense',
    },
    {
      id: 'kickboxing',
      slug: 'kickboxing',
      category: 'combat',
      mediaId: 'combat-high-kick',
      icon: 'flame',
      confirmed: false,
      title: {
        fr: 'Kickboxing',
        ar: 'الكيك بوكسينغ',
        en: 'Kickboxing',
      },
      shortDescription: {
        fr: 'Enchaînements pieds-poings dynamiques mêlant puissance, souplesse et haute dépense énergétique.',
        ar: 'تركيبات قتالية ديناميكية بالأيدي والأرجل تجمع بين القوة والمرونة وحرق السعرات.',
        en: 'Explosive hands-and-kicks striking combinations uniting power, mobility, and intense conditioning.',
      },
      fullDescription: {
        fr: 'Discipline complète de percussion associant techniques de poings et coups de pied. Idéale pour forger un physique athlétique, évacuer le stress et développer des réflexes affûtés.',
        ar: 'رياضة قتالية شاملة تجمع بين اللكم والركل لبناء جسم رياضي متناسق وتطوير سرعة رد الفعل وتفريغ الطاقة.',
        en: 'A complete stand-up striking discipline combining punches and kicks to forge an athletic physique, sharpen reflexes, and push stamina.',
      },
      highlights: {
        fr: ['Combinaisons pieds-poings', 'Travail aux paos & sacs', 'Explosivité & souplesse'],
        ar: ['تركيبات لكم وركل', 'تدريب على الوسائد والأكياس', 'سرعة ومرونة بدنية'],
        en: ['Punch & kick combinations', 'Pad work & bag drills', 'Explosiveness & flexibility'],
      },
      intensity: 'intense',
    },
    {
      id: 'sports-combat',
      slug: 'sports-combat',
      category: 'combat',
      mediaId: 'combat-mma-sparring',
      icon: 'shield',
      confirmed: false,
      title: {
        fr: 'Sports de Combat & MMA',
        ar: 'الفنون القتالية و MMA',
        en: 'Combat Sports & MMA',
      },
      shortDescription: {
        fr: 'Approche complète mêlant striking, maîtrise corporelle, discipline martiale et conditionnement de combat.',
        ar: 'تدريب قتالي شامل يجمع بين الضرب والسيطرة البدنية والانضباط والإعداد القتالي.',
        en: 'Complete combat conditioning uniting striking, body control, martial discipline, and fight-ready stamina.',
      },
      fullDescription: {
        fr: 'Pensée pour les passionnés d’arts martiaux et de disciplines de combat modernes, cette pratique met l’accent sur la rigueur technique, le respect des partenaires et la résilience physique.',
        ar: 'موجهة لعشاق الفنون القتالية الحديثة مع التركيز على الدقة التقنية واحترام الشريك والصلابة البدنية والذهنية.',
        en: 'Built for combat sports enthusiasts, emphasizing clean technique, partner respect, tactical awareness, and relentless conditioning.',
      },
      highlights: {
        fr: ['Discipline & respect martial', 'Conditionnement de combat', 'Maîtrise technique'],
        ar: ['انضباط وقيم قتالية', 'إعداد بدني قتالي', 'إتقان تقني متكامل'],
        en: ['Martial respect & discipline', 'Fight conditioning', 'All-round technical mastery'],
      },
      intensity: 'intense',
    },
    {
      id: 'fitness',
      slug: 'fitness',
      category: 'strength',
      mediaId: 'fitness-functional-training',
      icon: 'zap',
      confirmed: false,
      title: {
        fr: 'Fitness & Cross-Training',
        ar: 'اللياقة والتدريب الوظيفي',
        en: 'Fitness & Functional Training',
      },
      shortDescription: {
        fr: 'Circuits fonctionnels, renforcement global et gainage pour sculpter un corps tonique, mobile et résistant.',
        ar: 'تمارين وظيفية وتقوية شاملة لبناء جسم متناسق ومرن وقوي.',
        en: 'Functional circuits, total-body strength, and core stability to forge an agile, resilient physique.',
      },
      fullDescription: {
        fr: 'Des séances variées et rythmées combinant mouvements polyarticulaires, renforcement musculaire et travail métabolique pour progresser sur l’ensemble des qualités physiques.',
        ar: 'حصص متنوعة ومنظمة تجمع بين التمارين الحركية وتقوية العضلات والجهد القلبي لتحسين اللياقة الشاملة.',
        en: 'Dynamic sessions blending functional movement patterns, strength drills, and metabolic conditioning for all-around athleticism.',
      },
      highlights: {
        fr: ['Renforcement complet', 'Mobilité & gainage', 'Format dynamique'],
        ar: ['تقوية شاملة للجسم', 'مرونة وثبات عضلي', 'إيقاع تدريبي محفز'],
        en: ['Full-body toning', 'Mobility & core strength', 'High-energy format'],
      },
      intensity: 'high',
    },
    {
      id: 'cardio',
      slug: 'cardio',
      category: 'cardio',
      mediaId: 'cardio-erg-machines',
      icon: 'heart-pulse',
      confirmed: false,
      title: {
        fr: 'Cardio Training',
        ar: 'تدريب الكارديو',
        en: 'Cardio Training',
      },
      shortDescription: {
        fr: 'Développe ton endurance cardiovasculaire, brûle des calories efficacement et améliore ta récupération.',
        ar: 'عزّز قدرتك القلبية والتنفسية وحسّن التحمل وحرق السعرات بكفاءة عالية.',
        en: 'Elevate cardiovascular endurance, accelerate calorie burn, and improve athletic recovery.',
      },
      fullDescription: {
        fr: 'Travail d’endurance fondamentale ou intervalles à haute intensité (HIIT) pour augmenter la capacité respiratoire et soutenir vos objectifs de perte de poids ou de performance.',
        ar: 'تمارين تحمل متدرجة أو فترات عالية الكثافة لتحسين النفس ودعم أهداف إنقاص الوزن أو الأداء الرياضي.',
        en: 'Steady-state endurance and HIIT interval protocols engineered to expand lung capacity and support weight-loss or fight-conditioning goals.',
      },
      highlights: {
        fr: ['Endurance & souffle', 'Fractionné HIIT', 'Perte de masse grasse'],
        ar: ['قوة التحمل والتنفس', 'تدريب متقطع HIIT', 'حرق الدهون بفعالية'],
        en: ['Stamina & aerobic engine', 'HIIT intervals', 'Fat-burn conditioning'],
      },
      intensity: 'moderate',
    },
    {
      id: 'coaching',
      slug: 'coaching-personnalise',
      category: 'coaching',
      mediaId: 'fitness-hiit-conditioning',
      icon: 'user-check',
      confirmed: false,
      title: {
        fr: 'Coaching Personnalisé',
        ar: 'التدريب الشخصي',
        en: 'Personal Coaching',
      },
      shortDescription: {
        fr: 'Un suivi individuel calibré selon ton niveau, ton rythme et tes objectifs de transformation ou de performance.',
        ar: 'مرافقة فردية مخصصة حسب مستواك وإيقاعك وأهدافك الرياضية.',
        en: 'One-on-one athletic guidance tailored to your level, schedule, and transformation goals.',
      },
      fullDescription: {
        fr: 'Correction posturale, planification sur mesure et motivation constante pour accélérer vos résultats tout en pratiquant dans les meilleures conditions.',
        ar: 'تصحيح الحركات وبناء برنامج تدريبي مخصص مع متابعة مستمرة لتحقيق نتائج واضحة بأمان.',
        en: 'Technique refinement, customized training blocks, and dedicated accountability to accelerate results safely.',
      },
      highlights: {
        fr: ['Plan adapté à tes objectifs', 'Correction technique', 'Suivi régulier'],
        ar: ['برنامج مخصص لأهدافك', 'تصحيح تقني دقيق', 'متابعة منتظمة'],
        en: ['Goal-tailored programming', 'Form & technique focus', 'Consistent accountability'],
      },
      intensity: 'high',
    },
    {
      id: 'cours-collectifs',
      slug: 'cours-collectifs',
      category: 'coaching',
      mediaId: 'boxe-bag-coaching',
      icon: 'users',
      confirmed: false,
      title: {
        fr: 'Cours Collectifs',
        ar: 'الحصص الجماعية',
        en: 'Group Classes',
      },
      shortDescription: {
        fr: 'L’énergie du groupe pour te dépasser à chaque séance dans une ambiance soudée et stimulante.',
        ar: 'طاقة المجموعة وروح التحدي لتجاوز حدودك في كل حصة تدريبية.',
        en: 'Harness group energy and team drive to push past your limits every single session.',
      },
      fullDescription: {
        fr: 'Partagez l’effort avec la communauté Energy Fight à travers des séances collectives dynamiques conçues pour entretenir la motivation semaine après semaine.',
        ar: 'شارك الحماس مع مجتمع Energy Fight في حصص جماعية محفزة تحافظ على شغفك واستمراريتك.',
        en: 'Train alongside the Energy Fight community in high-energy group workouts built to keep motivation high week after week.',
      },
      highlights: {
        fr: ['Énergie communautaire', 'Séances rythmées', 'Tous niveaux bienvenus'],
        ar: ['طاقة جماعية محفزة', 'حصص متنوعة ومنظمة', 'مناسبة لمختلف المستويات'],
        en: ['Community drive', 'Structured group energy', 'All fitness levels welcome'],
      },
      intensity: 'high',
    },
  ],
  equipmentZones: [
    {
      id: 'zone-strength',
      mediaId: 'muscu-dumbbell-rack',
      secondaryMediaId: 'muscu-black-barbell',
      title: {
        fr: 'Zone Force & Charges Libres',
        ar: 'منطقة القوة والأوزان الحرة',
        en: 'Strength & Free-Weights Zone',
      },
      subtitle: {
        fr: 'Espace Musculation',
        ar: 'فضاء كمال الأجسام',
        en: 'Iron & Hypertrophy',
      },
      description: {
        fr: 'Un espace dédié au développement musculaire réunissant barres olympiques, haltères, racks et bancs pour travailler chaque groupe musculaire avec intensité.',
        ar: 'فضاء مخصص لتطوير القوة والكتلة العضلية يضم الأوزان الحرة والبار الأولمبي وأجهزة التقوية.',
        en: 'A dedicated strength environment combining Olympic bars, dumbbells, power racks, and benches to train every muscle group with precision.',
      },
      equipmentList: {
        fr: ['Barres olympiques & disques', 'Haltères progressifs', 'Racks de squat & bancs', 'Postes de tirage & charges guidées'],
        ar: ['بار أولمبي وأقراص أوزان', 'أثقال يدوية متدرجة', 'أجهزة سكوات ومقاعد', 'محطات سحب وأجهزة موجهة'],
        en: ['Olympic barbells & bumper plates', 'Progressive dumbbell racks', 'Squat racks & adjustable benches', 'Cable & guided strength stations'],
      },
    },
    {
      id: 'zone-combat',
      mediaId: 'boxe-hanging-bag-soft',
      secondaryMediaId: 'boxe-gloves-closeup',
      title: {
        fr: 'Zone Combat & Sacs de Frappe',
        ar: 'منطقة القتال وأكياس الملاكمة',
        en: 'Combat & Heavy Bag Arena',
      },
      subtitle: {
        fr: 'Espace Fight',
        ar: 'فضاء الرياضات القتالية',
        en: 'Striking & Fight Zone',
      },
      description: {
        fr: 'Un espace conçu pour la boxe, le kickboxing et le conditionnement de combat : sacs lourds, zones de frappe et surfaces adaptées aux déplacements.',
        ar: 'مساحة مهيأة للملاكمة والكيك بوكسينغ والتدريب القتالي مع أكياس ثقيلة وأرضيات مناسبة للحركة.',
        en: 'Purpose-built space for boxing, kickboxing, and combat drills featuring heavy bags, striking lanes, and dedicated movement flooring.',
      },
      equipmentList: {
        fr: ['Sacs de frappe lourds', 'Sol technique & tatamis', 'Travail aux paos & gants', 'Espace shadowboxing & sparring'],
        ar: ['أكياس لكم ثقيلة', 'أرضية قتال وبساط تقني', 'وسائد تدريب وقفازات', 'مساحة للتمارين التقنية والسبارينغ'],
        en: ['Heavy punching bags', 'Combat mats & flooring', 'Pad work & glove drills', 'Shadowboxing & sparring lanes'],
      },
    },
    {
      id: 'zone-cardio',
      mediaId: 'cardio-erg-machines',
      secondaryMediaId: 'cardio-treadmill-endurance',
      title: {
        fr: 'Zone Cardio & Endurance',
        ar: 'منطقة الكارديو والتحمل',
        en: 'Cardio & Endurance Zone',
      },
      subtitle: {
        fr: 'Conditionnement Métabolique',
        ar: 'اللياقة القلبية',
        en: 'Metabolic Engine',
      },
      description: {
        fr: 'Une zone conçue pour développer le souffle, soutenir la perte de poids et préparer l’endurance nécessaire aux entraînements les plus exigeants.',
        ar: 'منطقة مخصصة لتحسين النفس والقدرة القلبية وحرق السعرات ودعم الأداء في التمارين المكثفة.',
        en: 'Designed to build your aerobic engine, support fat loss, and deliver the stamina required for demanding training rounds.',
      },
      equipmentList: {
        fr: ['Tapis de course & marche inclinée', 'Ergomètres & rameurs', 'Zones d’intervalles HIIT', 'Échauffement & récupération active'],
        ar: ['أجهزة مشي وجري', 'أجهزة تجديف وكارديو', 'مساحات تدريب متقطع HIIT', 'إحماء واستشفاء نشط'],
        en: ['Treadmills & incline sessions', 'Rowers & ergometers', 'HIIT conditioning setups', 'Warm-up & active recovery'],
      },
    },
    {
      id: 'zone-functional',
      mediaId: 'salle-modern-mirrors',
      secondaryMediaId: 'fitness-athletic-bars',
      title: {
        fr: 'Zone Fonctionnelle & Renforcement',
        ar: 'منطقة التدريب الوظيفي',
        en: 'Functional & Conditioning Floor',
      },
      subtitle: {
        fr: 'Mobilité & Performance',
        ar: 'الحركة والأداء',
        en: 'Athletic Conditioning',
      },
      description: {
        fr: 'Un espace polyvalent dédié aux circuits athlétiques, au gainage, à la mobilité articulaire et à la préparation physique générale.',
        ar: 'مساحة متعددة الاستخدامات للتمارين الحركية وتقوية الجذع والمرونة والإعداد البدني العام.',
        en: 'A versatile open floor for athletic circuits, core training, joint mobility, and complete physical conditioning.',
      },
      equipmentList: {
        fr: ['Espace poids du corps & gainage', 'Circuits métaboliques', 'Travail de mobilité & explosivité', 'Ambiance sombre & concentrée'],
        ar: ['مساحة تمارين وزن الجسم', 'دوائر لياقة عالية الكثافة', 'مرونة وقوة انفجارية', 'أجواء تدريبية مركزة'],
        en: ['Bodyweight & core space', 'Metabolic circuit lanes', 'Mobility & explosiveness work', 'Focused dark-studio atmosphere'],
      },
    },
  ],
  programs: [
    {
      id: 'prog-combat',
      mediaId: 'combat-heavy-kick',
      badge: { fr: 'Combat & Explosivité', ar: 'قتال وقوة انفجارية', en: 'Combat & Power' },
      title: { fr: 'Parcours Fight & Striking', ar: 'برنامج المقاتل والضرب', en: 'Fight & Striking Track' },
      goal: { fr: 'Technique, réflexes & condition physique', ar: 'تقنية ورد فعل ولياقة قتالية', en: 'Technique, reflexes & fight engine' },
      description: {
        fr: 'Conçu pour développer la précision des frappes, la résistance à l’effort et la maîtrise mentale sur plusieurs rounds.',
        ar: 'مصمم لتطوير دقة الضربات وقوة التحمل والصلابة الذهنية عبر الجولات التدريبية.',
        en: 'Engineered to sharpen striking precision, round-by-round endurance, and mental composure.',
      },
      focusAreas: {
        fr: ['Garde & déplacements', 'Frappes au sac & paos', 'Conditionnement cardiovasculaire'],
        ar: ['الوقفة وحركة الأقدام', 'ضرب الكيس والوسائد', 'إعداد قلبي عالي المستوى'],
        en: ['Footwork & guard mechanics', 'Heavy bag & pad rounds', 'High-output conditioning'],
      },
    },
    {
      id: 'prog-strength',
      mediaId: 'muscu-dumbbells-zone',
      badge: { fr: 'Force & Volume', ar: 'قوة وبناء عضلي', en: 'Strength & Size' },
      title: { fr: 'Parcours Force & Hypertrophie', ar: 'برنامج القوة والتضخيم', en: 'Strength & Hypertrophy Track' },
      goal: { fr: 'Masse musculaire & puissance', ar: 'كتلة عضلية وقوة بدنية', en: 'Lean muscle & raw strength' },
      description: {
        fr: 'Un cadre progressif orienté sur la maîtrise des charges, l’équilibre musculaire et la constance semaine après semaine.',
        ar: 'إطار تدريبي متدرج يركز على التحكم في الأوزان والتوازن العضلي والاستمرارية.',
        en: 'A progressive blueprint built around clean lifting technique, balanced development, and consistent overload.',
      },
      focusAreas: {
        fr: ['Mouvements polyarticulaires', 'Progression de charge maîtrisée', 'Renforcement postural'],
        ar: ['التمارين المركبة الأساسية', 'تدرج مدروس في الأوزان', 'تقوية القوام والظهر'],
        en: ['Compound strength lifts', 'Controlled overload', 'Postural resilience'],
      },
    },
    {
      id: 'prog-transform',
      mediaId: 'cardio-treadmill-sprint',
      badge: { fr: 'Transformation', ar: 'تغيير بدني', en: 'Transformation' },
      title: { fr: 'Parcours Remise en Forme & Énergie', ar: 'برنامج اللياقة وتجديد الطاقة', en: 'Fitness & Energy Reset' },
      goal: { fr: 'Tonus, endurance & vitalité', ar: 'رشاقة وتحمل وحيوية', en: 'Tone, stamina & vitality' },
      description: {
        fr: 'L’équilibre idéal entre renforcement musculaire et cardio pour retrouver un corps actif, tonique et plein d’énergie au quotidien.',
        ar: 'توازن مثالي بين التقوية العضلية والكارديو لاستعادة النشاط والرشاقة والطاقة اليومية.',
        en: 'The ideal blend of strength and cardio conditioning to build an active, toned, energized body.',
      },
      focusAreas: {
        fr: ['Circuits brûle-calories', 'Renforcement doux à intense', 'Progression à ton rythme'],
        ar: ['دوائر حرق السعرات', 'تقوية متدرجة وآمنة', 'تقدم حسب إيقاعك الخاص'],
        en: ['Fat-burning circuits', 'Scalable strength work', 'Pace adapted to your level'],
      },
    },
  ],
  // Données commerciales non encore fournies par le propriétaire :
  // Laisser vide pour respecter strictement la règle "aucune donnée inventée".
  schedule: [],
  coaches: [],
  pricing: [],
  testimonials: [],
  news: [],
};
