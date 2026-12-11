import type {
  ClubPillar,
  FaqItem,
  GalleryItem,
  HeroStat,
  NewsItem,
  Sponsor,
  TrainingGroup,
  Venue,
  VenueMapPoint,
} from "./club";

export interface CmsClubInfo {
  name: string;
  city: string;
  province: string;
  season: string;
  email: string;
  phoneDisplay: string;
  whatsappNumber: string;
  instagramHandle: string;
  instagramUrl: string;
  logoImageUrl?: string;
  heroImageUrl: string;
  clubImageUrl: string;
}

export interface CmsHeroContent {
  titleMain: string;
  titleHighlight: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface CmsAboutContent {
  badge: string;
  headingStart: string;
  headingHighlight: string;
  description: string;
  photoLabel: string;
  photoCaption: string;
  values: string[];
}

export interface CmsSectionCopy {
  groupsBadge: string;
  groupsTitle: string;
  groupsDescription: string;
  venuesBadge: string;
  venuesTitle: string;
  venuesDescription: string;
  newsBadge: string;
  newsTitle: string;
  newsDescription: string;
  galleryBadge: string;
  galleryTitle: string;
  galleryDescription: string;
  contactBadge: string;
  contactTitle: string;
  contactDescription: string;
  faqBadge: string;
  faqTitle: string;
  footerDescription: string;
}

export interface CmsData {
  clubInfo: CmsClubInfo;
  hero: CmsHeroContent;
  heroStats: HeroStat[];
  about: CmsAboutContent;
  pillars: ClubPillar[];
  sectionCopy: CmsSectionCopy;
  groups: TrainingGroup[];
  venues: Venue[];
  venueMapPoints: VenueMapPoint[];
  news: NewsItem[];
  gallery: GalleryItem[];
  faqs: FaqItem[];
  sponsors: Sponsor[];
  updatedAt?: string;
}

export type StorageBackend = "supabase" | "vercel-kv" | "vercel-blob" | "local-json";

export interface DevRequestItem {
  id: string;
  instruction: string;
  selector: string;
  elementTag: string;
  elementText: string;
  component: string;
  coordinates: { x: number; y: number };
  viewport: {
    width: number;
    height: number;
    device: "mobile" | "tablet" | "desktop";
  };
  pagePath: string;
  createdAt: string;
}
