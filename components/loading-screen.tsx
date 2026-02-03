"use client";

import { useEffect, useState } from "react";

const LOADING_DURATION_MS = 2000;

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let rafId: number;

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const tick = (now: number) => {
      const elapsed = now - start;
      const linear = Math.min(elapsed / LOADING_DURATION_MS, 1);
      const p = easeOutCubic(linear);
      setProgress(p);
      if (linear < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        onComplete();
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-background"
      aria-hidden
    >
      <div className="flex flex-1 items-center justify-center">
        <div className="w-full max-w-md px-8">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/10">
            <div
              className="relative h-full overflow-hidden rounded-full"
              style={{
                width: `${progress * 100}%`,
                background:
                  "linear-gradient(90deg, #ff6b35, #ff8fab, #e040fb, #7c4dff)",
                boxShadow:
                  "0 0 20px rgba(255, 107, 53, 0.4), 0 0 40px rgba(224, 64, 251, 0.2)",
              }}
            >
              <div
                className="animate-loading-shimmer absolute inset-0 w-1/2 shrink-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
