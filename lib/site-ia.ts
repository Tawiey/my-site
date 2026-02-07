/**
 * Site information architecture – top-level sections.
 * Used for navigation and section structure (TRA-24, TRA-26).
 */

export type SiteSection = {
  id: string;
  label: string;
  /** If true, section is optional and can be hidden from nav until content exists */
  optional?: boolean;
};

export const SITE_SECTIONS: SiteSection[] = [
  { id: "work", label: "Work" },
  { id: "build", label: "Build" },
  { id: "trail", label: "Trail" },
  { id: "now", label: "Now", optional: true },
];

/** Section IDs that should appear in the main nav (excludes optional when desired) */
export function getNavSections(includeOptional = true): SiteSection[] {
  return includeOptional
    ? SITE_SECTIONS
    : SITE_SECTIONS.filter((s) => !s.optional);
}

export function getSectionHref(id: string): string {
  return `#${id}`;
}
