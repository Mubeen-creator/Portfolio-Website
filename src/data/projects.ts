import { listHomepageProjects, listFeaturedProjects } from "@/data/repository";

/**
 * Homepage project exports now source directly from the unified work project
 * records so featured projects always stay consistent across the site.
 */
export const projects = listHomepageProjects(6);
export const featuredProjects = listFeaturedProjects();
