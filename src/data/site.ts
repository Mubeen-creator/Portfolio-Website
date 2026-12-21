import type { PersonalInfo, SiteConfig } from "@/types/site";

/**
 * Centralized site & personal configuration.
 * Update email, portrait, showreel, social links, navigation, and categories
 * here — every page and reusable component reads from this single source.
 */
export const personalInfo: PersonalInfo = {
  fullName: "Muhammad Mubeen",
  brandMark: "MUBEEN",
  title: "AI Creative Specialist & DTC Video Editor",
  shortBio:
    "AI Creative Specialist & DTC Video Editor — turning raw footage, UGC and AI production workflows into high-retention advertising creative.",
  introHeadline:
    "I'm Muhammad Mubeen, an AI Creative Specialist and DTC Video Editor with over three years of experience creating performance-driven advertisements through AI production, direct response editing and visual storytelling.",
  introBody:
    "My work ranges from realistic AI UGC and product demonstrations to cinematic mini-dramas, animated song ads and video sales letters. I use AI production workflows alongside traditional editing to turn creative briefs into finished advertisements for paid social platforms.",
  yearsExperience: 3,
  yearsLabel: "Years of experience",
  industryFocus: "Health & Wellness",
  industrySummary:
    "Most of my work has been with health, wellness and DTC ecommerce products.",
  // portraitUrl: "/path-to-portrait.jpg", // Add real portrait photograph here when available
  portraitAlt: "Portrait of Muhammad Mubeen",
  email: "",
  // Set only after the inquiry API is ready to accept JSON.
  inquiryEndpoint: "",
  availabilityLabel: "Available for select projects",
  availabilityDetail:
    "Available for select projects and long-term collaborations.",
  responseNote: "",
  // Only add verified, active profile URLs here. Empty links are never rendered.
  socialLinks: [],
};

export const siteConfig: SiteConfig = {
  brandName: "MUBEEN",
  tagline: "AI Advertising · DTC Video Editing · Creative Testing",
  mainNav: [
    { label: "Work", to: "/work" },
    { label: "Services", to: "/services" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ],
  footerNav: [
    { label: "Work", to: "/work" },
    { label: "Services", to: "/services" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ],
  categories: [
    { key: "ALL", label: "All Work", matches: [] },
    { key: "DTC_ADS", label: "DTC Ads", matches: ["DTC Ads"] },
    { key: "AI_UGC", label: "AI UGC", matches: ["AI UGC"] },
    {
      key: "AI_STORYTELLING",
      label: "AI Storytelling",
      matches: ["AI Storytelling"],
    },
    {
      key: "AI_COMMERCIALS",
      label: "AI Commercials",
      matches: ["AI Commercials"],
    },
    { key: "AI_ANIMATION", label: "AI Animation", matches: ["AI Animation"] },
    { key: "AI_SONG_ADS", label: "AI Song Ads", matches: ["AI Song Ads"] },
    { key: "AI_VSLS", label: "AI VSLs", matches: ["AI VSLs"] },
  ],
  showreel: {
    title: "Showreel",
    youtubeId: "PLACEHOLDER_SHOWREEL",
    aspect: "16/9",
    duration: "0:45",
  },
  defaultTheme: "dark",
};
