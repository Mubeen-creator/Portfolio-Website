import type {
  MediaAspect,
  ProjectCategory,
  WorkFilterKey,
} from "@/types/project";

export interface NavItem {
  label: string;
  to: "/" | "/work" | "/services" | "/about" | "/contact";
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface CategoryDefinition {
  key: WorkFilterKey;
  label: string;
  /** Maps this filter tab to matching ProjectCategory values. */
  matches: ProjectCategory[];
}

export interface ShowreelConfig {
  title: string;
  /** Future YouTube ID or direct MP4/WebM URL. Leave empty/placeholder to show hero frames. */
  youtubeId?: string;
  videoUrl?: string;
  poster?: string;
  aspect: MediaAspect;
  duration: string;
}

export interface PersonalInfo {
  fullName: string;
  brandMark: string;
  title: string;
  shortBio: string;
  introHeadline: string;
  introBody: string;
  yearsExperience: number;
  yearsLabel: string;
  industryFocus: string;
  industrySummary: string;
  /** Set when a real professional portrait photograph is ready. */
  portraitUrl?: string;
  portraitAlt: string;
  email: string;
  inquiryEndpoint: string;
  availabilityLabel: string;
  availabilityDetail: string;
  responseNote: string;
  socialLinks: SocialLink[];
}

export interface SiteConfig {
  brandName: string;
  tagline: string;
  mainNav: NavItem[];
  footerNav: NavItem[];
  categories: CategoryDefinition[];
  showreel: ShowreelConfig;
  defaultTheme: "dark" | "light";
}
