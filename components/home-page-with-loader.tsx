"use client";

import { useState, useCallback } from "react";
import { Hero } from "@/components/hero";
import { LoadingScreen } from "@/components/loading-screen";
import { LocationTime } from "@/components/location-time";
import { ParticleBackgroundDynamic } from "@/components/particle-background-dynamic";
import { SiteHeader } from "@/components/site-header";

const ENTRANCE_DELAYS = {
  header: 0,
  avatar: 80,
  headline: 160,
  subtext: 240,
  button: 320,
} as const;

export function HomePageWithLoader() {
  const [loaded, setLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  if (!loaded) {
    return <LoadingScreen onComplete={handleLoadComplete} />;
  }

  return (
    <div className="relative min-h-screen bg-background">
      <ParticleBackgroundDynamic />
      <div className="relative z-10">
        <header
          className="animate-page-entrance opacity-0"
          style={{ animationDelay: `${ENTRANCE_DELAYS.header}ms` }}
        >
          <SiteHeader />
        </header>
        <main>
          <Hero
            entranceDelays={{
              avatar: ENTRANCE_DELAYS.avatar,
              headline: ENTRANCE_DELAYS.headline,
              subtext: ENTRANCE_DELAYS.subtext,
              button: ENTRANCE_DELAYS.button,
            }}
          />
          <div className="h-24" />
        </main>
        <LocationTime />
      </div>
    </div>
  );
}
