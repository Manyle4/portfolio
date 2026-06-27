"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, MapPin, Calendar, CheckCircle2, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { experiences } from "@/lib/data";

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  
  return (
    <section
      id="experience"
      ref={ref}
      className="relative section-padding overflow-hidden"
    >
      {/* Background orb */}
      <div
        className="glow-orb w-80 h-80 -bottom-10 right-10"
        style={{ backgroundColor: "var(--color-primary)" }}
      />

      <div className="container-custom relative z-10">

        {/* ── Section header ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span
            className="inline-block text-sm font-semibold tracking-widest
                       uppercase mb-4 px-4 py-1.5 rounded-full border"
            style={{
              color: "var(--color-primary)",
              borderColor: "oklch(0.55 0.22 280 / 0.3)",
              backgroundColor: "oklch(0.55 0.22 280 / 0.08)",
            }}
          >
            Experience
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black tracking-tight"
            style={{ color: "var(--color-foreground)" }}
          >
            My career <span className="gradient-text">journey</span>
          </h2>
          <p
            className="mt-4 text-base max-w-xl mx-auto"
            style={{ color: "var(--color-muted-foreground)" }}
          >
            A timeline of roles where I shipped real products, led teams,
            and grew as an engineer.
          </p>
        </motion.div>

        {/* ── Timeline ─────────────────────────────────────── */}
        <div className="relative">

          {/* Vertical centre line — desktop only */}
          <motion.div
            initial={{ scaleY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
            className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px
                       origin-top hidden lg:block"
            style={{
              background:
                "linear-gradient(to bottom, var(--color-primary), var(--color-accent), transparent)",
            }}
          />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;
              return (
                <ExperienceCard
                  key={exp.id}
                  experience={exp}
                  index={index}
                  isLeft={isLeft}
                  isInView={isInView}
                />
              );
            })}
          </div>
        </div>

        {/* ── Bottom CTA ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="glass rounded-3xl p-10 max-w-2xl mx-auto">
            <h3
              className="text-2xl font-bold mb-3"
              style={{ color: "var(--color-foreground)" }}
            >
              Want to work together?
            </h3>
            <p
              className="text-sm mb-6"
              style={{ color: "var(--color-muted-foreground)" }}
            >
              I&apos;m currently open to senior full-stack and lead engineer
              roles — remote or San Francisco Bay Area.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2
                           px-8 py-3.5 rounded-xl font-semibold text-sm text-white
                           transition-all duration-200 hover:scale-105"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                }}
              >
                Get In Touch
                <ArrowRight size={16} />
              </a>
              
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center justify-center gap-2
                           px-8 py-3.5 rounded-xl font-semibold text-sm border
                           transition-all duration-200 hover:scale-105"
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
                Download Resume
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

/* ── Individual experience card ──────────────────────────────── */
function ExperienceCard({
  experience,
  index,
  isLeft,
  isInView,
}: {
  experience: (typeof experiences)[number];
  index: number;
  isLeft: boolean;
  isInView: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const cardInView = useInView(cardRef, { once: true, margin: "-60px" });

  return (
    <div
      ref={cardRef}
      className={cn(
        "relative grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12",
      )}
    >
      {/* ── Timeline dot (desktop) ───────────────────────── */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={cardInView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="absolute left-1/2 top-8 -translate-x-1/2 z-10
                   hidden lg:flex items-center justify-center
                   w-10 h-10 rounded-full border-4"
        style={{
          backgroundColor: experience.current
            ? "var(--color-primary)"
            : "var(--color-card)",
          borderColor: "var(--color-primary)",
          boxShadow: experience.current
            ? "0 0 20px oklch(0.55 0.22 280 / 0.5)"
            : "none",
        }}
      >
        <Briefcase
          size={14}
          style={{
            color: experience.current ? "white" : "var(--color-primary)",
          }}
        />
      </motion.div>

      {/* ── Left column ──────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={cardInView ? { opacity: 1, x: 0 } : {}}
        transition={{
          duration: 0.6,
          delay: 0.1,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
        className={cn(
          "flex flex-col",
          isLeft ? "lg:items-end lg:text-right" : "lg:col-start-2 lg:items-start",
        )}
      >
        {/* Role header */}
        <div className="glass rounded-2xl p-6 w-full lg:max-w-sm">
          {/* Current badge */}
          {experience.current && (
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                         text-xs font-bold mb-3"
              style={{
                backgroundColor: "oklch(0.72 0.19 142 / 0.15)",
                color: "oklch(0.72 0.19 142)",
              }}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span
                  className="animate-ping absolute inline-flex h-full w-full
                             rounded-full opacity-75"
                  style={{ backgroundColor: "oklch(0.72 0.19 142)" }}
                />
                <span
                  className="relative inline-flex rounded-full h-1.5 w-1.5"
                  style={{ backgroundColor: "oklch(0.72 0.19 142)" }}
                />
              </span>
              Current Role
            </span>
          )}

          {/* Role & company */}
          <h3
            className="text-lg font-bold mb-0.5"
            style={{ color: "var(--color-foreground)" }}
          >
            {experience.role}
          </h3>
          <p className="text-base font-semibold gradient-text mb-4">
            {experience.company}
          </p>

          {/* Meta: period & location */}
          <div className="flex flex-col gap-2">
            <div
              className="flex items-center gap-2 text-sm"
              style={{ color: "var(--color-muted-foreground)" }}
            >
              <Calendar size={13} style={{ color: "var(--color-primary)" }} />
              {experience.period}
            </div>
            <div
              className="flex items-center gap-2 text-sm"
              style={{ color: "var(--color-muted-foreground)" }}
            >
              <MapPin size={13} style={{ color: "var(--color-primary)" }} />
              {experience.location}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Right column (card body) ──────────────────────── */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? 50 : -50 }}
        animate={cardInView ? { opacity: 1, x: 0 } : {}}
        transition={{
          duration: 0.6,
          delay: 0.2,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
        className={cn(
          "flex flex-col",
          !isLeft && "lg:col-start-1 lg:row-start-1",
        )}
      >
        <div className="glass rounded-2xl p-6 flex flex-col gap-5 h-full">

          {/* Description */}
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--color-muted-foreground)" }}
          >
            {experience.description}
          </p>

          {/* Achievements */}
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest mb-3"
              style={{ color: "var(--color-muted-foreground)" }}
            >
              Key Achievements
            </p>
            <ul className="flex flex-col gap-2.5">
              {experience.achievements.map((achievement, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={cardInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-2.5 text-sm"
                  style={{ color: "var(--color-foreground)" }}
                >
                  <CheckCircle2
                    size={15}
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: "var(--color-primary)" }}
                  />
                  {achievement}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Tech chips */}
          <div
            className="flex flex-wrap gap-2 pt-2 border-t"
            style={{ borderColor: "var(--color-border)" }}
          >
            {experience.tech.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={cardInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}
                className="px-2.5 py-1 rounded-lg text-xs font-medium border"
                style={{
                  backgroundColor: "oklch(0.55 0.22 280 / 0.08)",
                  borderColor: "oklch(0.55 0.22 280 / 0.2)",
                  color: "var(--color-primary)",
                }}
              >
                {tech}
              </motion.span>
            ))}
          </div>

        </div>
      </motion.div>
    </div>
  );
}