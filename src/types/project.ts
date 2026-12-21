/**
 * Portfolio project model.
 * Structured to map 1:1 onto a future backend database/API document.
 * UI components consume this shape only — swap the repository source later
 * without changing visual components.
 */
export type ProjectCategory =
  | "DTC Ads"
  | "AI UGC"
  | "AI Storytelling"
  | "AI Commercials"
  | "AI Animation"
  | "AI Song Ads"
  | "AI VSLs";

export type WorkFilterKey =
  | "ALL"
  | "DTC_ADS"
  | "AI_UGC"
  | "AI_STORYTELLING"
  | "AI_COMMERCIALS"
  | "AI_ANIMATION"
  | "AI_SONG_ADS"
  | "AI_VSLS";

export type ProjectMediaType = "video" | "image" | "ai-video" | "motion";

export type ProjectVideoType = "youtube" | "short-form" | "motion" | "image";

export type MediaAspect = "16/9" | "9/16" | "4/5" | "1/1";

export type PublicationStatus = "published" | "draft" | "archived";

export interface ProjectAdditionalMedia {
  id: string;
  url: string;
  alt: string;
  caption?: string;
  aspect: MediaAspect;
  type: "image" | "video";
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  brand?: string;
  category: ProjectCategory;
  /** Optional array of additional categories for multi-category filtering. */
  categories?: ProjectCategory[];
  /** Optional finer classification shown as supporting metadata. */
  subcategory?: string;
  mediaType?: ProjectMediaType;
  videoType?: ProjectVideoType;
  /** YouTube video ID when hosted on YouTube (never a local MP4). */
  youtubeId: string;
  /** Optional direct video URL (MP4/WebM) for future hosted video support. */
  videoUrl?: string;
  /** Optional short muted hover preview video URL. */
  previewVideoUrl?: string;
  /** Thumbnail / poster image URL. */
  thumbnail: string;
  thumbnailPosition?: string;
  aspect: MediaAspect;
  year: number;
  duration: string;
  tags: string[];
  tools?: string[];
  description?: string;
  /** Optional project detail sections (only rendered when populated). */
  role?: string;
  approach?: string;
  additionalMedia?: ProjectAdditionalMedia[];
  featured?: boolean;
  /** Controls sort order when fetched from a backend. */
  displayOrder?: number;
  /** Controls visibility when connected to a CMS/admin dashboard. */
  status?: PublicationStatus;
}

export function isPlaceholderVideoId(id: string | undefined): boolean {
  return !id || !/^[\w-]{11}$/.test(id) || /placeholder/i.test(id);
}

export function youtubeThumbnail(id: string): string {
  return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
}

export function youtubeEmbedUrl(
  id: string,
  options?: { autoplay?: boolean; muted?: boolean },
): string {
  const autoplay = options?.autoplay ? "1" : "0";
  const mute = options?.muted ? "1" : "0";
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=${autoplay}&mute=${mute}&rel=0&modestbranding=1&playsinline=1`;
}

export function validVideoUrl(url?: string) {
  if (!url || /placeholder/i.test(url)) return false;
  try {
    const parsed = new URL(url, "https://local.invalid");
    return (
      ["https:", "http:"].includes(parsed.protocol) &&
      /\.(mp4|webm)$/i.test(parsed.pathname)
    );
  } catch {
    return false;
  }
}
export function hasVideo(media: {
  youtubeId?: string;
  videoUrl?: string;
  videoType?: ProjectVideoType;
}) {
  return (
    media.videoType !== "image" &&
    (validVideoUrl(media.videoUrl) || !isPlaceholderVideoId(media.youtubeId))
  );
}
