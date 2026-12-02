"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const OCCASIONS = [
  { title: "Birthday", description: "Bright, cheerful arrangements to celebrate another year.", image: "/images/home/Birthday.webp", href: "/shop?occasion=birthday" },
  { title: "Love & Romance", description: "Timeless blooms for the moments that speak from the heart.", image: "/images/home/Love.webp", href: "/shop?occasion=love" },
  { title: "Get Well", description: "Uplifting flowers to bring warmth and comfort during recovery.", image: "/images/home/Get-Well.webp", href: "/shop?occasion=get-well" },
  { title: "Sympathy", description: "Gentle, respectful arrangements for times of loss.", image: "/images/home/Sympathy.webp", href: "/sympathy" },
];

export default function ShopByOccasion() {
  return (
    <section className="relative overflow-hidden bg-[#4E6B57] py-16 dark:bg-[#1E2620] sm:py-24">
      {/* Background gradient mesh */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-[#C2603F]/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#FAF6F0]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">
            Shop by Occasion
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-[#FAF6F0] sm:text-5xl lg:text-6xl">
            Flowers for Every Occasion
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#FAF6F0]/75 sm:text-base">
            Find the right flowers for the moments that matter.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {OCCASIONS.map((occ, i) => (
            <motion.div
              key={occ.title}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={occ.href}
                className="group relative block overflow-hidden rounded-3xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#FAF6F0]/25 hover:shadow-2xl hover:shadow-[#C2603F]/20"
              >
                {/* Image — shorter on mobile so the card isn't overly tall */}
                <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[4/5]">
                  <Image
                    src={occ.image}
                    alt={`${occ.title} flowers arrangement`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E2620]/80 via-[#1E2620]/20 to-transparent transition-opacity duration-500 group-hover:from-[#1E2620]/90" />

                  {/* Animated arrow badge — smaller on mobile */}
                  <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#C2603F] text-white shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-45 group-hover:shadow-xl group-hover:shadow-[#C2603F]/50 sm:h-12 sm:w-12">
                    <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden />
                  </span>
                </div>

                {/*
                  Text block:
                  - Mobile: sits BELOW the image (no negative margin) → no overlap, no gap
                  - Desktop (sm+): overlaps the image bottom with -mt-16 (original look)
                */}
                <div className="relative z-10 p-5 sm:-mt-16 sm:p-6">
                  <h3 className="font-display text-xl font-medium text-[#FAF6F0] transition-colors duration-300 group-hover:text-[#EAD9C7] sm:text-2xl">
                    {occ.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#FAF6F0]/70">
                    {occ.description}
                  </p>

                  {/* Hidden on mobile so it doesn't reserve empty space */}
                  <div className="mt-4 hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#EAD9C7] opacity-0 transition-all duration-300 group-hover:opacity-100 sm:flex">
                    Explore Collection
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}