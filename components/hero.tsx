"use client";

import { useRef, useEffect, useState } from "react";
import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { HeroRole } from "@/lib/hero-roles";
import {
  nextRole,
  ROLE_GRADIENTS,
  ROLE_LABELS,
} from "@/lib/hero-roles";

const CYCLE_MS = 5000;
const DELETE_MS = 55;
const TYPE_MS = 85;

type Phase = "idle" | "deleting" | "typing";

type EntranceDelays = {
  avatar: number;
  headline: number;
  subtext: number;
  button: number;
};

export function Hero({
  role,
  onRoleChange,
  reduceMotion,
  entranceDelays,
}: {
  role: HeroRole;
  onRoleChange: React.Dispatch<React.SetStateAction<HeroRole>>;
  reduceMotion: boolean;
  entranceDelays?: EntranceDelays;
}) {
  const [displayedText, setDisplayedText] = useState(() => ROLE_LABELS[role]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [targetRole, setTargetRole] = useState<HeroRole | null>(null);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const resumeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Keep displayed text in sync with role when idle (e.g. initial load)
  useEffect(() => {
    if (phase === "idle") setDisplayedText(ROLE_LABELS[role]);
  }, [role, phase]);

  // Typewriter: delete phase (only update displayedText in setState)
  useEffect(() => {
    if (phase !== "deleting" || !targetRole) return;
    const id = setInterval(() => {
      setDisplayedText((prev) => (prev.length <= 1 ? "" : prev.slice(0, -1)));
    }, DELETE_MS);
    return () => clearInterval(id);
  }, [phase, targetRole]);

  // When delete completes (empty string), switch to typing phase
  useEffect(() => {
    if (phase !== "deleting" || !targetRole) return;
    if (displayedText !== "") return;
    setPhase("typing");
  }, [phase, targetRole, displayedText]);

  // Typewriter: typing phase (only update local state in setState; parent update in effect below)
  useEffect(() => {
    if (phase !== "typing" || !targetRole) return;
    const full = ROLE_LABELS[targetRole];
    const id = setInterval(() => {
      setDisplayedText((prev) => {
        if (prev.length >= full.length) return full;
        return full.slice(0, prev.length + 1);
      });
    }, TYPE_MS);
    return () => clearInterval(id);
  }, [phase, targetRole]);

  // When typing completes, update parent and reset phase (must not run inside setState updater)
  useEffect(() => {
    if (phase !== "typing" || !targetRole) return;
    if (displayedText !== ROLE_LABELS[targetRole]) return;
    onRoleChange(targetRole);
    setPhase("idle");
    setTargetRole(null);
  }, [phase, targetRole, displayedText, onRoleChange]);

  const startTransition = () => {
    if (reduceMotion) {
      onRoleChange((prev) => nextRole(prev));
      return;
    }
    if (phase !== "idle") return;
    const next = nextRole(role);
    setTargetRole(next);
    setPhase("deleting");
  };

  const startTransitionRef = useRef(startTransition);
  startTransitionRef.current = startTransition;

  useEffect(() => {
    if (reduceMotion) return;
    intervalRef.current = setInterval(() => startTransitionRef.current(), CYCLE_MS);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    };
  }, [reduceMotion]);

  const handleRoleMouseEnter = () => {
    if (reduceMotion) return;
    startTransition();
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
  };

  const handleRoleMouseLeave = () => {
    if (reduceMotion) return;
    if (resumeTimeoutRef.current) clearTimeout(resumeTimeoutRef.current);
    resumeTimeoutRef.current = setTimeout(() => {
      resumeTimeoutRef.current = null;
      intervalRef.current = setInterval(startTransition, CYCLE_MS);
    }, CYCLE_MS);
  };

  const delay = (key: keyof EntranceDelays) =>
    entranceDelays ? { animationDelay: `${entranceDelays[key]}ms` } : undefined;
  const entranceClass = entranceDelays
    ? "animate-page-entrance opacity-0"
    : undefined;

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <div className="flex flex-col gap-6">
        <div
          className={`flex justify-start ${entranceClass ?? ""}`}
          style={delay?.("avatar")}
        >
          <div
            className="shrink-0 rounded-full p-[2px] w-[calc(7rem+4px)] h-[calc(7rem+4px)]"
            style={{
              background:
                "conic-gradient(from 0deg, #ff6b35, #ff8fab, #e040fb, #7c4dff, #ff6b35)",
            }}
          >
            <div className="rounded-full overflow-hidden size-28 bg-background">
              <Avatar className="size-28">
                <AvatarImage
                  src="/profile.png"
                  alt="Tawanda"
                  className="object-cover object-[center_32%]"
                />
                <AvatarFallback>TM</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
        <h1
          className={`text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl ${entranceClass ?? ""}`}
          style={delay?.("headline")}
        >
          Hi 👋, I'm Tawanda -{" "}
          <span
            className="group relative inline-block"
            onMouseEnter={handleRoleMouseEnter}
            onMouseLeave={handleRoleMouseLeave}
          >
            {(phase === "typing" && targetRole === "creator") || role === "creator"
              ? "Content "
              : "Product "}
            <span
              role="text"
              aria-live="polite"
              className="hero-role-gradient-text inline-block transition-[background-image] duration-[250ms]"
              style={{
                backgroundImage: ROLE_GRADIENTS[phase === "typing" && targetRole ? targetRole : role],
                backgroundSize: "100% 100%",
              }}
            >
              {displayedText}
            </span>
            <span
              className="hero-role-cursor text-foreground"
              aria-hidden
            />
          </span>
        </h1>
        <p
          className={`max-w-2xl text-lg text-muted-foreground ${entranceClass ?? ""}`}
          style={delay?.("subtext")}
        >
          I design and build software with the same mindset I bring to the
          trails — looking for flow, learning through movement, and caring
          deeply about the systems that make everything work.
        </p>
        <div
          className={`flex flex-wrap gap-3 ${entranceClass ?? ""}`}
          style={delay?.("button")}
        >
          <Button
            asChild
            size="lg"
            className="rounded-full border-0 bg-gradient-to-r from-[#ff6b35] via-[#ff8fab] to-[#e040fb] text-white shadow-none transition-all duration-200 hover:rounded-lg hover:shadow-[0_0_25px_rgba(255,107,53,0.5),0_0_50px_rgba(224,64,251,0.35)] hover:brightness-110"
          >
            <Link
              href="https://www.linkedin.com/in/tawanda-mutambwe-3a0263115/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Let's chat
              <ArrowRightIcon className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
