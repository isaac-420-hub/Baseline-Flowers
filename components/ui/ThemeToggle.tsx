"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";

/**
 * Theme toggle button.
 *
 * Uses a `mounted` flag so the first client render matches the
 * server HTML exactly (no hydration mismatch). Only after mount
 * do we read the real theme and swap the icon.
 */
export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Before mount: render the same thing the server would render.
  // We default to showing Moon (as if in light mode) so SSR matches.
  const isDark = mounted ? theme === "dark" : false;

  const toggle = () => setTheme(isDark ? "light" : "dark");

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF6F0]/20 text-[#FAF6F0] transition-all duration-300 hover:border-[#FAF6F0]/40 hover:bg-[#FAF6F0]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute flex items-center justify-center"
          >
            <Sun className="h-5 w-5" aria-hidden />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ rotate: 90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="absolute flex items-center justify-center"
          >
            <Moon className="h-5 w-5" aria-hidden />
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}