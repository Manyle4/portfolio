"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, Star, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { projects } from "@/lib/data";
import type { Project } from "@/types";

/* ── All unique tags across projects ─────────────────────────── */
const allTags = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags)))];

/* ── Featured project card (large) ──────────────────────────── */
function FeaturedCard({ project, index, inView }: {
  project: Project;
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6 }}
      className="glass rounded-3xl overflow-hidden group flex flex-col"
    >
  
      {/* Gradient header */}
      <div
        className={cn(
          "relative h-48 bg-gradient-to-br flex items-center justify-center",
          project.gradient
        )}
      >
        {/* Featured badge */}
        <div
          className="absolute top-4 left-4 flex items-center gap-1.5
                     px-3 py-1.5 rounded-full text-xs font-bold text-white"
          style={{ backgroundColor: "rgba(255,255,255,0.2)",
                   backdropFilter: "blur(8px)" }}
        >
          <Star size={11} fill="currentColor" />
          Featured
        </div>

        {/* Project number watermark */}
        <span
          className="text-8xl font-black text-white select-none"
          style={{ opacity: 0.15 }}
        >
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* Hover overlay */}
        <div
          className="absolute inset-0 flex items-center justify-center gap-4
                     opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ backgroundColor: "rgba(0,0,0,0.35)" }}
        >
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl
                         bg-white text-gray-900 text-sm font-semibold
                         transition-transform duration-200 hover:scale-105"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl
                         text-sm font-semibold
                         transition-transform duration-200 hover:scale-105"
              style={{
                backgroundColor: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(8px)",
                color: "white",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
                {/*This is the Github Icon*/}
              <span className="text-xs font-bold tracking-tighter">GH</span>
              Source
            </a>
          )}
        </div>
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-6 gap-4">
        <div>
          <h3
            className="text-xl font-bold mb-2 group-hover:gradient-text
                       transition-all duration-200"
            style={{ color: "var(--color-foreground)" }}
          >
            {project.title}
          </h3>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "var(--color-muted-foreground)" }}
          >
            {project.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-lg text-xs font-medium border"
              style={{
                backgroundColor: "oklch(0.55 0.22 280 / 0.08)",
                borderColor: "oklch(0.55 0.22 280 / 0.2)",
                color: "var(--color-primary)",
              }}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer links */}
        <div
          className="flex items-center justify-between pt-4 border-t"
          style={{ borderColor: "var(--color-border)" }}
        >
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium
                           transition-colors duration-200"
                style={{ color: "var(--color-muted-foreground)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-primary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--color-muted-foreground)")
                }
              >
                <span className="text-xs font-bold tracking-tighter">GH</span> GitHub
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-medium
                           transition-colors duration-200"
                style={{ color: "var(--color-muted-foreground)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-primary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--color-muted-foreground)")
                }
              >
                <ExternalLink size={14} /> Live
              </a>
            )}
          </div>
          <motion.div
            whileHover={{ x: 4 }}
            className="flex items-center gap-1 text-xs font-semibold cursor-default"
            style={{ color: "var(--color-primary)" }}
          >
            View details <ArrowRight size={12} />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

/* ── Regular project card (small grid) ───────────────────────── */
function ProjectCard({ project, index, inView }: {
  project: Project;
  index: number;
  inView: boolean;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -4 }}
      className="glass rounded-2xl overflow-hidden group flex flex-col"
    >
      {/* Colour strip */}
      <div className={cn("h-2 w-full bg-gradient-to-r", project.gradient)} />

      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Title */}
        <h3
          className="font-bold text-base"
          style={{ color: "var(--color-foreground)" }}
        >
          {project.title}
        </h3>

        {/* Description */}
        <p
          className="text-sm leading-relaxed flex-1"
          style={{ color: "var(--color-muted-foreground)" }}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md text-xs font-medium border"
              style={{
                backgroundColor: "oklch(0.55 0.22 280 / 0.08)",
                borderColor: "oklch(0.55 0.22 280 / 0.2)",
                color: "var(--color-primary)",
              }}
            >
              {tag}
            </span>
          ))}

          {project.tags.length > 3 && (
            <span
              className="px-2 py-0.5 rounded-md text-xs font-medium"
              style={{
                backgroundColor: "var(--color-secondary)",
                color: "var(--color-muted-foreground)",
              }}
            >
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* Links */}
        <div
          className="flex items-center gap-3 pt-3 border-t"
          style={{ borderColor: "var(--color-border)" }}
        >
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium
                         transition-colors duration-200"
              style={{ color: "var(--color-muted-foreground)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--color-primary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--color-muted-foreground)")
              }
            >
              <span className="text-xs font-bold tracking-tighter">GH</span> Code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium
                         transition-colors duration-200"
              style={{ color: "var(--color-muted-foreground)" }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--color-primary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--color-muted-foreground)")
              }
            >
              <ExternalLink size={13} /> Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/* ── Main Projects component ─────────────────────────────────── */
export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeTag, setActiveTag] = useState("All");

  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  const filteredRest =
    activeTag === "All"
      ? rest
      : rest.filter((p) => p.tags.includes(activeTag));

  const filteredFeatured =
    activeTag === "All"
      ? featured
      : featured.filter((p) => p.tags.includes(activeTag));

  return (
    <section
      id="projects"
      ref={ref}
      className="relative section-padding overflow-hidden"
    >
      {/* Background orb */}
      <div
        className="glow-orb w-96 h-96 top-20 -right-20"
        style={{ backgroundColor: "var(--color-accent)" }}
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
            Projects
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black tracking-tight"
            style={{ color: "var(--color-foreground)" }}
          >
            Things I&apos;ve <span className="gradient-text">built & shipped</span>
          </h2>
          <p
            className="mt-4 text-base max-w-xl mx-auto"
            style={{ color: "var(--color-muted-foreground)" }}
          >
            A selection of projects spanning software development and machine learning — each solving a real problem.
          </p>
        </motion.div>

        {/* ── Featured projects ────────────────────────────── */}
        {filteredFeatured.length > 0 && (
          <div className="mb-16">
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="text-xs font-semibold uppercase tracking-widest mb-6
                         flex items-center gap-2"
              style={{ color: "var(--color-muted-foreground)" }}
            >
              <Star size={13} style={{ color: "var(--color-primary)" }} />
              Featured work
            </motion.p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredFeatured.map((project, i) => (
                <FeaturedCard
                  key={project.id}
                  project={project}
                  index={i}
                  inView={isInView}
                />
              ))}
            </div>
          </div>
        )}

        {/* ── Tag filter bar ───────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-2">
            {allTags.slice(0, 12).map((tag) => {
              const isActive = activeTag === tag;
              return (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-medium border",
                    "transition-all duration-200 hover:scale-105",
                  )}
                  style={
                    isActive
                      ? {
                          background:
                            "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                          color: "white",
                          borderColor: "transparent",
                        }
                      : {
                          backgroundColor: "var(--color-secondary)",
                          borderColor: "var(--color-border)",
                          color: "var(--color-muted-foreground)",
                        }
                  }
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* ── All other projects grid ──────────────────────── */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredRest.length > 0 ? (
              filteredRest.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  inView={isInView}
                />
              ))
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="col-span-full text-center py-16"
                style={{ color: "var(--color-muted-foreground)" }}
              >
                No other projects use this technology yet.
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* ── GitHub CTA ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="glass rounded-3xl p-10 max-w-2xl mx-auto">
            <h3
              className="text-2xl font-bold mb-3"
              style={{ color: "var(--color-foreground)" }}
            >
              Want to see more?
            </h3>
            <p
              className="text-sm mb-6"
              style={{ color: "var(--color-muted-foreground)" }}
            >
              These are just the highlights. I have more experiments,
              side projects, and open source contributions on GitHub.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl
                         font-semibold text-sm text-white
                         transition-all duration-200 hover:scale-105"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
              }}
            >
              <span className="text-xs font-bold tracking-tighter">GH</span>
              View All on GitHub
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}