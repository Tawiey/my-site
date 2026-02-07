"use client";

import { LocationTime } from "@/components/location-time";
import { SiteHeader } from "@/components/site-header";

export function PageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen bg-background">
      <header>
        <SiteHeader />
      </header>
      <main className="relative z-10">{children}</main>
      <LocationTime />
    </div>
  );
}
