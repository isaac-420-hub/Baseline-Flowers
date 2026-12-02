"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, ArrowUpRight, Navigation } from "lucide-react";

const HOURS = [
  { day: "Monday – Wednesday", time: "9:30 AM – 3:30 PM" },
  { day: "Thursday – Friday", time: "9:30 AM – 5:00 PM" },
  { day: "Saturday", time: "9:30 AM – 12:30 PM" },
  { day: "Sunday", time: "Closed", closed: true },
];

export default function VisitTheShop() {
  return (
    <section className="relative overflow-hidden bg-[#4E6B57] py-24 dark:bg-[#1E2620]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-[#C2603F]/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#FAF6F0]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }} className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">Visit Us</p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-[#FAF6F0] sm:text-5xl lg:text-6xl">
            Come Visit Us
          </h2>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-3xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-8 shadow-xl backdrop-blur-sm dark:border-[#F3EFE6]/10 dark:bg-[#F3EFE6]/5 sm:p-10"
          >
            {/* Address */}
            <motion.div whileHover={{ x: 5 }} className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#C2603F]/20 to-[#C2603F]/5 text-[#EAD9C7] transition-all duration-300 hover:scale-110">
                <MapPin className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#FAF6F0]/60">Address</p>
                <p className="mt-1 font-display text-lg text-[#FAF6F0]">3801 E. Baseline Road<br />Phoenix, AZ 85042</p>
                <a href="https://www.google.com/maps/search/?api=1&query=3801+E+Baseline+Road+Phoenix+AZ+85042" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-[#EAD9C7] transition-all duration-300 hover:gap-2 hover:text-[#FAF6F0]">
                  Get Directions <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div whileHover={{ x: 5 }} className="mt-8 flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#C2603F]/20 to-[#C2603F]/5 text-[#EAD9C7] transition-all duration-300 hover:scale-110">
                <Phone className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#FAF6F0]/60">Phone</p>
                <a href="tel:+16024371230" className="mt-1 block font-display text-lg text-[#FAF6F0] transition-colors duration-300 hover:text-[#EAD9C7]">(602) 437-1230</a>
              </div>
            </motion.div>

            {/* Hours */}
            <motion.div whileHover={{ x: 5 }} className="mt-8 flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#C2603F]/20 to-[#C2603F]/5 text-[#EAD9C7] transition-all duration-300 hover:scale-110">
                <Clock className="h-5 w-5" aria-hidden />
              </span>
              <div className="flex-1">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#FAF6F0]/60">Hours</p>
                <ul className="mt-2 space-y-1.5">
                  {HOURS.map((h) => (
                    <li key={h.day} className={`flex items-center justify-between text-sm ${h.closed ? "text-[#C2603F]" : "text-[#FAF6F0]"}`}>
                      <span>{h.day}</span>
                      <span className="font-medium">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="tel:+16024371230" className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#C2603F] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-white shadow-lg shadow-[#C2603F]/30 transition-all duration-300 hover:-translate-y-1 hover:bg-[#A84F32] hover:shadow-xl hover:shadow-[#C2603F]/50">
                <Phone className="h-4 w-4 transition-transform group-hover:rotate-12" aria-hidden />
                Call the Shop
              </a>
              <Link href="/contact" className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF6F0]/20 bg-[#FAF6F0]/5 px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.1em] text-[#FAF6F0] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FAF6F0]/40 hover:bg-[#FAF6F0]/10">
                <Navigation className="h-4 w-4 transition-transform group-hover:rotate-12" aria-hidden />
                Contact Page
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-3xl border border-[#FAF6F0]/10 shadow-xl"
          >
            <div className="flex aspect-[4/3] w-full flex-col items-center justify-center bg-gradient-to-br from-[#3D5746] to-[#2E4A3A] p-10 text-center dark:from-[#26312A] dark:to-[#1E2620]">
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
                <MapPin className="mb-4 h-16 w-16 text-[#FAF6F0]/40" aria-hidden />
              </motion.div>
              <p className="font-display text-2xl italic text-[#FAF6F0]/70">Shop front photo</p>
              <p className="mt-2 text-sm text-[#FAF6F0]/50">[Photo – ask client]</p>
              <a href="https://www.google.com/maps/search/?api=1&query=3801+E+Baseline+Road+Phoenix+AZ+85042" target="_blank" rel="noopener noreferrer" className="group mt-6 inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 px-5 py-2.5 text-sm font-medium text-[#FAF6F0] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FAF6F0]/30 hover:bg-[#FAF6F0]/15">
                <Navigation className="h-4 w-4 transition-transform group-hover:rotate-12" aria-hidden />
                Open in Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}