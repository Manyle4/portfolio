"use client";

import { useState, useEffect } from "react";
import { Menu, X, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems, personal } from "@/lib/data";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const sectionIds = navItems.map((item) => item.href.replace("#", ""));
  const activeId = useScrollSpy(sectionIds, 80);

  // Add background blur once user scrolls past 20px
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.getElementById(href.replace("#", ""));
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* ── Main navbar ─────────────────────────────────────── */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50",
          "transition-all duration-300",
          scrolled
            ? "glass border-b py-3"
            : "bg-transparent border-b border-transparent py-5"
        )}
        style={{ borderColor: scrolled ? "var(--color-border)" : "transparent" }}
      >
        <nav className="container-custom flex items-center justify-between px-6">

          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
            className="flex items-center gap-2 group"
            aria-label="Home"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center
                         transition-transform duration-200 group-hover:scale-110"
              style={{ backgroundColor: "var(--color-primary)" }}
            >
              <Code2 size={16} color="white" strokeWidth={2.5} />
            </div>
            <span
              className="font-bold text-lg tracking-tight hidden sm:block"
              style={{ color: "var(--color-foreground)" }}
            >
              {personal.name.split(" ")[0]}
              <span style={{ color: "var(--color-primary)" }}>.</span>
            </span>
          </a>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                    className={cn(
                      "relative px-4 py-2 rounded-lg text-sm font-medium",
                      "transition-all duration-200",
                      "hover:scale-105",
                    )}
                    style={{
                      color: isActive
                        ? "var(--color-primary)"
                        : "var(--color-muted-foreground)",
                      backgroundColor: isActive
                        ? "var(--color-primary)" + "15"
                        : "transparent",
                    }}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                    {/* Active underline dot */}
                    {isActive && (
                      <span
                        className="absolute bottom-1 left-1/2 -translate-x-1/2
                                   w-1 h-1 rounded-full"
                        style={{ backgroundColor: "var(--color-primary)" }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right side: theme toggle + CTA + hamburger */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            {/* Hire Me button — desktop only */}
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg
                         text-sm font-semibold text-white
                         transition-all duration-200 hover:scale-105 hover:shadow-lg"
              style={{
                background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                boxShadow: "0 0 20px var(--color-primary)30",
              }}
            >
              "Hire Me"
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className={cn(
                "md:hidden w-9 h-9 rounded-lg flex items-center justify-center",
                "transition-all duration-200 border",
              )}
              style={{
                backgroundColor: "var(--color-secondary)",
                borderColor: "var(--color-border)",
                color: "var(--color-foreground)",
              }}
            >
              {isOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile drawer overlay ────────────────────────────── */}
      <div
        className={cn(
          "fixed inset-0 z-40 md:hidden",
          "transition-opacity duration-300",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        style={{ backgroundColor: "oklch(0 0 0 / 0.5)" }}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* ── Mobile drawer panel ──────────────────────────────── */}
      <div
        className={cn(
          "fixed top-0 right-0 bottom-0 z-40 w-72 md:hidden",
          "transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
        style={{
          backgroundColor: "var(--color-background)",
          borderLeft: "1px solid var(--color-border)",
        }}
        role="dialog"
        aria-label="Navigation menu"
      >
        {/* Drawer header */}
        <div
          className="flex items-center justify-between p-6 border-b"
          style={{ borderColor: "var(--color-border)" }}
        >
          <span
            className="font-bold text-lg"
            style={{ color: "var(--color-foreground)" }}
          >
            Navigation
          </span>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="w-8 h-8 rounded-lg flex items-center justify-center
                       transition-colors duration-200"
            style={{
              backgroundColor: "var(--color-secondary)",
              color: "var(--color-foreground)",
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Drawer links */}
        <ul className="flex flex-col p-4 gap-1">
          {navItems.map((item, i) => {
            const id = item.href.replace("#", "");
            const isActive = activeId === id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(item.href); }}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl",
                    "text-sm font-medium transition-all duration-200",
                  )}
                  style={{
                    color: isActive
                      ? "var(--color-primary)"
                      : "var(--color-foreground)",
                    backgroundColor: isActive
                      ? "var(--color-primary)" + "15"
                      : "transparent",
                  }}
                >
                  {/* Step number indicator */}
                  <span
                    className="w-6 h-6 rounded-md flex items-center justify-center
                               text-xs font-bold flex-shrink-0"
                    style={{
                      backgroundColor: isActive
                        ? "var(--color-primary)"
                        : "var(--color-secondary)",
                      color: isActive ? "white" : "var(--color-muted-foreground)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Drawer footer CTA */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t"
          style={{ borderColor: "var(--color-border)" }}
        >
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
            className="flex items-center justify-center w-full py-3 rounded-xl
                       text-sm font-semibold text-white
                       transition-all duration-200 active:scale-95"
            style={{
              background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
            }}
          >
            Hire Me
          </a>
        </div>
      </div>
    </>
  );
}