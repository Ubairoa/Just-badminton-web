export interface NavLink {
  label: string;
  href: string;
}

export interface HeroStat {
  value: string;
  label: string;
  icon: "users" | "calendar" | "trophy" | "award";
}

export interface ClubPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  icon: "sprout" | "zap" | "heart";
  accent: "emerald" | "lime" | "sky";
}

export type GroupCategoryId = "all" | "peque" | "junior" | "absoluto" | "adultos";

export interface TrainingGroup {
  id: Exclude<GroupCategoryId, "all">;
  tabLabel: string;
  name: string;
  ageRange: string;
  levelTag: string;
  days: string;
  schedule: string;
  extraNote?: string;
  venue: string;
  focus: string;
  highlights: string[];
  monthlyPrice: string;
  annualNote: string;
  featured?: boolean;
}

export interface Venue {
  id: string;
  name: string;
  badge: string;
  address: string;
  district: string;
  description: string;
  courtsInfo: string;
  amenities: string[];
  groupsHosted: string;
  imageUrl: string;
  mapsUrl: string;
  embedQuery: string;
}

export interface NewsItem {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  tag: string;
  imageUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Sponsor {
  id: string;
  name: string;
  role: string;
  shortCode: string;
}

export type PlayerLevel =
  | "Nunca he jugado"
  | "Nivel básico / aficionado"
  | "Nivel intermedio"
  | "Jugador federado";

export interface TrialFormData {
  fullName: string;
  birthYearOrAge: string;
  phone: string;
  email: string;
  level: PlayerLevel | "";
  groupId: string;
  message: string;
}
