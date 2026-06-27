"use client";

import { useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Mail, MapPin, Phone,
  X as TwitterIcon, Send, CheckCircle2, AlertCircle,
  Loader2, Clock,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { personal } from "@/lib/data";
import { useContactForm } from "@/hooks/useContactForm";

/* ── Contact detail items ────────────────────────────────────── */
const contactDetails = [
  {
    icon: <Mail size={18} />,
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: <MapPin size={18} />,
    label: "Location",
    value: personal.location,
    href: null,
  },
  {
    icon: <Phone size={18} />,
    label: "Phone",
    value: "+1 (555) 000-0000",
    href: "tel:+15550000000",
  },
  {
    icon: <Clock size={18} />,
    label: "Response time",
    value: "Within 24 hours",
    href: null,
  },
];

/* ── Social link items ───────────────────────────────────────── */
const socials = [
  { icon: <span className="text-xs font-bold tracking-tighter">GH</span>,   label: "GitHub",   href: "https://github.com" },
  { icon: <span className="text-xs font-bold tracking-tighter">GH</span>, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: <TwitterIcon size={18} />,  label: "Twitter",  href: "https://twitter.com" },
];

/* ── Reusable input field ────────────────────────────────────── */
function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        className="text-sm font-semibold"
        style={{ color: "var(--color-foreground)" }}
      >
        {label}
      </label>
      {children}
      <AnimatePresence mode="wait">
        {error && (
          <motion.p
            key="error"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-1.5 text-xs font-medium"
            style={{ color: "oklch(0.63 0.23 29)" }}
          >
            <AlertCircle size={12} />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Shared input/textarea styles via inline style fn ────────── */
function inputStyle(hasError: boolean): React.CSSProperties {
  return {
    backgroundColor: "var(--color-secondary)",
    borderColor: hasError ? "oklch(0.63 0.23 29)" : "var(--color-border)",
    color: "var(--color-foreground)",
    outline: "none",
  };
}

/* ── Main Contact component ──────────────────────────────────── */
export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const {
    formData, errors, touched, status,
    handleChange, handleBlur, handleSubmit,
    resetStatus,
  } = useContactForm();

  return (
    <section
      id="contact"
      ref={ref}
      className="relative section-padding overflow-hidden"
    >
      {/* Background orbs */}
      <div
        className="glow-orb w-96 h-96 -top-10 -left-20"
        style={{ backgroundColor: "var(--color-primary)" }}
      />
      <div
        className="glow-orb w-72 h-72 bottom-20 -right-10"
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
            Contact
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black tracking-tight"
            style={{ color: "var(--color-foreground)" }}
          >
            Let&apos;s work <span className="gradient-text">together</span>
          </h2>
          <p
            className="mt-4 text-base max-w-xl mx-auto"
            style={{ color: "var(--color-muted-foreground)" }}
          >
            Have a project in mind or just want to chat? My inbox is
            always open — I&apos;ll get back to you within 24 hours.
          </p>
        </motion.div>

        {/* ── Two-column layout ────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">

          {/* ── LEFT sidebar (2 cols) ────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Contact details card */}
            <div className="glass rounded-2xl p-6">
              <h3
                className="text-base font-bold mb-5"
                style={{ color: "var(--color-foreground)" }}
              >
                Contact Details
              </h3>
              <div className="flex flex-col gap-4">
                {contactDetails.map(({ icon, label, value, href }) => (
                  <div key={label} className="flex items-center gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center
                                 justify-center flex-shrink-0"
                      style={{
                        backgroundColor: "oklch(0.55 0.22 280 / 0.1)",
                        color: "var(--color-primary)",
                      }}
                    >
                      {icon}
                    </div>
                    <div>
                      <p
                        className="text-xs font-medium mb-0.5"
                        style={{ color: "var(--color-muted-foreground)" }}
                      >
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-sm font-semibold transition-colors duration-200"
                          style={{ color: "var(--color-foreground)" }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.color = "var(--color-primary)")
                          }
                          onMouseLeave={(e) =>
                            (e.currentTarget.style.color = "var(--color-foreground)")
                          }
                        >
                          {value}
                        </a>
                      ) : (
                        <p
                          className="text-sm font-semibold"
                          style={{ color: "var(--color-foreground)" }}
                        >
                          {value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social links card */}
            <div className="glass rounded-2xl p-6">
              <h3
                className="text-base font-bold mb-5"
                style={{ color: "var(--color-foreground)" }}
              >
                Find Me Online
              </h3>
              <div className="flex flex-col gap-3">
                {socials.map(({ icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl border
                               transition-all duration-200 group"
                    style={{
                      borderColor: "var(--color-border)",
                      backgroundColor: "var(--color-secondary)",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--color-primary)";
                      e.currentTarget.style.backgroundColor =
                        "oklch(0.55 0.22 280 / 0.08)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--color-border)";
                      e.currentTarget.style.backgroundColor =
                        "var(--color-secondary)";
                    }}
                  >
                    <span style={{ color: "var(--color-primary)" }}>{icon}</span>
                    <span
                      className="text-sm font-semibold"
                      style={{ color: "var(--color-foreground)" }}
                    >
                      {label}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability card */}
            <div
              className="rounded-2xl p-6 border"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.55 0.22 280 / 0.12), oklch(0.60 0.19 250 / 0.08))",
                borderColor: "oklch(0.55 0.22 280 / 0.25)",
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="relative flex h-3 w-3">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full
                               rounded-full opacity-75"
                    style={{ backgroundColor: "oklch(0.72 0.19 142)" }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-3 w-3"
                    style={{ backgroundColor: "oklch(0.72 0.19 142)" }}
                  />
                </span>
                <span
                  className="text-sm font-bold"
                  style={{ color: "var(--color-foreground)" }}
                >
                  Available for Work
                </span>
              </div>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "var(--color-muted-foreground)" }}
              >
                I&apos;m currently taking on new projects and full-time
                opportunities. Let&apos;s build something great together.
              </p>
            </div>
          </motion.div>

          {/* ── RIGHT: Contact form (3 cols) ─────────────── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-8">
              <h3
                className="text-xl font-bold mb-6"
                style={{ color: "var(--color-foreground)" }}
              >
                Send a Message
              </h3>

              {/* ── Success state ─────────────────────────── */}
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center text-center py-12 gap-4"
                  >
                    <div
                      className="w-16 h-16 rounded-full flex items-center
                                 justify-center mb-2"
                      style={{ backgroundColor: "oklch(0.72 0.19 142 / 0.15)" }}
                    >
                      <CheckCircle2
                        size={32}
                        style={{ color: "oklch(0.72 0.19 142)" }}
                      />
                    </div>
                    <h4
                      className="text-xl font-bold"
                      style={{ color: "var(--color-foreground)" }}
                    >
                      Message sent!
                    </h4>
                    <p
                      className="text-sm max-w-xs"
                      style={{ color: "var(--color-muted-foreground)" }}
                    >
                      Thanks for reaching out. I&apos;ll get back to you
                      within 24 hours.
                    </p>
                    <button
                      onClick={resetStatus}
                      className="mt-2 px-6 py-2.5 rounded-xl text-sm font-semibold
                                 text-white transition-all duration-200 hover:scale-105"
                      style={{
                        background:
                          "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                      }}
                    >
                      Send Another
                    </button>
                  </motion.div>
                ) : (
                  /* ── Form ─────────────────────────────── */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex flex-col gap-5"
                  >
                    {/* Name + Email row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <Field label="Name *" error={touched.name ? errors.name : undefined}>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Alex Morgan"
                          className="w-full px-4 py-3 rounded-xl text-sm border
                                     transition-colors duration-200"
                          style={inputStyle(!!touched.name && !!errors.name)}
                          onFocus={(e) => {
                            e.currentTarget.style.borderColor =
                              "var(--color-primary)";
                          }}
                          onBlurCapture={(e) => {
                            if (!errors.name) {
                              e.currentTarget.style.borderColor =
                                "var(--color-border)";
                            }
                          }}
                        />
                      </Field>
                      <Field label="Email *" error={touched.email ? errors.email : undefined}>
                        <input
                          type="type"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="alex@example.com"
                          className="w-full px-4 py-3 rounded-xl text-sm border
                                     transition-colors duration-200"
                          style={inputStyle(!!touched.email && !!errors.email)}
                          onFocus={(e) => {
                            e.currentTarget.style.borderColor =
                              "var(--color-primary)";
                          }}
                          onBlurCapture={(e) => {
                            if (!errors.email) {
                              e.currentTarget.style.borderColor =
                                "var(--color-border)";
                            }
                          }}
                        />
                      </Field>
                    </div>

                    {/* Subject */}
                    <Field label="Subject *" error={touched.subject ? errors.subject : undefined}>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Project inquiry / Job opportunity / Just saying hi"
                        className="w-full px-4 py-3 rounded-xl text-sm border
                                   transition-colors duration-200"
                        style={inputStyle(!!touched.subject && !!errors.subject)}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor =
                            "var(--color-primary)";
                        }}
                        onBlurCapture={(e) => {
                          if (!errors.subject) {
                            e.currentTarget.style.borderColor =
                              "var(--color-border)";
                          }
                        }}
                      />
                    </Field>

                    {/* Message */}
                    <Field label="Message *" error={touched.message ? errors.message : undefined}>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        placeholder="Tell me about your project, timeline, and budget…"
                        rows={6}
                        className="w-full px-4 py-3 rounded-xl text-sm border
                                   transition-colors duration-200 resize-none"
                        style={inputStyle(!!touched.message && !!errors.message)}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor =
                            "var(--color-primary)";
                        }}
                        onBlurCapture={(e) => {
                          if (!errors.message) {
                            e.currentTarget.style.borderColor =
                              "var(--color-border)";
                          }
                        }}
                      />
                      {/* Character count */}
                      <span
                        className="text-right text-xs mt-1"
                        style={{ color: "var(--color-muted-foreground)" }}
                      >
                        {formData.message.length} / 500
                      </span>
                    </Field>

                    {/* Error banner */}
                    {status === "error" && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 px-4 py-3 rounded-xl
                                   text-sm font-medium"
                        style={{
                          backgroundColor: "oklch(0.63 0.23 29 / 0.1)",
                          color: "oklch(0.63 0.23 29)",
                          border: "1px solid oklch(0.63 0.23 29 / 0.3)",
                        }}
                      >
                        <AlertCircle size={16} />
                        Something went wrong. Please try again or email me directly.
                      </motion.div>
                    )}

                    {/* Submit button */}
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className={cn(
                        "flex items-center justify-center gap-2",
                        "w-full py-4 rounded-xl font-semibold text-sm text-white",
                        "transition-all duration-200",
                        status === "loading"
                          ? "opacity-80 cursor-not-allowed"
                          : "hover:scale-[1.02] hover:shadow-xl active:scale-[0.98]"
                      )}
                      style={{
                        background:
                          "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                        boxShadow: "0 0 30px oklch(0.55 0.22 280 / 0.3)",
                      }}
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 size={18} className="animate-spin" />
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          Send Message
                        </>
                      )}
                    </button>

                    <p
                      className="text-xs text-center"
                      style={{ color: "var(--color-muted-foreground)" }}
                    >
                      I typically respond within 24 hours. No spam, ever.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}