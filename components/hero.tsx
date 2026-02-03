import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

type EntranceDelays = {
  avatar: number;
  headline: number;
  subtext: number;
  button: number;
};

export function Hero({
  entranceDelays,
}: {
  entranceDelays?: EntranceDelays;
}) {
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
          Hi 👋, I'm Tawanda - Product Designer in the fintech space
        </h1>
        <p
          className={`max-w-2xl text-lg text-muted-foreground ${entranceClass ?? ""}`}
          style={delay?.("subtext")}
        >
          I enjoy experimenting with new tools & AI to create delightful
          experiences for customers.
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
