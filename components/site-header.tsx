"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { MenuIcon, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  getNavSections,
  getSectionHref,
} from "@/lib/site-ia";

const navLinkClass =
  "text-sm font-medium text-foreground transition-colors duration-200 hover:text-muted-foreground hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm";

const mobileNavLinkClass =
  "text-foreground text-xl font-medium lowercase transition-colors duration-200 hover:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm";

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const navSections = getNavSections();

  useEffect(() => {
    setMounted(true);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const mobileNavItems = [
    { href: "/", label: "home" },
    ...navSections.map((s) => ({ href: getSectionHref(s.id), label: s.label.toLowerCase() })),
    { href: "#about", label: "about" },
    { href: "/contact", label: "contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 flex w-full items-center justify-between border-b border-border/40 bg-background/95 px-6 py-4 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Link
          href="/"
          className="transition-opacity hover:opacity-80"
          aria-label="Home"
        >
          <Image
            src="/logo.png"
            alt="Tawanda"
            width={120}
            height={32}
            className="h-8 w-auto dark:invert"
          />
        </Link>
        <nav className="hidden md:flex items-center gap-6" aria-label="Main">
          {navSections.map((section) => (
            <Link
              key={section.id}
              href={getSectionHref(section.id)}
              className={navLinkClass}
            >
              {section.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          {/* Desktop: dropdown for About / Contact */}
          <div className="hidden md:block">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <MenuIcon className="size-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href="#about" className="transition-colors duration-200 hover:text-muted-foreground focus:text-muted-foreground">About</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/contact" className="transition-colors duration-200 hover:text-muted-foreground focus:text-muted-foreground">Contact</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          {/* Mobile: hamburger opens full-screen overlay */}
          <Button
            variant="ghost"
            size="icon"
            aria-label="Open menu"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(true)}
          >
            <MenuIcon className="size-4" />
          </Button>
        </div>
      </header>

      {/* Mobile full-screen nav overlay – portaled to body so it sits above all content */}
      {mounted &&
        mobileMenuOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] bg-white dark:bg-zinc-950 md:hidden"
            aria-label="Mobile menu"
          >
            <div className="flex h-full flex-col">
              <div className="flex flex-shrink-0 items-center justify-between border-b border-border/40 px-6 py-4">
                <Link
                  href="/"
                  className="transition-opacity hover:opacity-80"
                  aria-label="Home"
                  onClick={closeMobileMenu}
                >
                  <Image
                    src="/logo.png"
                    alt="Tawanda"
                    width={120}
                    height={32}
                    className="h-8 w-auto dark:invert"
                  />
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Close menu"
                  onClick={closeMobileMenu}
                  className="shrink-0"
                >
                  <X className="size-5" />
                </Button>
              </div>
              <div className="flex flex-1 flex-col justify-end pb-16 pl-6">
                <nav
                  className="flex flex-col gap-8 text-left"
                  aria-label="Mobile navigation"
                >
                  {mobileNavItems.map((item) => (
                    <Link
                      key={item.href + item.label}
                      href={item.href}
                      className={mobileNavLinkClass}
                      onClick={closeMobileMenu}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
