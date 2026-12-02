"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Leaf, Flower2, MapPin, Award, Users, Sprout, Heart, ArrowRight, Phone, Calendar,
  Trophy, Sparkles,
} from "lucide-react";

const TIMELINE_STAGES = [
  {
    icon: Sprout,
    title: "Post-War Beginnings",
    year: "Late 1940s",
    imageLabel: "Japanese-American families returning to the land after WWII",
    description:
      "After the Second World War, Japanese-American families who had endured wartime internment returned to rebuild their lives. Several began cultivating vegetables and flowers in the open land south of Phoenix, laying the roots of a small but thriving agricultural community.",
  },
  {
    icon: Leaf,
    title: "The Founding",
    year: "[Year – confirm with client]",
    imageLabel: "Hiroshi \"Nick\" Nakagawa establishing the flower farm",
    description:
      "Hiroshi \"Nick\" Nakagawa established Baseline Flowers as a family flower farm along Baseline Road. Sources differ on whether the year was 1950 or 1952 — what matters is the enduring story he and his family began to grow in this desert soil.",
  },
  {
    icon: Flower2,
    title: "The Flower Fields",
    year: "1950s – 1970s",
    imageLabel: "The spring flower fields along Baseline Road",
    description:
      "Approximately seven Japanese-American families cultivated flowers along Baseline Road. During spring, the colourful fields became a recognised local attraction, drawing visitors from across the Valley to walk among the blooms.",
  },
  {
    icon: MapPin,
    title: "A Changing Landscape",
    year: "1980s – 2000s",
    imageLabel: "The gradual transition from farmland to neighbourhoods",
    description:
      "Over the decades the farmland was gradually sold and replaced by residential development. The open fields that once defined south Phoenix gave way to new neighbourhoods, and the flower-growing community began to disappear.",
  },
  {
    icon: Heart,
    title: "The Last One Left",
    year: "Today",
    imageLabel: "Baseline Flowers shop today, run by Kathy Nakagawa and siblings",
    description:
      "Baseline Flowers remains the last surviving business from that historic community. Kathy Nakagawa and her siblings own and operate the shop today, carrying forward a family legacy. Founder Nick Nakagawa has passed away, but his story lives on in every arrangement.",
  },
];

export default function OurStoryPage() {
  return (
    <div className="min-h-screen bg-[#4E6B57] text-[#FAF6F0] dark:bg-[#1E2620]">
      {/* ===== HERO ===== */}
      <section className="relative px-6 pt-36 pb-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-xs font-medium uppercase tracking-[0.24em] text-[#EAD9C7]"
          >
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl"
          >
            A Legacy Rooted in the Land
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#FAF6F0]/75"
          >
            From post-war flower fields to a family-owned shop, the story of Baseline Flowers is part of South Phoenix history.
          </motion.p>
        </div>

        {/* Hero image placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-14 max-w-5xl"
        >
          <div className="relative aspect-[21/9] overflow-hidden rounded-[2rem] ring-1 ring-[#FAF6F0]/15">
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#3D5746] to-[#2E4A3A] p-10 text-center">
              <Leaf className="mb-4 h-14 w-14 text-[#FAF6F0]/30" aria-hidden />
              <p className="font-display text-2xl italic text-[#FAF6F0]/60">
                [Historic photo – ask client]
              </p>
              <p className="mt-2 text-sm text-[#FAF6F0]/40">
                Baseline Road flower fields, mid-20th century
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===== TIMELINE ===== */}
      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-5xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="text-center font-display text-3xl font-medium sm:text-4xl"
          >
            A Story Told in Seasons
          </motion.h2>

          <div className="relative mt-16">
            {/* Vertical line */}
            <div aria-hidden className="absolute left-6 top-0 bottom-0 w-px bg-[#FAF6F0]/15 sm:left-1/2 sm:-translate-x-1/2" />

            <ol className="space-y-12">
              {TIMELINE_STAGES.map((stage, i) => {
                const Icon = stage.icon;
                const isEven = i % 2 === 0;
                return (
                  <motion.li
                    key={stage.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.7, delay: i * 0.1 }}
                    className="relative pl-16 sm:pl-0"
                  >
                    {/* Timeline dot */}
                    <span
                      className="absolute left-6 top-2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-[#C2603F] ring-4 ring-[#4E6B57] sm:left-1/2 dark:ring-[#1E2620]"
                      aria-hidden
                    />

                    {/* Content card */}
                    <div
                      className={`rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 backdrop-blur-sm overflow-hidden ${
                        isEven ? "sm:mr-[calc(50%+2rem)]" : "sm:ml-[calc(50%+2rem)]"
                      }`}
                    >
                      {/* Image placeholder inside the card */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#3D5746] to-[#2E4A3A]">
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                          <Image
                            src={`/images/story/timeline-${i + 1}.webp`}
                            alt={stage.imageLabel}
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                            onError={(e) => {
                              const target = e.currentTarget;
                              target.style.display = "none";
                              const parent = target.parentElement;
                              if (parent && !parent.querySelector(".placeholder-text")) {
                                const placeholder = document.createElement("div");
                                placeholder.className = "placeholder-text flex flex-col items-center justify-center gap-2";
                                placeholder.innerHTML = `
                                  <span class="text-[#FAF6F0]/30">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
                                  </span>
                                  <p class="font-display text-sm italic text-[#FAF6F0]/50">[Historic photo – ask client]</p>
                                  <p class="text-[0.65rem] text-[#FAF6F0]/35 max-w-[200px]">${stage.imageLabel}</p>
                                `;
                                parent.appendChild(placeholder);
                              }
                            }}
                          />
                        </div>
                      </div>

                      {/* Text content */}
                      <div className="p-6">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF6F0]/10 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.1em] text-[#EAD9C7]">
                          <Icon className="h-3.5 w-3.5" aria-hidden />
                          {stage.year}
                        </span>
                        <h3 className="mt-3 font-display text-xl font-medium">{stage.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#FAF6F0]/75">{stage.description}</p>
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* ===== SEVEN FARMING FAMILIES ===== */}
      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF6F0]/10 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-[#EAD9C7]">
                <Users className="h-3.5 w-3.5" aria-hidden />
                A Shared Heritage
              </span>
              <h2 className="mt-4 font-display text-3xl font-medium sm:text-4xl">
                The Seven Farming Families
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#FAF6F0]/75">
                Baseline Flowers was never alone. Approximately seven Japanese-American
                families worked the land along Baseline Road, each contributing to
                an agricultural and cultural heritage that shaped south Phoenix.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#FAF6F0]/75">
                These families endured hardship, including wartime internment, yet
                returned to build something lasting. Their flower fields became a
                symbol of resilience and community, attracting visitors from across
                the Valley every spring.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#FAF6F0]/75">
                Though most of the farms have disappeared, their story remains woven
                into the identity of the neighbourhood and into the continuing work
                of Baseline Flowers.
              </p>
            </div>

            <div className="relative">
              <div className="rounded-3xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-10 backdrop-blur-sm">
                <div className="grid grid-cols-3 gap-4">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div
                      key={i}
                      className="flex aspect-square items-center justify-center rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5"
                    >
                      <Sprout className="h-6 w-6 text-[#FAF6F0]/30" aria-hidden />
                    </div>
                  ))}
                </div>
                <p className="mt-6 text-center text-xs text-[#FAF6F0]/50">
                  Seven family farms, one shared story
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== GUADALUPE COMMUNITY ===== */}
      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-8 backdrop-blur-sm sm:p-12"
          >
            <div className="flex flex-col items-start gap-6 sm:flex-row">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FAF6F0]/10 text-[#EAD9C7]">
                <Heart className="h-7 w-7" aria-hidden />
              </span>
              <div>
                <h2 className="font-display text-2xl font-medium sm:text-3xl">
                  The Guadalupe Community
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#FAF6F0]/75">
                  Kathy Nakagawa credits the Mexican-American and Yaqui families
                  from nearby Guadalupe for the labour and support that made
                  Baseline Flowers possible. Their contribution — quiet, steady,
                  and deeply rooted — was essential to the farm&apos;s survival
                  across the decades.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#FAF6F0]/75">
                  This story is not told without recognising those neighbours
                  whose hands and hearts helped it grow.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== INSIDE THE SHOP ===== */}
      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16"
          >
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden rounded-3xl ring-1 ring-[#FAF6F0]/15">
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#3D5746] to-[#2E4A3A] p-10 text-center">
                  <Flower2 className="mb-4 h-14 w-14 text-[#FAF6F0]/30" aria-hidden />
                  <p className="font-display text-xl italic text-[#FAF6F0]/60">
                    [Historic photo – ask client]
                  </p>
                  <p className="mt-2 text-sm text-[#FAF6F0]/40">
                    The original flower-field stand sign
                  </p>
                </div>
              </div>
            </div>

            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF6F0]/10 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-[#EAD9C7]">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                Inside the Shop
              </span>
              <h2 className="mt-4 font-display text-3xl font-medium sm:text-4xl">
                History on the Walls
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#FAF6F0]/75">
                Step inside the shop and you&apos;ll see historic photographs of
                Baseline Road and the original sign from the first flower-field
                stand displayed on the walls.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#FAF6F0]/75">
                These artefacts are more than decoration — they are a quiet
                reminder of the people, families and fields that came before,
                and of a story that continues in every arrangement prepared
                here today.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== STORYTELLING EVENTS ===== */}
      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-8 backdrop-blur-sm text-center sm:p-12"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FAF6F0]/10 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-[#EAD9C7]">
              <Calendar className="h-3.5 w-3.5" aria-hidden />
              Community Gathering
            </span>
            <h2 className="mt-4 font-display text-3xl font-medium sm:text-4xl">
              A Slice — Storytelling Evenings
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#FAF6F0]/75">
              Baseline Flowers hosts a storytelling series called &ldquo;A Slice&rdquo; —
              gatherings where neighbours, visitors and members of the community
              share stories connected to the land, the neighbourhood and the
              families who shaped it.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#FAF6F0]/75">
              The shop wants to serve not only as a florist but as a community
              gathering space — a place where the living story of South Phoenix
              can continue to be told.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== AWARD (جایگزین‌شده با طراحی جدید) ===== */}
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

      {/* ===== CLOSING CTA (دکمه‌های افقی) ===== */}
      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-8 backdrop-blur-sm sm:p-12 lg:p-14">
          <h2 className="font-display text-3xl font-medium text-center sm:text-4xl">
            A Story That Continues
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[#FAF6F0]/70 text-center">
            Explore the shop or come visit us to be part of the story yourself.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/shop"
              className="group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C2603F] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-white shadow-lg shadow-[#C2603F]/30 transition-all hover:-translate-y-0.5 hover:bg-[#A84F32] sm:px-7"
            >
              <Flower2 className="h-4 w-4 shrink-0" aria-hidden />
              Explore Flowers
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#FAF6F0]/25 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-[#FAF6F0] transition-all hover:bg-[#FAF6F0]/10 sm:px-7"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden />
              Visit the Shop
            </Link>

            <a
              href="tel:+16024371230"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#FAF6F0]/25 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-[#FAF6F0] transition-all hover:bg-[#FAF6F0]/10 sm:px-7"
            >
              <Phone className="h-4 w-4 shrink-0" aria-hidden />
              (602) 437-1230
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}