"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";

const AREAS = ["Phoenix", "Laveen", "Tempe", "Ahwatukee", "Parts of Scottsdale", "Parts of Mesa", "Parts of Glendale"];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1, transition: { duration: 0.5 } } };

export default function DeliveryAreasBand() {
  return (
    <section className="relative overflow-hidden bg-[#4E6B57] py-24 dark:bg-[#1E2620]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#C2603F]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        <div className="overflow-hidden rounded-[2rem] border border-[#FAF6F0]/10 bg-gradient-to-br from-[#3D5746] to-[#2E4A3A] p-10 shadow-2xl sm:p-14 dark:from-[#26312A] dark:to-[#1E2620]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">Local Delivery</p>
              <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-[#FAF6F0] sm:text-4xl lg:text-5xl">
                Sending Flowers Across the Valley
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#FAF6F0]/80">
                We deliver fresh arrangements across the Phoenix metro area. Cut-off times and delivery fees are available on request.
              </p>
              <Link href="/delivery-faq" className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#C2603F] px-7 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#C2603F]/30 transition-all duration-300 hover:-translate-y-1 hover:bg-[#A84F32] hover:shadow-xl hover:shadow-[#C2603F]/50">
                Check Delivery Availability
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </Link>
            </motion.div>

            <motion.ul variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-wrap gap-3">
              {AREAS.map((area) => (
                <motion.li key={area} variants={item}>
                  <span className="group inline-flex cursor-default items-center gap-2 rounded-full border border-[#FAF6F0]/15 bg-[#FAF6F0]/5 px-5 py-3 text-sm text-[#FAF6F0] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FAF6F0]/30 hover:bg-[#FAF6F0]/10 hover:shadow-lg">
                    <MapPin className="h-4 w-4 text-[#EAD9C7] transition-transform duration-300 group-hover:scale-125" aria-hidden />
                    {area}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </section>
  );
}