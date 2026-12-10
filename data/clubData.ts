import type {
  ClubPillar,
  FaqItem,
  GroupCategoryId,
  HeroStat,
  NavLink,
  NewsItem,
  PlayerLevel,
  Sponsor,
  TrainingGroup,
  Venue,
} from "@/types/club";

export const CLUB_INFO = {
  name: "Just_Badminton",
  city: "Vitoria-Gasteiz",
  province: "Álava",
  season: "2026/2027",
  email: "info@justbadminton.es",
  phoneDisplay: "+34 612 345 678",
  whatsappNumber: "34612345678",
  instagramHandle: "@just_badminton",
  instagramUrl: "https://instagram.com/just_badminton",
  heroImageUrl:
    "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1800&q=85",
  clubImageUrl:
    "https://images.unsplash.com/photo-1599474924187-334a4ae5bd3c?auto=format&fit=crop&w=1200&q=80",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "El Club", href: "#el-club" },
  { label: "Grupos y Horarios", href: "#grupos" },
  { label: "Instalaciones", href: "#instalaciones" },
  { label: "Competición", href: "#competicion" },
  { label: "Contacto", href: "#contacto" },
];

export const HERO_STATS: HeroStat[] = [
  {
    value: "+100",
    label: "Jugadores en pista",
    icon: "users",
  },
  {
    value: "Desde 6 años",
    label: "Todas las edades",
    icon: "calendar",
  },
  {
    value: "Regional y Nacional",
    label: "Competición TTR y FVB",
    icon: "trophy",
  },
  {
    value: "Titulados",
    label: "Entrenadores certificados",
    icon: "award",
  },
];

export const CLUB_VALUES = [
  "Inclusión y cercanía",
  "Mejora técnica continua",
  "Ambiente familiar",
  "Rigor competitivo",
];

export const CLUB_PILLARS: ClubPillar[] = [
  {
    id: "escuela-base",
    title: "Escuela Base y Cantera",
    subtitle: "Iniciación de 6 a 11 años",
    description:
      "Aprendizaje lúdico orientado al desarrollo motriz, coordinación ojo-mano y valores deportivos desde el primer día en pista.",
    highlights: [
      "Metodología adaptada por edades",
      "Material de iniciación disponible",
      "Juegos técnicos y respeto en pista",
    ],
    icon: "sprout",
    accent: "emerald",
  },
  {
    id: "tecnificacion",
    title: "Tecnificación y Competición",
    subtitle: "Sub13 a Absoluto Federado",
    description:
      "Planificación estructurada de técnica de golpeo, desplazamientos, táctica de individuales y dobles y preparación física específica.",
    highlights: [
      "Circuitos territoriales y vascos (FVB)",
      "Torneos Nacionales TTR y FESBA",
      "Seguimiento técnico individualizado",
    ],
    icon: "zap",
    accent: "lime",
  },
  {
    id: "social-adultos",
    title: "Bádminton Social y Adultos",
    subtitle: "Fitness, técnica y juego libre",
    description:
      "Sesiones dinámicas para adultos que buscan empezar desde cero o perfeccionar su juego en un ambiente activo y sin presión competitiva.",
    highlights: [
      "Alta quema calórica y bajo impacto",
      "Partidos rotativos por niveles",
      "Comunidad abierta todo el año",
    ],
    icon: "heart",
    accent: "sky",
  },
];

export const GROUP_TABS: { id: GroupCategoryId; label: string }[] = [
  { id: "all", label: "Todos los grupos" },
  { id: "peque", label: "Peque-Bádminton" },
  { id: "junior", label: "Tecnificación Junior" },
  { id: "absoluto", label: "Absoluto Federado" },
  { id: "adultos", label: "Adultos Ocio" },
];

export const TRAINING_GROUPS: TrainingGroup[] = [
  {
    id: "peque",
    tabLabel: "Peque-Bádminton",
    name: "Peque-Bádminton / Iniciación",
    ageRange: "6 – 11 años",
    levelTag: "Iniciación y Cantera",
    days: "Martes y Jueves",
    schedule: "17:00 – 18:00",
    venue: "Centros Cívicos (Zabalgana / Lakua / Salburua)",
    focus:
      "Desplazamientos básicos, empuñaduras, coordinación y disfrute del bádminton mediante dinámicas y mini-partidos.",
    highlights: [
      "Grupos reducidos por edad",
      "Préstamo de raqueta en inicio",
      "Encuentros escolares de Álava",
    ],
    monthlyPrice: "32 €",
    annualNote: "Matrícula anual 25 € · Seguro deportivo escolar incluido",
  },
  {
    id: "junior",
    tabLabel: "Tecnificación Junior",
    name: "Tecnificación Junior / Cadete-Sub19",
    ageRange: "12 – 18 años",
    levelTag: "Desarrollo y Competición",
    days: "Lunes, Miércoles y Viernes",
    schedule: "18:00 – 19:30",
    venue: "Polideportivo Aranalde",
    focus:
      "Consolidación técnica de todos los golpes, táctica en pista completa, dobles y preparación para circuito autonómico y TTR.",
    highlights: [
      "3 sesiones semanales de 90 min",
      "Volante de pluma en fase competitiva",
      "Acompañamiento técnico en torneos",
    ],
    monthlyPrice: "45 €",
    annualNote: "Matrícula anual 30 € · Opción licencia federativa FVB/FESBA",
    featured: true,
  },
  {
    id: "absoluto",
    tabLabel: "Absoluto Federado",
    name: "Absoluto / Competición Federada",
    ageRange: "+18 años / Nivel Avanzado",
    levelTag: "Alto Rendimiento Club",
    days: "Martes y Jueves",
    schedule: "20:00 – 22:00",
    extraNote: "+ sesiones físicas y sparring",
    venue: "Polideportivo Aranalde",
    focus:
      "Entrenamiento exigente con multipunto, sistemas tácticos de competición, prevención de lesiones y preparación de liga y TTR.",
    highlights: [
      "Sesiones de 2 horas con volante de pluma",
      "Plan de preparación física complementaria",
      "Participación en rankings FVB y FESBA",
    ],
    monthlyPrice: "50 €",
    annualNote: "Matrícula anual 35 € · Licencia federativa obligatoria",
    featured: true,
  },
  {
    id: "adultos",
    tabLabel: "Adultos Ocio",
    name: "Adultos Iniciación / Ocio",
    ageRange: "+18 años",
    levelTag: "Social y Mejora Técnica",
    days: "Lunes y Miércoles",
    schedule: "20:00 – 21:30",
    venue: "Centros Cívicos (Zabalgana / Salburua)",
    focus:
      "Aprende la técnica correcta desde cero o mejora tus partidos en un entorno cercano, dinámico y pensado para desconectar.",
    highlights: [
      "No se requiere experiencia previa",
      "45 min técnica + 45 min partidos",
      "Torneos internos y quedadas del club",
    ],
    monthlyPrice: "38 €",
    annualNote: "Matrícula anual 25 € · Licencia federativa opcional",
  },
];

export const VENUES: Venue[] = [
  {
    id: "aranalde",
    name: "Polideportivo Aranalde",
    badge: "Sede Principal y Competición",
    address: "Calle Andalucía, 27, 01003 Vitoria-Gasteiz, Álava",
    district: "Zona Arana / Este",
    description:
      "Nuestra pista de referencia para los entrenamientos de tecnificación, competición federada y torneos territoriales. Espacio amplio con excelente altura libre e iluminación deportiva.",
    courtsInfo: "6 pistas reglamentarias BWF",
    amenities: [
      "Pistas reglamentarias indoor",
      "Grada para público y familias",
      "Vestuarios completos y taquillas",
      "Fácil acceso en transporte urbano y bici",
    ],
    groupsHosted: "Tecnificación Junior y Absoluto Federado",
    imageUrl:
      "https://images.unsplash.com/photo-1626721105368-a69248e93b32?auto=format&fit=crop&w=1200&q=80",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Polideportivo+Aranalde+Vitoria-Gasteiz",
    embedQuery: "Polideportivo+Aranalde,+Vitoria-Gasteiz",
  },
  {
    id: "centros-civicos",
    name: "Centros Cívicos de Vitoria-Gasteiz",
    badge: "Escuela Base e Iniciación",
    address: "Red Municipal: Zabalgana, Lakua y Salburua · Vitoria-Gasteiz",
    district: "Zabalgana · Lakua · Salburua",
    description:
      "Acercamos el bádminton a los barrios de Vitoria-Gasteiz aprovechando las modernas canchas municipales para facilitar la conciliación familiar en escuela base y adultos.",
    courtsInfo: "4 a 6 pistas por centro",
    amenities: [
      "Canchas polideportivas cubiertas",
      "Entorno seguro y familiar",
      "Vestuarios y acceso sin barreras",
      "Aparcamiento cercano y bidegorri",
    ],
    groupsHosted: "Peque-Bádminton y Adultos Iniciación / Ocio",
    imageUrl:
      "https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?auto=format&fit=crop&w=1200&q=80",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Centro+Civico+Zabalgana+Vitoria-Gasteiz",
    embedQuery: "Centro+Civico+Zabalgana,+Vitoria-Gasteiz",
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "ttr-vitoria",
    category: "Competición",
    date: "Noviembre 2026",
    title: "Gran papel de Just_Badminton en el TTR de Vitoria-Gasteiz",
    excerpt:
      "Nuestros jugadores Sub17 y Absoluto sumaron 4 podios en individuales y dobles mixtos en una jornada vibrante ante clubes de toda la zona norte.",
    tag: "Circuito TTR · 4 Podios",
    imageUrl:
      "https://images.unsplash.com/photo-1708312604109-16c0be9326cd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "inscripciones-2026-2027",
    category: "Club",
    date: "Temporada 2026/2027",
    title: "Apertura de inscripciones temporada 2026/2027",
    excerpt:
      "Ya está abierto el plazo para renovar plaza o solicitar una clase de prueba gratuita en escuela base, tecnificación junior y grupos de adultos.",
    tag: "Plazas Abiertas",
    imageUrl:
      "https://images.unsplash.com/photo-1617696618050-b0fef0c666af?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: "puertas-abiertas",
    category: "Evento Social",
    date: "Próxima cita",
    title: "Jornada de puertas abiertas y torneo social interno",
    excerpt:
      "Ven con amigos o familia a probar el bádminton en pista cubierta, conocer a los entrenadores y disfrutar de partidos exprés por parejas.",
    tag: "Acceso Gratuito",
    imageUrl:
      "https://images.unsplash.com/photo-1776999035766-9c2b5cddf613?auto=format&fit=crop&w=1200&q=80",
  },
];

export const FEDERATION_AFFILIATIONS = [
  {
    code: "FVB",
    name: "Federación Vasca y Alavesa de Bádminton",
    description: "Club afiliado en competiciones territoriales de Álava y Campeonatos de Euskadi.",
  },
  {
    code: "FESBA",
    name: "Federación Española de Bádminton",
    description: "Participación oficial en el Ranking Nacional y Torneos Territoriales Rankeables (TTR).",
  },
];

export const PLAYER_LEVELS: PlayerLevel[] = [
  "Nunca he jugado",
  "Nivel básico / aficionado",
  "Nivel intermedio",
  "Jugador federado",
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "raqueta",
    question: "¿Necesito tener raqueta propia para empezar?",
    answer:
      "No es necesario. Durante las primeras semanas y en tu clase de prueba te prestamos raqueta y volantes sin coste. Cuando decidas comprar tu primera raqueta, nuestro equipo técnico te asesorará según tu edad, peso y estilo de juego para que aciertes a la primera.",
  },
  {
    id: "licencia",
    question: "¿Cómo funciona la licencia federativa?",
    answer:
      "La licencia federativa tramitada a través del club te da cobertura de seguro deportivo oficial y acceso a torneos territoriales (Álava / FVB) y nacionales (TTR / FESBA). Es obligatoria en el grupo Absoluto de Competición y opcional en Adultos Ocio; en la escuela escolar se gestiona a través de Deporte Escolar de Álava.",
  },
  {
    id: "prueba",
    question: "¿Puedo probar una clase antes de apuntarme?",
    answer:
      "Sí, totalmente gratis y sin compromiso. Solo tienes que rellenar el formulario de esta página o escribirnos por WhatsApp indicando tu edad y nivel aproximado; en menos de 24 horas te confirmaremos el día, horario y sede que mejor encaja contigo.",
  },
  {
    id: "calzado",
    question: "¿Qué calzado necesito para jugar en pista cubierta?",
    answer:
      "Para cuidar el parqué y el pavimento sintético de Aranalde y los Centros Cívicos es imprescindible llevar zapatillas deportivas limpias de uso exclusivamente indoor, preferiblemente con suela de goma non-marking (que no deja marcas negras) y buena sujeción lateral para los desplazamientos rápidos.",
  },
];

export const SPONSORS: Sponsor[] = [
  {
    id: "ayto-vitoria",
    name: "Ayuntamiento de Vitoria-Gasteiz",
    role: "Colaboración Instalaciones",
    shortCode: "VG",
  },
  {
    id: "dfa-alava",
    name: "Diputación Foral de Álava",
    role: "Deporte Escolar y Base",
    shortCode: "DFA",
  },
  {
    id: "fvb",
    name: "Federación Vasca de Bádminton",
    role: "Entidad Federativa",
    shortCode: "FVB",
  },
  {
    id: "fesba",
    name: "Federación Española de Bádminton",
    role: "Circuito Nacional TTR",
    shortCode: "FESBA",
  },
];
