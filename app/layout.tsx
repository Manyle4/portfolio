import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

/* ─── Fonts ──────────────────────────────────────────────────── */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

/* ─── Metadata ───────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: {
    default: "Alex Morgan — Full-Stack Developer",
    template: "%s | Alex Morgan",
  },
  description:
    "Full-Stack Developer & UI/UX Designer specialising in React, Next.js, and Node.js. Building fast, beautiful, accessible web experiences.",
  keywords: [
    "Full-Stack Developer",
    "React Developer",
    "Next.js",
    "TypeScript",
    "UI/UX Designer",
    "Web Developer",
    "Portfolio",
  ],
  authors: [{ name: "Alex Morgan", url: "https://alexmorgan.dev" }],
  creator: "Alex Morgan",
  metadataBase: new URL("https://alexmorgan.dev"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://alexmorgan.dev",
    title: "Alex Morgan — Full-Stack Developer",
    description:
      "Full-Stack Developer & UI/UX Designer specialising in React, Next.js, and Node.js.",
    siteName: "Alex Morgan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Morgan — Full-Stack Developer",
    description:
      "Full-Stack Developer & UI/UX Designer specialising in React, Next.js, and Node.js.",
    creator: "@alexmorgan",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)",  color: "#0a0f1e" },
  ],
  width: "device-width",
  initialScale: 1,
};

/* ─── Layout ─────────────────────────────────────────────────── */
interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      suppressHydrationWarning  // required by next-themes
      className={`${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}