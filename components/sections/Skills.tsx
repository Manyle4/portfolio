"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { skills } from "@/lib/data";
import type { Skill } from "@/types";

/* ── Category tab config ─────────────────────────────────────── */
const categories: { key: Skill["category"]; label: string; emoji: string }[] = [
  { key: "frontend", label: "Frontend",  emoji: "🎨" },
  { key: "backend",  label: "Backend",   emoji: "⚙️" },
  { key: "tools",    label: "Tools",     emoji: "🛠️" },
];

/* ── Extra tech badges (logos shown below the tabs) ─────────── */
const techBadges = [
  "Next.js","React", "Tailwind CSS", "TypeScript","JavaScript","Node.js","Express",
  "MySQL","MongoDB","Python","C++","Linux","REST APIs",
  "Docker","Git","Github","Vercel"
];

/* ── Animated progress bar ───────────────────────────────────── */
function SkillBar({
  skill,
  index,
  inView,
}: {
  skill: Skill;
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group"
    >
      {/* Label row */}
      <div className="flex items-center justify-between mb-2">
        <span
          className="text-sm font-semibold"
          style={{ color: "var(--color-foreground)" }}
        >
          {skill.name}
        </span>
        {/* <span
          className="text-xs font-medium tabular-nums"
          style={{ color: "var(--color-primary)" }}
        >
          {skill.level}%
        </span> */}
      </div>

      {/* Track */}
      <div
        className="relative h-2 w-full rounded-full overflow-hidden"
        style={{ backgroundColor: "var(--color-secondary)" }}
      >
        {/* Fill */}
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, var(--color-primary), var(--color-accent))",
          }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{
            duration: 1,
            delay: 0.2 + index * 0.08,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        />
        {/* Shimmer overlay */}
        <motion.div
          className="absolute left-0 top-0 h-full w-full rounded-full"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)",
            backgroundSize: "200% 100%",
          }}
          animate={inView ? { backgroundPosition: ["200% 0", "-200% 0"] } : {}}
          transition={{ duration: 1.5, delay: 0.8 + index * 0.08, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}

/* ── Main Skills component ───────────────────────────────────── */
export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] =
    useState<Skill["category"]>("frontend");

  const filtered = skills.filter((s) => s.category === activeCategory);

  return (
    <section
      id="skills"
      ref={ref}
      className="relative section-padding overflow-hidden"
    >
      {/* Background orb */}
      <div
        className="glow-orb w-96 h-96 -bottom-20 -left-20"
        style={{ backgroundColor: "var(--color-primary)" }}
      />

      <div className="container-custom relative z-10">

        {/* ── Section header ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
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
            Skills
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black tracking-tight"
            style={{ color: "var(--color-foreground)" }}
          >
            My{" "}
            <span className="gradient-text">technical stack</span>
          </h2>
          <p
            className="mt-4 text-base max-w-xl mx-auto"
            style={{ color: "var(--color-muted-foreground)" }}
          >
            Tools and technologies I use to bring ideas to life
          </p>
        </motion.div>

        {/* ── Main card ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="glass rounded-3xl p-8 mb-10"
        >
          {/* Category tabs */}
          <div
            className="flex flex-wrap gap-2 mb-10 p-1.5 rounded-2xl w-fit"
            style={{ backgroundColor: "var(--color-secondary)" }}
          >
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={cn(
                    "flex items-center gap-2 px-5 py-2.5 rounded-xl",
                    "text-sm font-semibold transition-all duration-200",
                    "hover:scale-105",
                  )}
                  style={
                    isActive
                      ? {
                          background:
                            "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                          color: "white",
                          boxShadow: "0 4px 15px oklch(0.55 0.22 280 / 0.35)",
                        }
                      : {
                          color: "var(--color-muted-foreground)",
                          backgroundColor: "transparent",
                        }
                  }
                >
                  <span>{cat.emoji}</span>
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Skill bars grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-7">
            {filtered.map((skill, i) => (
              <SkillBar
                key={skill.name}
                skill={skill}
                index={i}
                inView={isInView}
              />
            ))}
          </div>
        </motion.div>

        {/* ── Tech badge cloud ────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-center"
        >
          <p
            className="text-sm font-semibold uppercase tracking-widest mb-6"
            style={{ color: "var(--color-muted-foreground)" }}
          >
            Also worked with
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {techBadges.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.4 + i * 0.03 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-4 py-2 rounded-full text-sm font-medium
                           border cursor-default
                           transition-colors duration-200"
                style={{
                  backgroundColor: "var(--color-secondary)",
                  borderColor: "var(--color-border)",
                  color: "var(--color-foreground)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-primary)";
                  e.currentTarget.style.color = "var(--color-primary)";
                  e.currentTarget.style.backgroundColor =
                    "oklch(0.55 0.22 280 / 0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-border)";
                  e.currentTarget.style.color = "var(--color-foreground)";
                  e.currentTarget.style.backgroundColor =
                    "var(--color-secondary)";
                }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* ── Bottom stat strip ───────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14"
        >
          {[
            { value: "1+",  label: "Years of experience" },
            { value: "5+", label: "Technologies mastered" },
            { value: "3+", label: "Projects delivered" },
            { value: "100%", label: "Readiness to Lear" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="glass rounded-2xl p-6 text-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{
                  duration: 0.4,
                  delay: 0.6 + i * 0.1,
                  type: "spring",
                  stiffness: 200,
                }}
                className="text-3xl font-black gradient-text mb-1"
              >
                {stat.value}
              </motion.div>
              <div
                className="text-xs font-medium"
                style={{ color: "var(--color-muted-foreground)" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}