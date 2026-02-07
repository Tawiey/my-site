/**
 * Hero role cycling: Designer → Builder → Creator (TRA-27).
 */

export type HeroRole = "designer" | "builder" | "creator";

export const HERO_ROLES: HeroRole[] = ["designer", "builder", "creator"];

export const ROLE_LABELS: Record<HeroRole, string> = {
  designer: "Designer",
  builder: "Builder",
  creator: "Creator",
};

/** Next role in cycle order */
export function nextRole(current: HeroRole): HeroRole {
  const i = HERO_ROLES.indexOf(current);
  return HERO_ROLES[(i + 1) % HERO_ROLES.length];
}

/** Gradient for each role (synergy with button/avatar palette: oranges, pinks, magentas, blues) */
export const ROLE_GRADIENTS: Record<HeroRole, string> = {
  designer:
    "linear-gradient(to right, #ff6b35, #ff8fab, #e040fb)",
  builder:
    "linear-gradient(to right, #3b82f6, #818cf8, #c084fc)",
  creator:
    "linear-gradient(to right, #f97316, #fb7185, #ff8fab)",
};
