import type { Project, WorkFilterKey } from "@/types/project";
import { workProjects, projectMatchesFilter, getWorkProject } from "@/data/work-projects";
import { services, type Service } from "@/data/services";
import { personalInfo, siteConfig } from "@/data/site";

/**
 * Data access layer separating UI components from data storage.
 * Swap these implementations with API/DB queries in the backend phase
 * without modifying presentation components.
 */

export function listPublishedProjects(): Project[] {
  return [...workProjects]
    .filter((p) => (p.status ?? "published") === "published")
    .sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
}

export function listFeaturedProjects(): Project[] {
  return listPublishedProjects().filter((p) => p.featured);
}

export function listHomepageProjects(limit = 6): Project[] {
  const all = listPublishedProjects();
  const featured = all.filter((p) => p.featured);
  const rest = all.filter((p) => !p.featured);
  return [...featured, ...rest].slice(0, limit);
}

export function filterProjects(filter: WorkFilterKey): Project[] {
  return listPublishedProjects().filter((p) => projectMatchesFilter(p, filter));
}

export function countProjectsByFilter(filter: WorkFilterKey): number {
  return filterProjects(filter).length;
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getWorkProject(slug);
}

export function getAdjacentProjects(slug: string): { prev: Project | null; next: Project | null } {
  const list = listPublishedProjects();
  const idx = list.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  const prev = idx > 0 ? (list[idx - 1] ?? null) : (list[list.length - 1] ?? null);
  const next = idx < list.length - 1 ? (list[idx + 1] ?? null) : (list[0] ?? null);
  return { prev: prev?.slug === slug ? null : prev, next: next?.slug === slug ? null : next };
}

export function getRelatedProjects(project: Project, limit = 3): Project[] {
  const others = listPublishedProjects().filter((p) => p.id !== project.id);
  const sameCategory = others.filter((p) => p.category === project.category);
  const fallback = others.filter((p) => p.category !== project.category);
  return [...sameCategory, ...fallback].slice(0, limit);
}

export function listServices(): Service[] {
  return [...services].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getPersonalInfo() {
  return personalInfo;
}

export function getSiteConfig() {
  return siteConfig;
}
