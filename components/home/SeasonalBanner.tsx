"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Flower2 } from "lucide-react";

type Season = {
  key: string;
  title: string;
  message: string;
  icon: typeof Heart;
};

/**
 * Returns the active seasonal banner for today (Phoenix local date).
 * Phoenix = MST (UTC-7) year-round — no daylight saving.
 *
 * Valentine's Day: Feb 1 – Feb 14
 * Mother's Day:   the 14 days before the 2nd Sunday of May
 */
function getActiveSeason(now: Date): Season | null {
  // Convert to Phoenix time (UTC-7)
  const phoenixTime = new Date(now.getTime() - 7 * 60 * 60 * 1000);
  const month = phoenixTime.getUTCMonth(); // 0-indexed
  const date = phoenixTime.getUTCDate();
  const year = phoenixTime.getUTCFullYear();

  // Valentine's: Feb 1–14
  if (month === 1 && date >= 1 && date <= 14) {
    return {
      key: "valentines",
      title: "Valentine's Day",
      message:
        "Let us help you say it with flowers. Order early for Valentine's Day delivery.",
      icon: Heart,
    };
  }

  // Mother's Day: 2nd Sunday of May
  const mayFirst = new Date(Date.UTC(year, 4, 1));
  const firstDayOfWeek = mayFirst.getUTCDay(); // 0 = Sunday
  const daysUntilFirstSunday = firstDayOfWeek === 0 ? 0 : 7 - firstDayOfWeek;
  const firstSunday = 1 + daysUntilFirstSunday;
  const secondSunday = firstSunday + 7; // e.g. May 10 in 2026

  // 14 days before second Sunday (inclusive of that Sunday)
  const motherStart = secondSunday - 13;
  const motherEnd = secondSunday;

  if (month === 4 && date >= motherStart && date <= motherEnd) {
    return {
      key: "mothers",
      title: "Mother's Day",
      message:
        "Celebrate the women who matter. Pre-order your Mother's Day bouquet today.",
      icon: Flower2,
    };
  }

  return null;
}

export default function SeasonalBanner() {
  const [season, setSeason] = useState<Season | null>(null);

  useEffect(() => {
    setSeason(getActiveSeason(new Date()));
  }, []);

  return (
    <AnimatePresence>
      {season && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="relative overflow-hidden bg-gradient-to-r from-[#C2603F] to-[#A84F32] py-3 text-center text-white"
          role="region"
          aria-label={`${season.title} seasonal notice`}
        >
          <div className="mx-auto flex max-w-[1440px] items-center justify-center gap-3 px-6 text-sm">
            <season.icon className="h-4 w-4 shrink-0" aria-hidden />
            <span className="font-medium">
              <span className="font-display text-base italic">{season.title}:</span>{" "}
              <span className="opacity-95">{season.message}</span>
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}