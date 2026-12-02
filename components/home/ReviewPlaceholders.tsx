"use client";

import { motion } from "framer-motion";
import { MessageCircle, Quote } from "lucide-react";

export default function ReviewPlaceholders() {
  return (
    <section className="relative overflow-hidden bg-[#4E6B57] py-24 dark:bg-[#1E2620]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#C2603F]/10 blur-3xl" />
        <div className="absolute left-0 bottom-0 h-96 w-96 rounded-full bg-[#FAF6F0]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }} className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">Testimonials</p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-[#FAF6F0] sm:text-5xl lg:text-6xl">
            Kind Words, Shared Moments
          </h2>
          <p className="mt-4 text-sm italic text-[#FAF6F0]/70">
            Real reviews from our customers will be added here after client approval.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 40, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (n - 1) * 0.15 }}
              whileHover={{ y: -8, rotateX: 0 }}
              className="group relative rounded-3xl border border-dashed border-[#FAF6F0]/20 bg-[#FAF6F0]/5 p-8 backdrop-blur-sm transition-all duration-500 hover:border-[#FAF6F0]/30 hover:bg-[#FAF6F0]/10 hover:shadow-2xl"
            >
              <Quote className="absolute right-6 top-6 h-8 w-8 text-[#FAF6F0]/10 transition-all duration-300 group-hover:text-[#C2603F]/30" aria-hidden />
              <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#C2603F]/20 to-[#C2603F]/5 text-[#EAD9C7] transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#C2603F]/30">
                <MessageCircle className="h-6 w-6" aria-hidden />
              </span>
              <p className="font-display text-xl italic text-[#FAF6F0]/70">
                Customer review placeholder
              </p>
              <p className="mt-4 text-xs uppercase tracking-[0.12em] text-[#FAF6F0]/50">
                Review #{n} — to be replaced
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}