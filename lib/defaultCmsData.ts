import {
  CLUB_INFO,
  CLUB_PILLARS,
  CLUB_VALUES,
  FAQ_ITEMS,
  GALLERY_ITEMS,
  HERO_STATS,
  NEWS_ITEMS,
  SPONSORS,
  TRAINING_GROUPS,
  VENUE_MAP_POINTS,
  VENUES,
} from "@/data/clubData";
import type { CmsData } from "@/types/cms";

export function getDefaultCmsData(): CmsData {
  return {
    clubInfo: { ...CLUB_INFO },
    hero: {
      titleMain: "Más que un deporte.",
      titleHighlight: "Tu pista en Vitoria.",
      subtitle:
        "Club de Bádminton <strong>Just_Badminton</strong> — Formación, competición y pasión por el volante para todas las edades y niveles.",
      primaryCta: "Apúntate a una clase de prueba",
      secondaryCta: "Ver horarios y grupos",
    },
    heroStats: HERO_STATS.map((stat) => ({ ...stat })),
    about: {
      badge: "Sobre Just_Badminton",
      headingStart: "Rigor en la pista,",
      headingHighlight: "cercanía fuera de ella.",
      description:
        "Nacimos en Vitoria-Gasteiz con la convicción de que el bádminton es uno de los deportes más completos, rápidos y accesibles que existen. En <strong>Just_Badminton</strong> combinamos una escuela base cuidada al detalle, un bloque de tecnificación que compite a nivel autonómico y nacional, y una comunidad adulta abierta a cualquier persona con ganas de disfrutar del volante.",
      photoLabel: "Filosofía de pista",
      photoCaption: "Cada golpe cuenta, cada jugador importa",
      values: [...CLUB_VALUES],
    },
    pillars: CLUB_PILLARS.map((pillar) => ({
      ...pillar,
      highlights: [...pillar.highlights],
    })),
    sectionCopy: {
      groupsBadge: "Temporada 2026/2027",
      groupsTitle: "Grupos, niveles y horarios",
      groupsDescription:
        "Filtra por categoría para consultar días, franja horaria, sede de entrenamiento en Vitoria-Gasteiz y cuota orientativa.",
      venuesBadge: "Instalaciones en Vitoria-Gasteiz",
      venuesTitle: "Donde entrenamos y competimos",
      venuesDescription:
        "Pistas indoor reglamentarias en el Polideportivo Aranalde y en los Centros Cívicos de Ariznabarra y Salburua para entrenar cómodamente en Vitoria-Gasteiz.",
      newsBadge: "Actualidad y Competición",
      newsTitle: "Torneos, noticias y circuito federado",
      newsDescription:
        "Pulsa en cualquier noticia o evento para abrir la crónica completa en una pestaña nueva.",
      galleryBadge: "Galería del Club",
      galleryTitle: "Just_Badminton en acción",
      galleryDescription:
        "Entrenamientos, torneos y ambiente de pista en Vitoria-Gasteiz. Pulsa en cualquier fotografía para ampliarla.",
      contactBadge: "Clase de Prueba Gratuita",
      contactTitle: "Ven a probar a la pista sin compromiso",
      contactDescription:
        "Rellena el formulario y el equipo técnico de <strong>Just_Badminton</strong> te propondrá el mejor día y horario para tu primera sesión gratuita en Vitoria-Gasteiz.",
      faqBadge: "Preguntas Frecuentes",
      faqTitle: "Todo lo que necesitas saber antes de saltar a pista",
      footerDescription:
        "Club de bádminton en Vitoria-Gasteiz dedicado a la formación de base, tecnificación federada y bádminton social para todas las edades y niveles.",
    },
    groups: TRAINING_GROUPS.map((group) => ({
      ...group,
      highlights: [...group.highlights],
    })),
    venues: VENUES.map((venue) => ({
      ...venue,
      scheduleDetails: venue.scheduleDetails.map((d) => ({ ...d })),
      amenities: [...venue.amenities],
    })),
    venueMapPoints: VENUE_MAP_POINTS.map((point) => ({ ...point })),
    news: NEWS_ITEMS.map((item) => ({
      ...item,
      content: [...item.content],
      highlights: [...item.highlights],
    })),
    gallery: GALLERY_ITEMS.map((item) => ({ ...item })),
    faqs: FAQ_ITEMS.map((faq) => ({ ...faq })),
    sponsors: SPONSORS.map((sponsor) => ({ ...sponsor })),
  };
}

export function mergeWithDefaults(partial: Partial<CmsData> | null | undefined): CmsData {
  const defaults = getDefaultCmsData();
  if (!partial) return defaults;

  return {
    clubInfo: { ...defaults.clubInfo, ...(partial.clubInfo || {}) },
    hero: { ...defaults.hero, ...(partial.hero || {}) },
    heroStats: Array.isArray(partial.heroStats) ? partial.heroStats : defaults.heroStats,
    about: {
      ...defaults.about,
      ...(partial.about || {}),
      values: Array.isArray(partial.about?.values) ? partial.about.values : defaults.about.values,
    },
    pillars: Array.isArray(partial.pillars) ? partial.pillars : defaults.pillars,
    sectionCopy: { ...defaults.sectionCopy, ...(partial.sectionCopy || {}) },
    groups: Array.isArray(partial.groups) ? partial.groups : defaults.groups,
    venues: Array.isArray(partial.venues) ? partial.venues : defaults.venues,
    venueMapPoints: Array.isArray(partial.venueMapPoints)
      ? partial.venueMapPoints
      : defaults.venueMapPoints,
    news: Array.isArray(partial.news) ? partial.news : defaults.news,
    gallery: Array.isArray(partial.gallery) ? partial.gallery : defaults.gallery,
    faqs: Array.isArray(partial.faqs) ? partial.faqs : defaults.faqs,
    sponsors: Array.isArray(partial.sponsors) ? partial.sponsors : defaults.sponsors,
    updatedAt: partial.updatedAt,
  };
}
