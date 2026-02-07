"use client";

import { useEffect, useState } from "react";

const TIMEZONE = "Africa/Johannesburg";

function formatTime(date: Date): string {
  return new Intl.DateTimeFormat("en-ZA", {
    timeZone: TIMEZONE,
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);
}

export function LocationTime() {
  // Stable placeholders so server and client render the same initial markup (avoids hydration mismatch from Date).
  const [time, setTime] = useState("–");
  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    // #region agent log
    fetch('http://127.0.0.1:7242/ingest/fa138f9c-2d26-4651-995d-d39284511200',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'location-time.tsx:useEffect',message:'Mounted, starting interval',data:{hasWindow:typeof window!=='undefined'},timestamp:Date.now(),hypothesisId:'H4',runId:'post-fix'})}).catch(()=>{});
    // #endregion
    const tick = () => {
      const now = new Date();
      setTime(formatTime(now));
      setDateTime(now.toISOString());
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="fixed bottom-6 left-6 z-10 rounded-md border border-border/60 bg-background/80 px-4 py-3 font-mono text-sm backdrop-blur-sm text-left"
      aria-label="Based in Joburg, South Africa; local time"
    >
      <p className="text-xs text-muted-foreground">(Based in)</p>
      <div className="mt-0.5 flex items-center gap-3 justify-start">
        <span className="font-medium text-foreground">
          Joburg, South Africa
        </span>
        <span
          className="h-3 w-px shrink-0 bg-border"
          aria-hidden
        />
        <time dateTime={dateTime || undefined} className="tabular-nums text-foreground">
          {time}
        </time>
      </div>
    </div>
  );
}
