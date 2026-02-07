"use client";

import dynamic from "next/dynamic";
import type { HeroRole } from "@/lib/hero-roles";

const ParticleBackground = dynamic(
  () =>
    import("@/components/particle-background").then((m) => m.ParticleBackground),
  { ssr: false }
);

export function ParticleBackgroundDynamic({
  role,
  reduceMotion,
}: {
  role: HeroRole;
  reduceMotion: boolean;
}) {
  return (
    <ParticleBackground role={role} reduceMotion={reduceMotion} />
  );
}
