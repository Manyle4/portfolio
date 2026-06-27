"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Download, Mail, X as TwitterIcon, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { personal, socialLinks } from "@/lib/data";
import { useTypewriter } from "@/hooks/useTypewriter";

/* ── Icon map for social links ───────────────────────────────── */
const iconMap: Record<string, React.ReactNode> = {
  Github:   <span className="text-xs font-bold tracking-tighter">GH</span>,
  Linkedin: <span className="text-xs font-bold tracking-tighter">LN</span>,
  Twitter:  <TwitterIcon size={18} />, 
  Mail:     <Mail size={18} />,
};

/* ── Animated counter for stats ──────────────────────────────── */
function StatCounter({ value, label }: { value: string; label: string }) {
  const [count, setCount] = useState(0);
  const numericValue = parseInt(value.replace(/\D/g, ""), 10);
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    let start = 0;
    const duration = 1500;
    const increment = numericValue / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericValue) {
        setCount(numericValue);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [numericValue]);

  return (
    <div className="text-center">
      <div className="text-2xl font-bold gradient-text">
        {count}{suffix}
      </div>
      <div
        className="text-xs mt-1"
        style={{ color: "var(--color-muted-foreground)" }}
      >
        {label}
      </div>
    </div>
  );
}

/* ── Main Hero component ─────────────────────────────────────── */
export default function Hero() {
  const [mounted, setMounted] = useState(false);

  const roles = [
    "Software Engineer",
    "Machine Learning Engineer",
  ];

  const displayed = useTypewriter({ words: roles, typeSpeed: 75, deleteSpeed: 40 });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleScrollDown = () => {
    const el = document.getElementById("about");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center
                 section-padding overflow-hidden"
    >
      {/* ── Ambient background orbs ───────────────────────── */}
      <div
        className="glow-orb w-96 h-96 -top-20 -left-20"
        style={{ backgroundColor: "var(--color-primary)" }}
      />
      <div
        className="glow-orb w-80 h-80 top-1/3 -right-20"
        style={{ backgroundColor: "var(--color-accent)" }}
      />
      <div
        className="glow-orb w-64 h-64 bottom-20 left-1/3"
        style={{ backgroundColor: "var(--color-primary)" }}
      />

      {/* ── Subtle grid overlay ───────────────────────────── */}
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* ── Content ──────────────────────────────────────── */}
      <div
        className={cn(
          "relative z-10 container-custom text-center",
          "transition-all duration-700",
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        )}
      >
        {/* Available badge */}
        {personal.availableForWork && (
          <div
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-full",
              "text-sm font-medium mb-8 border",
              "transition-all duration-500",
              mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
            )}
            style={{
              backgroundColor: "oklch(0.55 0.22 280 / 0.1)",
              borderColor: "oklch(0.55 0.22 280 / 0.3)",
              color: "var(--color-primary)",
              transitionDelay: "100ms",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="animate-ping absolute inline-flex h-full w-full
                           rounded-full opacity-75"
                style={{ backgroundColor: "var(--color-primary)" }}
              />
              <span
                className="relative inline-flex rounded-full h-2 w-2"
                style={{ backgroundColor: "var(--color-primary)" }}
              />
            </span>
            <Sparkles size={14} />
            Available for new projects
          </div>
        )}

        {/* Main headline */}
        <h1
          className={cn(
            "text-5xl sm:text-6xl md:text-7xl lg:text-8xl",
            "font-black tracking-tight leading-none mb-6",
            "transition-all duration-700",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
          style={{
            color: "var(--color-foreground)",
            transitionDelay: "150ms",
          }}
        >
          Hi, I&apos;m{" "}
          <span className="gradient-text">{personal.name.split(" ")[0]}</span>
          <span style={{ color: "var(--color-primary)" }}>.</span>
        </h1>

        {/* Typewriter role */}
        <div
          className={cn(
            "flex items-center justify-center gap-2 mb-6",
            "text-xl sm:text-2xl md:text-3xl font-semibold",
            "transition-all duration-700",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
          style={{
            color: "var(--color-muted-foreground)",
            transitionDelay: "250ms",
          }}
        >
          <span>I&apos;m a</span>
          <span
            className="min-w-[280px] sm:min-w-[320px] text-left"
            style={{ color: "var(--color-primary)" }}
          >
            {displayed}
            {/* Blinking cursor */}
            <span
              className="inline-block w-0.5 h-7 ml-1 align-middle animate-pulse"
              style={{ backgroundColor: "var(--color-primary)" }}
            />
          </span>
        </div>

        {/* Tagline */}
        <p
          className={cn(
            "text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed",
            "transition-all duration-700",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
          style={{
            color: "var(--color-muted-foreground)",
            transitionDelay: "350ms",
          }}
        >
          {personal.tagline}
        </p>

        {/* CTA Buttons */}
        <div
          className={cn(
            "flex flex-col sm:flex-row items-center justify-center gap-4 mb-16",
            "transition-all duration-700",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
          style={{ transitionDelay: "450ms" }}
        >
          {/* Primary CTA */}
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group flex items-center gap-2 px-8 py-4 rounded-xl
                       text-white font-semibold text-base
                       transition-all duration-300
                       hover:scale-105 hover:shadow-2xl active:scale-95"
            style={{
              background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
              boxShadow: "0 0 30px oklch(0.55 0.22 280 / 0.35)",
            }}
          >
            View My Work
            <ArrowDown
              size={18}
              className="transition-transform duration-300 group-hover:translate-y-1"
            />
          </a>

          {/* Secondary CTA */}
          <a
            href={personal.resumeUrl}
            download
            className={cn(
              "flex items-center gap-2 px-8 py-4 rounded-xl",
              "font-semibold text-base border-2",
              "transition-all duration-300",
              "hover:scale-105 active:scale-95"
            )}
            style={{
              borderColor: "var(--color-border)",
              color: "var(--color-foreground)",
              backgroundColor: "var(--color-secondary)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--color-primary)";
              e.currentTarget.style.color = "var(--color-primary)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--color-border)";
              e.currentTarget.style.color = "var(--color-foreground)";
            }}
          >
            <Download size={18} />
            Download Resume
          </a>
        </div>

        {/* Stats row */}
        <div
          className={cn(
            "inline-flex items-center gap-8 sm:gap-12 px-8 py-5",
            "rounded-2xl glass mb-16",
            "transition-all duration-700",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
          style={{ transitionDelay: "550ms" }}
        >
          <StatCounter value="1+" label="Years Experience" />
          <div
            className="w-px h-10 self-center"
            style={{ backgroundColor: "var(--color-border)" }}
          />
          <StatCounter value="3+" label="Projects Shipped" />
          <div
            className="w-px h-10 self-center"
            style={{ backgroundColor: "var(--color-border)" }}
          />
          <StatCounter value="100%" label="Readiness to Learn" />
        </div>

        {/* Social links */}
        <div
          className={cn(
            "flex items-center justify-center gap-3",
            "transition-all duration-700",
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
          style={{ transitionDelay: "650ms" }}
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                "border transition-all duration-200",
                "hover:scale-110 hover:-translate-y-1"
              )}
              style={{
                backgroundColor: "var(--color-secondary)",
                borderColor: "var(--color-border)",
                color: "var(--color-muted-foreground)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--color-primary)";
                e.currentTarget.style.color = "var(--color-primary)";
                e.currentTarget.style.backgroundColor = "oklch(0.55 0.22 280 / 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--color-border)";
                e.currentTarget.style.color = "var(--color-muted-foreground)";
                e.currentTarget.style.backgroundColor = "var(--color-secondary)";
              }}
            >
              {iconMap[link.icon]}
            </a>
          ))}
        </div>
      </div>

      {/* ── Scroll down indicator ─────────────────────────── */}
      <button
        onClick={handleScrollDown}
        aria-label="Scroll to about section"
        className={cn(
          "absolute bottom-8 left-1/2 -translate-x-1/2",
          "flex flex-col items-center gap-2",
          "transition-all duration-700",
          mounted ? "opacity-100" : "opacity-0"
        )}
        style={{
          color: "var(--color-muted-foreground)",
          transitionDelay: "800ms",
        }}
      >
        <span className="text-xs font-medium tracking-widest uppercase">
          Scroll
        </span>
        <div
          className="w-5 h-9 rounded-full border-2 flex items-start
                     justify-center pt-1.5"
          style={{ borderColor: "var(--color-border)" }}
        >
          <div
            className="w-1 h-2 rounded-full animate-bounce"
            style={{ backgroundColor: "var(--color-primary)" }}
          />
        </div>
      </button>
    </section>
  );
}