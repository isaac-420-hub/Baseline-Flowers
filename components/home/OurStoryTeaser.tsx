"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, Calendar } from "lucide-react";

export default function OurStoryTeaser() {
  return (
    <section className="relative overflow-hidden bg-[#3D5746] py-28 text-[#FAF6F0] dark:bg-[#161C18]">
      {/* Animated background elements */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#C2603F]/15 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-20 bottom-0 h-[400px] w-[400px] rounded-full bg-[#FAF6F0]/5 blur-3xl"
        />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl ring-1 ring-[#FAF6F0]/15 shadow-2xl">
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#26312A] to-[#1E2620] p-10 text-center">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Leaf className="mb-4 h-16 w-16 text-[#FAF6F0]/30" aria-hidden />
                </motion.div>
                <p className="font-display text-2xl italic text-[#FAF6F0]/70">
                  [Historic photo – ask client]
                </p>
                <p className="mt-3 text-sm text-[#FAF6F0]/50">
                  Original Baseline Road flower-field stand
                </p>
              </div>
            </div>

            {/* Floating glass info panel */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="absolute -bottom-8 -right-4 max-w-[280px] rounded-2xl border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 p-6 shadow-2xl backdrop-blur-xl transition-all duration-300 hover:border-[#FAF6F0]/30 hover:shadow-[#C2603F]/20 sm:-right-8"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#C2603F]/30 to-[#C2603F]/10 text-[#EAD9C7]">
                  <Calendar className="h-6 w-6" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-lg leading-snug text-[#FAF6F0]">
                    The last one left
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#FAF6F0]/75">
                    Of the Japanese-American flower farms that once lined Baseline Road.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">
              Our Story
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
              More Than Flowers. A Story Rooted in South Phoenix.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#FAF6F0]/85">
              After the Second World War, a small group of Japanese-American families began cultivating flowers along Baseline Road in south Phoenix. Their fields became a beloved spring attraction, drawing visitors from across the Valley to walk among the blooms.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#FAF6F0]/85">
              Over the decades the land was gradually sold and the fields gave way to homes. Today, Baseline Flowers is the last remaining business from that remarkable chapter — still family-owned, still rooted in the same community, and still growing flowers with the same care.
            </p>
            <Link
              href="/our-story"
              className="group mt-10 inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/30 bg-[#FAF6F0]/5 px-8 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FAF6F0]/50 hover:bg-[#FAF6F0]/10 hover:shadow-lg"
            >
              Discover Our Story
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}