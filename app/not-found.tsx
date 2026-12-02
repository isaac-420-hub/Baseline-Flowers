"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ShoppingBag, Phone, Leaf, Flower2 } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[calc(100vh-200px)] items-center justify-center bg-[#4E6B57] px-6 py-20 text-[#FAF6F0] dark:bg-[#1E2620]">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-20 top-1/4 h-96 w-96 rounded-full bg-[#C2603F]/10 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-[#FAF6F0]/5 blur-3xl"
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-2xl rounded-[2rem] border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-10 text-center shadow-2xl backdrop-blur-xl sm:p-16"
      >
        <div className="relative mx-auto mb-8 flex h-48 w-48 items-center justify-center">
          <span className="absolute font-display text-[10rem] font-bold leading-none text-[#FAF6F0]/5 select-none">
            404
          </span>
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-4 top-0"
          >
            <Leaf className="h-12 w-12 text-[#C2603F]/60" aria-hidden />
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-2 bottom-4"
          >
            <Flower2 className="h-16 w-16 text-[#EAD9C7]/80" aria-hidden />
          </motion.div>
          <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#C2603F] to-[#A84F32] shadow-xl shadow-[#C2603F]/30">
            <Home className="h-10 w-10 text-white" aria-hidden />
          </div>
        </div>

        <h1 className="font-display text-3xl font-medium leading-tight text-[#FAF6F0] sm:text-4xl">
          Looks Like This Page Has Drifted Away
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[#FAF6F0]/75">
          The page you&apos;re looking for may have moved or no longer exists.
          Let&apos;s help you find your way back.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full bg-[#C2603F] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#C2603F]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A84F32] hover:shadow-xl hover:shadow-[#C2603F]/40"
          >
            <Home className="h-4 w-4 transition-transform group-hover:rotate-12" aria-hidden />
            Back to Home
          </Link>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/25 bg-[#FAF6F0]/5 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FAF6F0]/50 hover:bg-[#FAF6F0]/10"
          >
            <ShoppingBag className="h-4 w-4 transition-transform group-hover:rotate-12" aria-hidden />
            Explore Flowers
          </Link>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          <Phone className="h-4 w-4 text-[#EAD9C7]" aria-hidden />
          <a
            href="tel:+16024371230"
            className="text-sm font-medium text-[#EAD9C7] transition-colors hover:text-[#FAF6F0]"
          >
            (602) 437-1230
          </a>
        </div>
      </motion.div>
    </section>
  );
}