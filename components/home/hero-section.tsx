"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Fraunces, Inter } from "next/font/google";
import {
  ArrowRight,
  Phone,
  Truck,
  Award,
  Users,
  Flower2,
} from "lucide-react";

/* ---------- Fonts ---------- */
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600"],
});

const EASE = [0.22, 1, 0.36, 1] as const;

function useHeroVariants() {
  const reduce = useReducedMotion();
  if (reduce) return { container: { hidden: {}, show: {} }, item: { hidden: {}, show: {} } };
  return {
    container: { hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } },
    item: { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } } },
  };
}

const TRUST_ITEMS = [
  { icon: Users, label: "Family-owned tradition" },
  { icon: Award, label: "Best of Phoenix 2022" },
  { icon: Truck, label: "Local flower delivery" },
];

export default function Hero() {
  const { container, item } = useHeroVariants();

  return (
    <section
      aria-labelledby="hero-heading"
      className={`${fraunces.variable} ${inter.variable} relative isolate min-h-screen overflow-hidden bg-[#4E6B57] font-sans text-[#FAF6F0] dark:bg-[#0F1311]`}
    >
      {/* ============ FULL-BLEED BACKGROUND — فقط دسکتاپ/تبلت ============ */}
      {/* LIGHT (md به بالا) */}
      <Image
        src="/images/home/bg-light.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 hidden h-full w-full object-cover md:block dark:hidden"
      />
      {/* DARK (md به بالا) */}
      <Image
        src="/images/home/bg-dark.webp"
        alt=""
        fill
        sizes="100vw"
        className="absolute inset-0 hidden h-full w-full object-cover md:dark:block"
      />

      {/* ---------- Readability overlay (فقط وقتی عکس هست) ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[1] hidden md:block">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#4E6B57]/15 to-[#4E6B57]/65 dark:via-[#0F1311]/25 dark:to-[#0F1311]/80" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#3D5746]/45 to-transparent dark:from-[#0F1311]/65" />
      </div>

      {/* ---------- Content ---------- */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1400px] flex-col justify-center px-6 pb-12 pt-28 sm:px-10 md:pb-24 md:pt-32 lg:px-16">
        {/*
          🎛️  کنترل موقعیت افقی متن (دسکتاپ):
          - lg:mr-[5rem]  → فاصله از لبهٔ راست. عدد بزرگ‌تر = متن به چپ می‌رود.
          - برای بردن به راست: عدد را کوچک کن (مثلاً 2rem) یا حذفش کن.
          - برای وسط‌چین کردن: به‌جای ml-auto + lg:mr، از mx-auto استفاده کن.
        */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="ml-auto w-full max-w-xl lg:mr-[5rem]"
        >
          {/* Eyebrow */}
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="h-px w-8 bg-[#FAF6F0]/60" aria-hidden />
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#FAF6F0]/90">
              Phoenix · Family Owned
            </p>
          </motion.div>

          {/* Headline */}
          <motion.h1
            id="hero-heading"
            variants={item}
            className="mt-6 font-display text-[2.9rem] font-medium leading-[1.02] tracking-[-0.01em] text-[#FAF6F0] sm:text-6xl lg:text-[4.2rem] xl:text-[4.8rem]"
          >
            Flowers that make every moment{" "}
            <em className="italic text-[#EAD9C7]">bloom.</em>
          </motion.h1>

          {/* Supporting copy */}
          <motion.p
            variants={item}
            className="mt-6 max-w-md text-base leading-relaxed text-[#FAF6F0]/85"
          >
            Thoughtfully selected flowers, meaningful traditions, and a family
            story rooted in South Phoenix.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/shop"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#C2603F] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-[0_14px_30px_-12px_rgba(194,96,63,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A84F32] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF6F0]"
            >
              Shop Flowers
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>

            <a
              href="tel:+16024371230"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF6F0]/50 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] transition-all duration-300 hover:border-[#FAF6F0] hover:bg-[#FAF6F0]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FAF6F0]"
            >
              <Phone className="h-4 w-4" aria-hidden />
              Call the Shop
            </a>
          </motion.div>

          {/* Trust indicators */}
          <motion.ul variants={item} className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            {TRUST_ITEMS.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#FAF6F0]/85"
              >
                <Icon className="h-4 w-4 text-[#EAD9C7]" aria-hidden />
                {label}
              </li>
            ))}
          </motion.ul>

          {/* ============ MOBILE-ONLY IMAGE SLOT ============ */}
          {/* فقط در موبایل دیده می‌شود؛ پس‌زمینه طبق تم سبز/سیاه */}
          <motion.div variants={item} className="mt-10 md:hidden">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-[#4E6B57] ring-1 ring-[#FAF6F0]/15 dark:bg-[#0F1311]">
              <Image
                src="/images/home/hero-mobile.webp"
                alt="Fresh seasonal flowers arranged by Baseline Flowers"
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </motion.div>
        </motion.div>

        {/* ---------- Bottom decorative row (در موبایل داخل جریان، در دسکتاپ پایین ثابت) ---------- */}
        <div className="relative mt-12 flex items-end justify-between md:absolute md:bottom-8 md:left-6 md:right-6 md:mt-0 lg:left-16 lg:right-16">
          <div className="flex items-center gap-4">
            <span className="h-12 w-px bg-[#FAF6F0]/40" aria-hidden />
            <p className="font-display text-lg leading-tight text-[#FAF6F0]/80">
              20
              <br />
              26
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Flower2 className="h-5 w-5 text-[#FAF6F0]/70" aria-hidden />
            <span className="hidden h-px w-16 bg-[#FAF6F0]/35 sm:block" aria-hidden />
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#FAF6F0]/80">
              3801 E. Baseline Road · South Phoenix
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}