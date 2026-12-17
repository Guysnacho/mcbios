"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export function ColorModeButton({ className = "" }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  // Both icons are rendered and CSS picks one, so the server markup matches either theme.
  return (
    <button
      type="button"
      aria-label="Toggle color mode"
      className={`btn btn-ghost btn-square btn-sm ${className}`}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun className="size-5 dark:hidden" />
      <Moon className="hidden size-5 dark:block" />
    </button>
  );
}
