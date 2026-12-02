"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Trophy, Sparkles } from "lucide-react";

export default function AwardSection() {
  return (
    <section className="relative overflow-hidden bg-[#4E6B57] py-28 dark:bg-[#1E2620]">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/home/image-bg.webp"
          alt=""
          fill
          className="object-cover opacity-30 dark:opacity-20"
          sizes="100vw"
        />
        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b" />
      </div>

      {/* Animated rotating rings */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[1]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C2603F]/10"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FAF6F0]/5"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.02 }}
          className="relative flex flex-col items-center justify-center rounded-[2rem] border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 p-12 text-center shadow-2xl backdrop-blur-xl transition-all duration-500 hover:border-[#FAF6F0]/30 hover:bg-[#FAF6F0]/15 hover:shadow-[#C2603F]/20 sm:p-16"
        >
          {/* Sparkle decorations */}
          <Sparkles className="absolute left-8 top-8 h-6 w-6 text-[#EAD9C7]/40" aria-hidden />
          <Sparkles className="absolute right-8 bottom-8 h-6 w-6 text-[#EAD9C7]/40" aria-hidden />

          <motion.span
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#C2603F] to-[#A84F32] text-white shadow-xl shadow-[#C2603F]/40"
          >
            <Trophy className="h-10 w-10" aria-hidden />
          </motion.span>
          <p className="mt-8 text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">
            Recognized by the Community
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium text-[#FAF6F0] sm:text-5xl">
            Best of Phoenix 2022
          </h2>
          <p className="mt-4 font-display text-2xl italic text-[#FAF6F0]/80">
            Best Place to Buy a Bouquet
          </p>
          <p className="mt-5 text-sm text-[#FAF6F0]/60">
            — Phoenix New Times
          </p>
        </motion.div>
      </div>
    </section>
  );
}