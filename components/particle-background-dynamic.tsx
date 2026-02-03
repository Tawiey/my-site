"use client";

import dynamic from "next/dynamic";

const ParticleBackground = dynamic(
  () =>
    import("@/components/particle-background").then((m) => m.ParticleBackground),
  { ssr: false }
);

export function ParticleBackgroundDynamic() {
  return <ParticleBackground />;
}
