"use client";

import { motion } from "framer-motion";
import { Heart, Code2, X as TwitterIcon, Mail, ArrowUp } from "lucide-react";
import { navItems, personal } from "@/lib/data";

const socials = [
  { icon: <span className="text-xs font-bold tracking-tighter">GH</span>,   label: "GitHub",   href: "https://github.com" },
  { icon: <span className="text-xs font-bold tracking-tighter">GH</span>, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: <TwitterIcon size={18} />,  label: "Twitter",  href: "https://twitter.com" },
  { icon: <Mail size={18} />,     label: "Email",    href: `mailto:${personal.email}` },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative border-t"
      style={{ borderColor: "var(--color-border)" }}
    >
      {/* Subtle gradient top edge */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, var(--color-primary), transparent)",
        }}
      />

      <div className="container-custom px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Brand column */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                }}
              >
                <Code2 size={16} color="white" strokeWidth={2.5} />
              </div>
              <span
                className="font-bold text-lg"
                style={{ color: "var(--color-foreground)" }}
              >
                {personal.name.split(" ")[0]}
                <span style={{ color: "var(--color-primary)" }}>.</span>
              </span>
            </div>
            <p
              className="text-sm leading-relaxed max-w-xs"
              style={{ color: "var(--color-muted-foreground)" }}
            >
              Building fast, beautiful, accessible web experiences.
              Open to interesting projects and opportunities.
            </p>
            
            {/* Social links */}
            <div className="flex items-center gap-2 mt-2">
              {socials.map(({ icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center
                             border transition-all duration-200 hover:scale-110"
                  style={{
                    backgroundColor: "var(--color-secondary)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-muted-foreground)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-primary)";
                    e.currentTarget.style.color = "var(--color-primary)";
                    e.currentTarget.style.backgroundColor =
                      "oklch(0.55 0.22 280 / 0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "var(--color-border)";
                    e.currentTarget.style.color = "var(--color-muted-foreground)";
                    e.currentTarget.style.backgroundColor =
                      "var(--color-secondary)";
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation column */}
          <div>
            <h4
              className="text-sm font-bold uppercase tracking-widest mb-5"
              style={{ color: "var(--color-foreground)" }}
            >
              Navigation
            </h4>
            <ul className="flex flex-col gap-3">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById(
                        item.href.replace("#", "")
                      );
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-sm transition-colors duration-200"
                    style={{ color: "var(--color-muted-foreground)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--color-primary)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color =
                        "var(--color-muted-foreground)")
                    }
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact column */}
          <div>
            <h4
              className="text-sm font-bold uppercase tracking-widest mb-5"
              style={{ color: "var(--color-foreground)" }}
            >
              Get In Touch
            </h4>
            <div className="flex flex-col gap-3">
              <p
                className="text-sm"
                style={{ color: "var(--color-muted-foreground)" }}
              >
                Have a project in mind?
                I&apos;d love to hear about it.
              </p>
              
              <a
                href={`mailto:${personal.email}`}
                className="text-sm font-semibold transition-colors duration-200"
                style={{ color: "var(--color-primary)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-accent)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--color-primary)")
                }
              >
                {personal.email}
              </a>
              
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2
                           px-5 py-2.5 rounded-xl text-sm font-semibold
                           text-white w-fit transition-all duration-200
                           hover:scale-105 mt-1"
                style={{
                  background:
                    "linear-gradient(135deg, var(--color-primary), var(--color-accent))",
                }}
              >
                Send a Message
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between
                     gap-4 pt-8 border-t"
          style={{ borderColor: "var(--color-border)" }}
        >
          <p
            className="text-xs flex items-center gap-1.5"
            style={{ color: "var(--color-muted-foreground)" }}
          >
            © {year} {personal.name}.
            Made with
            <Heart
              size={12}
              className="inline"
              style={{ color: "oklch(0.63 0.23 29)" }}
              fill="currentColor"
            />
            and sleepless nights.
          </p>

          {/* Back to top */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-xs font-medium px-4 py-2
                       rounded-lg border transition-all duration-200"
            style={{
              borderColor: "var(--color-border)",
              color: "var(--color-muted-foreground)",
              backgroundColor: "var(--color-secondary)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--color-primary)";
              e.currentTarget.style.color = "var(--color-primary)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--color-border)";
              e.currentTarget.style.color = "var(--color-muted-foreground)";
            }}
          >
            <ArrowUp size={13} />
            Back to top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}