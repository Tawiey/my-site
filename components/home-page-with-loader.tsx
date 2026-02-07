"use client";

import { useState, useCallback, useEffect } from "react";
import { Hero } from "@/components/hero";
import { LoadingScreen } from "@/components/loading-screen";
import { LocationTime } from "@/components/location-time";
import { ParticleBackgroundDynamic } from "@/components/particle-background-dynamic";
import { SiteHeader } from "@/components/site-header";
import type { HeroRole } from "@/lib/hero-roles";
import { SITE_SECTIONS } from "@/lib/site-ia";

const ENTRANCE_DELAYS = {
  header: 0,
  avatar: 80,
  headline: 160,
  subtext: 240,
  button: 320,
} as const;

export function HomePageWithLoader() {
  const [loaded, setLoaded] = useState(false);
  const [role, setRole] = useState<HeroRole>("designer");
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const handler = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  if (!loaded) {
    return <LoadingScreen onComplete={handleLoadComplete} />;
  }

  return (
    <div className="relative min-h-screen bg-background">
      <ParticleBackgroundDynamic role={role} reduceMotion={reduceMotion} />
      <div className="relative z-10">
        <header
          className="animate-page-entrance opacity-0"
          style={{ animationDelay: `${ENTRANCE_DELAYS.header}ms` }}
        >
          <SiteHeader />
        </header>
        <main>
          <Hero
            role={role}
            onRoleChange={setRole}
            reduceMotion={reduceMotion}
            entranceDelays={{
              avatar: ENTRANCE_DELAYS.avatar,
              headline: ENTRANCE_DELAYS.headline,
              subtext: ENTRANCE_DELAYS.subtext,
              button: ENTRANCE_DELAYS.button,
            }}
          />
          {SITE_SECTIONS.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="mx-auto max-w-4xl px-6 py-16 scroll-mt-24"
            >
              <h2 className="text-2xl font-semibold text-foreground">
                {section.label}
              </h2>
              <p className="mt-2 text-muted-foreground">
                {section.label} section – content coming soon.
              </p>
            </section>
          ))}
          <div className="h-24" />
        </main>
        <LocationTime />
      </div>
    </div>
  );
}
