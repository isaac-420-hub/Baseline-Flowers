"use client";

import { motion } from "framer-motion";
import { Award, Heart, Truck } from "lucide-react";

const ITEMS = [
  { icon: Heart, label: "Family owned", suffix: "[Year – confirm with client]" },
  { icon: Award, label: "Best of Phoenix 2022", suffix: "" },
  { icon: Truck, label: "Local flower delivery", suffix: "" },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Trust indicators"
      className="relative overflow-hidden border-y border-[#FAF6F0]/10 bg-[#4E6B57] py-6 dark:bg-[#1E2620] dark:border-[#F3EFE6]/5 sm:py-8"
    >
      {/* Animated glow orbs */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ x: [0, 30, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-20 top-0 h-32 w-32 sm:h-40 sm:w-40 rounded-full bg-[#C2603F]/20 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -30, 0], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-20 bottom-0 h-32 w-32 sm:h-40 sm:w-40 rounded-full bg-[#FAF6F0]/10 blur-3xl"
        />
      </div>

      {/* Mobile: column / Desktop: row */}
      <div className="relative mx-auto flex max-w-[1440px] flex-col items-stretch gap-3 px-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-8 sm:gap-y-4 sm:px-6 lg:gap-x-16 lg:px-12">
        {ITEMS.map(({ icon: Icon, label, suffix }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -3, scale: 1.01 }}
            className="group flex cursor-default items-center gap-3 rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 px-4 py-3 backdrop-blur-sm transition-all duration-300 hover:border-[#FAF6F0]/25 hover:bg-[#FAF6F0]/10 hover:shadow-lg hover:shadow-[#C2603F]/10 sm:px-5 sm:py-2.5"
          >
            {/* Icon */}
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#C2603F]/30 to-[#C2603F]/10 text-[#EAD9C7] transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#C2603F]/30 sm:h-10 sm:w-10">
              <Icon className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12 sm:h-5 sm:w-5" aria-hidden />
            </span>

            {/* Text */}
            <div className="flex min-w-0 flex-col leading-tight">
              <span className="text-[0.8rem] font-medium text-[#FAF6F0] sm:text-sm">
                {label}
              </span>
              {suffix && (
                <span className="mt-0.5 text-[0.7rem] italic text-[#FAF6F0]/60 sm:text-xs">
                  {suffix}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}