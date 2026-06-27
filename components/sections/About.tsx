"use client";

import { useRef } from "react";
// 1. Make sure to import the explicit 'Variants' type from framer-motion
import { motion, useInView, Variants } from "framer-motion"; 
import {
  MapPin, Mail, Download, ArrowRight,
  StarCheck, Code2, Heart, Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { personal, socialLinks } from "@/lib/data";

/* ── Animation variants ──────────────────────────────────────── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { 
      duration: 0.6, 
      ease: [0.25, 0.46, 0.45, 0.94] as const, // <-- Fix 1: Force literal tuple type
      delay 
    },
  }),
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const }, // <-- Fix 2: Force literal tuple type
  },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as const }, // <-- Fix 3: Force literal tuple type
  },
};
/* ── Fun facts data ──────────────────────────────────────────── */
const funFacts = [
  { icon: <StarCheck size={16} />,  label: "Awards", value: "3+" },
  { icon: <Code2 size={16} />,   label: "Lines of code",     value: "500+" },
  { icon: <Heart size={16} />,   label: "Project Collaborations",   value: "5+" },
  { icon: <Zap size={16} />,     label: "Fast learner",      value: "∞" },
];

/* ── Personal detail rows ────────────────────────────────────── */
const details = [
  { label: "Name",      value: personal.name },
  { label: "Role",      value: personal.role },
  { label: "Location",  value: personal.location },
  { label: "Email",     value: personal.email },
  { label: "Status",    value: personal.availableForWork ? "Available for work ✅" : "Not available" },
];

/* ── Tech stack quick-pills ──────────────────────────────────── */
const techStack = [
  "React", "Next.js", "TypeScript", "Node.js",
  "MySQL", "Tailwind CSS", "MongoDB", "Docker",
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative section-padding overflow-hidden"
    >
      {/* Background orb */}
      <div
        className="glow-orb w-72 h-72 top-0 right-0"
        style={{ backgroundColor: "var(--color-accent)" }}
      />

      <div className="container-custom relative z-10">

        {/* ── Section header ──────────────────────────────── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          custom={0}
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
            About Me
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black tracking-tight"
            style={{ color: "var(--color-foreground)" }}
          >
            Passionate about{" "}
            <span className="gradient-text">great software</span>
          </h2>
        </motion.div>

        {/* ── Two-column layout ────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* ── LEFT: Profile card ───────────────────────── */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex flex-col gap-6"
          >
            {/* Avatar card */}
            <div
              className="glass rounded-3xl p-8 flex flex-col items-center text-center"
            >
              {/* Avatar circle */}
              <div className="relative mb-6">
                <div
                  className="w-28 h-28 rounded-2xl flex items-center justify-center
                             text-4xl font-black text-white"
                  style={{
                    background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                  }}
                >
                  {personal.name.split(" ").map((n) => n[0]).join("")}
                </div>
                {/* Online indicator */}
                {personal.availableForWork && (
                  <span className="absolute -bottom-1 -right-1 flex h-5 w-5">
                    <span
                      className="animate-ping absolute inline-flex h-full w-full
                                 rounded-full opacity-75"
                      style={{ backgroundColor: "oklch(0.72 0.19 142)" }}
                    />
                    <span
                      className="relative inline-flex rounded-full h-5 w-5 border-2"
                      style={{
                        backgroundColor: "oklch(0.72 0.19 142)",
                        borderColor: "var(--color-card)",
                      }}
                    />
                  </span>
                )}
              </div>

              {/* Name & role */}
              <h3
                className="text-xl font-bold mb-1"
                style={{ color: "var(--color-foreground)" }}
              >
                {personal.name}
              </h3>
              <p
                className="text-sm mb-4"
                style={{ color: "var(--color-muted-foreground)" }}
              >
                {personal.role}
              </p>

              {/* Location & email */}
              <div className="flex flex-col gap-2 w-full mb-6">
                {[
                  { icon: <MapPin size={14} />, text: personal.location },
                  { icon: <Mail size={14} />,   text: personal.email },
                ].map(({ icon, text }) => (
                  <div
                    key={text}
                    className="flex items-center justify-center gap-2 text-sm"
                    style={{ color: "var(--color-muted-foreground)" }}
                  >
                    <span style={{ color: "var(--color-primary)" }}>{icon}</span>
                    {text}
                  </div>
                ))}
              </div>

              {/* Tech stack pills */}
              <div className="flex flex-wrap justify-center gap-2 mb-6">
                {techStack.map((tech, i) => (
                  <motion.span
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.05, duration: 0.3 }}
                    className="px-3 py-1 rounded-full text-xs font-medium border"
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

              {/* Resume download */}
              <a
                href={personal.resumeUrl}
                download
                className="flex items-center gap-2 w-full justify-center
                           py-3 rounded-xl font-semibold text-sm text-white
                           transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                }}
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>

            {/* Fun facts grid */}
            <div className="grid grid-cols-2 gap-4">
              {funFacts.map((fact, i) => (
                <motion.div
                  key={fact.label}
                  variants={fadeUp}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  custom={0.3 + i * 0.1}
                  className="glass rounded-2xl p-5 text-center"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center
                               mx-auto mb-3"
                    style={{
                      backgroundColor: "oklch(0.55 0.22 280 / 0.12)",
                      color: "var(--color-primary)",
                    }}
                  >
                    {fact.icon}
                  </div>
                  <div
                    className="text-xl font-bold mb-0.5"
                    style={{ color: "var(--color-foreground)" }}
                  >
                    {fact.value}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--color-muted-foreground)" }}
                  >
                    {fact.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── RIGHT: Bio & details ─────────────────────── */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="flex flex-col gap-8"
          >
            {/* Bio paragraphs */}
            <div className="space-y-5">
              <p
                className="text-lg leading-relaxed"
                style={{ color: "var(--color-foreground)" }}
              >
                {personal.bio}
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--color-muted-foreground)" }}
              >
                I believe great software is built at the intersection of clean
                engineering and thoughtful design. I obsess over performance
                budgets, accessibility standards, and developer experience —
                because those details are what separate good products from
                great ones.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--color-muted-foreground)" }}
              >
                Outside of work I relax by building fun personal projects . I&apos;m
                always open to interesting problems and the right opportunities.
              </p>
            </div>

            {/* Personal details table */}
            <div
              className="glass rounded-2xl p-6 space-y-4"
            >
              <h4
                className="text-sm font-semibold uppercase tracking-widest mb-4"
                style={{ color: "var(--color-muted-foreground)" }}
              >
                Quick Info
              </h4>
              {details.map(({ label, value }, i) => (
                <motion.div
                  key={label}
                  variants={fadeUp}
                  initial="hidden"
                  animate={isInView ? "visible" : "hidden"}
                  custom={0.2 + i * 0.08}
                  className="flex items-center justify-between py-2 border-b last:border-0"
                  style={{ borderColor: "var(--color-border)" }}
                >
                  <span
                    className="text-sm font-medium"
                    style={{ color: "var(--color-muted-foreground)" }}
                  >
                    {label}
                  </span>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: "var(--color-foreground)" }}
                  >
                    {value}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* CTA row */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group flex items-center justify-center gap-2
                           px-6 py-3 rounded-xl font-semibold text-sm text-white
                           transition-all duration-200 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                }}
              >
                Get In Touch
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>

              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center justify-center gap-2
                           px-6 py-3 rounded-xl font-semibold text-sm border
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
                View Projects
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}