import { useMatches } from "@tanstack/react-router";
import { empty, frame } from "./content";
import type { SyntheticEvent } from "react";

export function usePageResult() {
  return useMatches({
    select: (matches) => {
      const data = matches.at(-1)?.loaderData;
      return data && typeof data === "object" && "website" in data
        ? data.website
        : undefined;
    },
  });
}
export function useWebsite() {
  return usePageResult() ?? empty;
}
export function fallbackImage(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.getAttribute("src") !== frame) img.src = frame;
}
