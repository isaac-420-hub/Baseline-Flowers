"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin, Search, CheckCircle2, XCircle, Info, Phone, Truck, Clock,
  ChevronDown, ShoppingBag, HelpCircle, Package, MessageSquare, DollarSign,
} from "lucide-react";
import {
  DELIVERY_CONFIG,
  isValidDeliveryZip,
  isZipFormatValid,
} from "@/lib/delivery";

const DELIVERY_AREAS = [
  "Phoenix",
  "Laveen",
  "Tempe",
  "Ahwatukee",
  "Parts of Scottsdale",
  "Parts of Mesa",
  "Parts of Glendale",
];

const FAQS = [
  {
    question: "Which areas does Baseline Flowers serve?",
    answer:
      "We currently deliver to Phoenix, Laveen, Tempe, Ahwatukee, and parts of Scottsdale, Mesa and Glendale. Please note that some cities are only partially covered — not every ZIP Code within these cities is supported. Use the ZIP checker above to confirm your specific location.",
  },
  {
    question: "How can I check delivery availability?",
    answer:
      "Use the ZIP Code checker at the top of this page. Enter your 5-digit ZIP Code and click 'Check Availability'. The tool will tell you whether your location is within our current delivery areas.",
  },
  {
    question: "Can I collect my order from the shop?",
    answer:
      "Yes. Store pickup is always available, even if your ZIP Code is outside the delivery area. You can select 'Store Pickup' during the order process and collect your arrangement from our shop at 3801 E. Baseline Road, Phoenix, AZ 85042.",
  },
  {
    question: "How do I request a flower arrangement?",
    answer:
      "You can place an order request through our online form at /order, or call the shop directly at (602) 437-1230. Our team will call you back to confirm the final price and payment.",
  },
  {
    question: "Can I send a personal card message?",
    answer:
      "Yes. During the order process you can add a personal card message of up to 200 characters. This step is optional — you can leave it blank if you prefer.",
  },
  {
    question: "Are delivery fees published?",
    answer:
      "Delivery Fees: [Confirm with client]. We have not yet published a fixed delivery fee schedule. Fees will be confirmed with you by phone when you place your order.",
  },
  {
    question: "What are the delivery cutoff times?",
    answer:
      "Same-Day Order Cutoff: [Confirm with client]. Cutoff times for same-day delivery have not yet been confirmed. Please call the shop or place an order request and we will advise you on availability.",
  },
  {
    question: "Is the shop open on Sundays?",
    answer:
      "No. The shop is closed on Sundays. Our opening hours are Monday–Wednesday 9:30 AM – 3:30 PM, Thursday–Friday 9:30 AM – 5:00 PM, and Saturday 9:30 AM – 12:30 PM.",
  },
];

export default function DeliveryFAQPage() {
  const [zip, setZip] = useState("");
  const [result, setResult] = useState<null | "supported" | "unsupported" | "invalid">(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleCheck = () => {
    const trimmed = zip.trim();
    if (!trimmed) {
      setResult("invalid");
      return;
    }
    if (!isZipFormatValid(trimmed)) {
      setResult("invalid");
      return;
    }
    if (isValidDeliveryZip(trimmed)) {
      setResult("supported");
    } else {
      setResult("unsupported");
    }
  };

  const handleClear = () => {
    setZip("");
    setResult(null);
  };

  const toggleFaq = (i: number) => {
    setOpenFaq(openFaq === i ? null : i);
  };

  const onKeyFaq = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFaq(i);
    }
    if (e.key === "ArrowDown" && i < FAQS.length - 1) {
      e.preventDefault();
      const next = document.getElementById(`faq-btn-${i + 1}`);
      next?.focus();
    }
    if (e.key === "ArrowUp" && i > 0) {
      e.preventDefault();
      const prev = document.getElementById(`faq-btn-${i - 1}`);
      prev?.focus();
    }
    if (e.key === "Home") {
      e.preventDefault();
      document.getElementById("faq-btn-0")?.focus();
    }
    if (e.key === "End") {
      e.preventDefault();
      document.getElementById(`faq-btn-${FAQS.length - 1}`)?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-[#4E6B57] text-[#FAF6F0] dark:bg-[#1E2620]">
      {/* ===== HERO ===== */}
      <section className="relative px-6 pt-36 pb-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-xs font-medium uppercase tracking-[0.24em] text-[#EAD9C7]"
          >
            Delivery &amp; FAQ
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl"
          >
            Flower Delivery Across the Valley
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#FAF6F0]/75"
          >
            Find out whether your location is within the current delivery areas.
          </motion.p>

          {/* Decorative icon cluster */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mx-auto mt-10 flex items-center justify-center gap-6"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FAF6F0]/15 bg-[#FAF6F0]/5 text-[#EAD9C7]">
              <MapPin className="h-8 w-8" aria-hidden />
            </span>
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FAF6F0]/15 bg-[#FAF6F0]/5 text-[#EAD9C7]">
              <Truck className="h-8 w-8" aria-hidden />
            </span>
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#FAF6F0]/15 bg-[#FAF6F0]/5 text-[#EAD9C7]">
              <Package className="h-8 w-8" aria-hidden />
            </span>
          </motion.div>
        </div>
      </section>

      {/* ===== ZIP CHECKER ===== */}
      <section className="px-6 py-12 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[2rem] border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-8 shadow-2xl backdrop-blur-xl sm:p-10"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C2603F]/20 text-[#EAD9C7]">
                <Search className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h2 className="font-display text-2xl font-medium">Check Your ZIP Code</h2>
                <p className="mt-1 text-sm text-[#FAF6F0]/70">
                  Enter your 5-digit ZIP Code to see if we deliver to your area.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                inputMode="numeric"
                maxLength={5}
                value={zip}
                onChange={(e) => {
                  const v = e.target.value.replace(/\D/g, "").slice(0, 5);
                  setZip(v);
                  setResult(null);
                }}
                placeholder="e.g. 85042"
                aria-label="ZIP Code"
                className="flex-1 rounded-xl border border-[#FAF6F0]/15 bg-[#3D5746] px-4 py-3 text-sm text-[#FAF6F0] placeholder:text-[#FAF6F0]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] dark:bg-[#26312A]"
              />
              <button
                onClick={handleCheck}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C2603F] px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-white shadow-lg shadow-[#C2603F]/30 transition-all hover:-translate-y-0.5 hover:bg-[#A84F32]"
              >
                <Search className="h-4 w-4" aria-hidden />
                Check Availability
              </button>
              <button
                onClick={handleClear}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#FAF6F0]/20 px-5 py-3 text-sm font-medium text-[#FAF6F0] transition-all hover:bg-[#FAF6F0]/10"
              >
                Clear
              </button>
            </div>

            {/* Result messages */}
            <AnimatePresence mode="wait">
              {result === "supported" && (
                <motion.div
                  key="supported"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-6 flex items-start gap-3 rounded-2xl border border-[#4E6B57]/40 bg-[#4E6B57]/20 p-5"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#7FC4A0]" aria-hidden />
                  <div>
                    <p className="font-display text-base text-[#FAF6F0]">
                      Great news — this ZIP Code is in our delivery area.
                    </p>
                    <p className="mt-1 text-sm text-[#FAF6F0]/75">
                      You can proceed with a delivery order.
                    </p>
                  </div>
                </motion.div>
              )}

              {result === "unsupported" && (
                <motion.div
                  key="unsupported"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-6 flex items-start gap-3 rounded-2xl border border-[#FAF6F0]/15 bg-[#FAF6F0]/5 p-5"
                >
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#EAD9C7]" aria-hidden />
                  <div>
                    <p className="font-display text-base text-[#FAF6F0]">
                      This ZIP Code is not currently listed in the configured delivery areas.
                    </p>
                    <p className="mt-1 text-sm text-[#FAF6F0]/75">
                      Store pickup may be available.
                    </p>
                    <Link
                      href="/order"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#EAD9C7] transition-colors hover:text-[#FAF6F0]"
                    >
                      <ShoppingBag className="h-4 w-4" aria-hidden />
                      Place an order for pickup
                    </Link>
                  </div>
                </motion.div>
              )}

              {result === "invalid" && (
                <motion.div
                  key="invalid"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-6 flex items-start gap-3 rounded-2xl border border-[#C2603F]/30 bg-[#C2603F]/10 p-5"
                >
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#EAD9C7]" aria-hidden />
                  <p className="text-sm text-[#FAF6F0]/85">
                    Please enter a valid 5-digit ZIP Code.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Configuration notice */}
            {!DELIVERY_CONFIG.confirmed && (
              <p className="mt-6 flex items-start gap-2 rounded-xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-3 text-xs leading-relaxed text-[#FAF6F0]/65">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#EAD9C7]" aria-hidden />
                The list of delivery ZIP Codes has not yet been confirmed by the business. Results shown here are based on a placeholder configuration and should be verified before being presented to customers.
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* ===== DELIVERY AREAS ===== */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center font-display text-3xl font-medium sm:text-4xl"
          >
            Current Delivery Areas
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-[#FAF6F0]/70"
          >
            We deliver across the Phoenix metro area. Some cities are only partially covered — not every ZIP Code within these cities is supported.
          </motion.p>

          <motion.ul
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {DELIVERY_AREAS.map((area) => (
              <li
                key={area}
                className="flex items-center gap-3 rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-4 backdrop-blur-sm transition-colors hover:border-[#FAF6F0]/25"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FAF6F0]/10 text-[#EAD9C7]">
                  <MapPin className="h-4 w-4" aria-hidden />
                </span>
                <span className="text-sm font-medium text-[#FAF6F0]">{area}</span>
              </li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ===== FEES & CUTOFF ===== */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-8 backdrop-blur-sm sm:p-10"
          >
            <h2 className="font-display text-2xl font-medium sm:text-3xl">
              Delivery Fees &amp; Cutoff Times
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#FAF6F0]/70">
              The following details have not yet been confirmed by the business. They will be updated once finalised.
            </p>

            <dl className="mt-6 space-y-4">
              <div className="flex items-start gap-3 rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-4">
                <DollarSign className="mt-0.5 h-5 w-5 shrink-0 text-[#EAD9C7]" aria-hidden />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EAD9C7]">Delivery Fees</dt>
                  <dd className="mt-1 text-sm text-[#FAF6F0]/80">[Confirm with client]</dd>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#EAD9C7]" aria-hidden />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EAD9C7]">Same-Day Order Cutoff</dt>
                  <dd className="mt-1 text-sm text-[#FAF6F0]/80">[Confirm with client]</dd>
                </div>
              </div>
            </dl>
          </motion.div>
        </div>
      </section>

      {/* ===== FAQ ACCORDION ===== */}
      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center font-display text-3xl font-medium sm:text-4xl"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-4 max-w-xl text-center text-sm text-[#FAF6F0]/70"
          >
            Quick answers to common questions about delivery and ordering.
          </motion.p>

          <div className="mt-10 space-y-3">
            {FAQS.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="overflow-hidden rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 backdrop-blur-sm"
                >
                  <button
                    id={`faq-btn-${i}`}
                    type="button"
                    onClick={() => toggleFaq(i)}
                    onKeyDown={(e) => onKeyFaq(e, i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#FAF6F0]/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FAF6F0]"
                  >
                    <span className="flex items-center gap-3">
                      <HelpCircle className="h-4 w-4 shrink-0 text-[#EAD9C7]" aria-hidden />
                      <span className="font-display text-base font-medium text-[#FAF6F0] sm:text-lg">
                        {faq.question}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="shrink-0 text-[#FAF6F0]/60"
                    >
                      <ChevronDown className="h-5 w-5" aria-hidden />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-[#FAF6F0]/10 px-6 py-5 pl-[4.25rem]">
                          <p className="text-sm leading-relaxed text-[#FAF6F0]/80">
                            {faq.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== CONTACT CTA ===== */}
      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-10 text-center backdrop-blur-sm sm:p-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#C2603F]/20 text-[#EAD9C7]">
              <Phone className="h-8 w-8" aria-hidden />
            </span>
            <h2 className="mt-6 font-display text-3xl font-medium sm:text-4xl">
              Need Help With a Delivery?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#FAF6F0]/70">
              Call the shop and our team will happily help you with delivery questions, special requests, or anything else.
            </p>
            <a
              href="tel:+16024371230"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#C2603F] px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#C2603F]/30 transition-all hover:-translate-y-0.5 hover:bg-[#A84F32]"
            >
              <Phone className="h-4 w-4" aria-hidden />
              (602) 437-1230
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}