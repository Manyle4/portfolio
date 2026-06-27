"use client";

import { ThemeProvider } from "next-themes";

interface ProvidersProps {
  children: React.ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider
      attribute="class"        // adds class="dark" to <html>
      defaultTheme="system"    // respects OS preference on first visit
      enableSystem={true}      // watches prefers-color-scheme
      disableTransitionOnChange={false}
    >
      {children}
    </ThemeProvider>
  );
}