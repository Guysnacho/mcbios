"use client";

import { AptabaseProvider } from "@aptabase/react";
import { ThemeProvider } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AptabaseProvider appKey={process.env.NEXT_PUBLIC_ANALYTICS_KEY}>
      <ThemeProvider attribute="class" disableTransitionOnChange>
        {children}
      </ThemeProvider>
    </AptabaseProvider>
  );
}
