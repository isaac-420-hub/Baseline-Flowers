"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  MapPin, Phone, Mail, Clock, Navigation, Send, Check, AlertCircle,
} from "lucide-react";

/* ============================================================
   Phoenix time utilities — RELIABLE (IANA timezone)
   Arizona (Phoenix) does NOT observe daylight saving time.
   We read the local Phoenix weekday + clock directly via Intl,
   so the visitor's own timezone can never shift the result.
   ============================================================ */

const PHOENIX_FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Phoenix",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6,
};

function getPhoenixNow(): { weekday: number; minutes: number } {
  const parts = PHOENIX_FORMATTER.formatToParts(new Date());
  const weekdayStr = parts.find((p) => p.type === "weekday")?.value ?? "Sun";
  // Some engines return "24" for midnight hour — normalise with % 24
  const hour = parseInt(parts.find((p) => p.type === "hour")?.value ?? "0", 10) % 24;
  const minute = parseInt(parts.find((p) => p.type === "minute")?.value ?? "0", 10);
  return { weekday: WEEKDAY_MAP[weekdayStr] ?? 0, minutes: hour * 60 + minute };
}

type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

interface DayHours {
  open: number;   // minutes from midnight (Phoenix local)
  close: number;
  closed: boolean;
}

const HOURS: Record<DayKey, DayHours> = {
  mon: { open: 9 * 60 + 30, close: 15 * 60 + 30, closed: false },
  tue: { open: 9 * 60 + 30, close: 15 * 60 + 30, closed: false },
  wed: { open: 9 * 60 + 30, close: 15 * 60 + 30, closed: false },
  thu: { open: 9 * 60 + 30, close: 17 * 60, closed: false },
  fri: { open: 9 * 60 + 30, close: 17 * 60, closed: false },
  sat: { open: 9 * 60 + 30, close: 12 * 60 + 30, closed: false },
  sun: { open: 0, close: 0, closed: true },
};

// Index by JS weekday number: 0=Sun … 6=Sat
const DAY_KEYS: DayKey[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

const DAY_LABELS: Record<DayKey, string> = {
  mon: "Monday", tue: "Tuesday", wed: "Wednesday",
  thu: "Thursday", fri: "Friday", sat: "Saturday", sun: "Sunday",
};

function formatTime(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${h12}:${m.toString().padStart(2, "0")} ${ampm}`;
}

function computeStatus(): { todayKey: DayKey; isOpen: boolean } {
  const { weekday, minutes } = getPhoenixNow();
  const todayKey = DAY_KEYS[weekday];
  const hours = HOURS[todayKey];
  const isOpen = !hours.closed && minutes >= hours.open && minutes < hours.close;
  return { todayKey, isOpen };
}

/* ============================================================
   Page
   ============================================================ */

export default function ContactPage() {
  const [status, setStatus] = useState<{ todayKey: DayKey; isOpen: boolean } | null>(null);

  // Compute Phoenix status on mount + refresh every 30 seconds
  useEffect(() => {
    setStatus(computeStatus());
    const id = setInterval(() => setStatus(computeStatus()), 30_000);
    return () => clearInterval(id);
  }, []);

  // Contact form state
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", subject: "", message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = useCallback(<K extends keyof typeof form>(k: K, v: (typeof form)[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
  }, []);

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required.";
    if (!form.email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (form.phone && !/^[\d\s+\-().]{7,20}$/.test(form.phone)) e.phone = "Enter a valid phone number.";
    if (!form.subject.trim()) e.subject = "Subject is required.";
    if (!form.message.trim()) e.message = "Message is required.";
    else if (form.message.length > 1000) e.message = "Message must be 1000 characters or fewer.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm({ fullName: "", email: "", phone: "", subject: "", message: "" });
    setErrors({});
  };

  const inputCls = (err?: string) =>
    `mt-2 w-full rounded-xl border bg-[#3D5746] px-4 py-3 text-sm text-[#FAF6F0] placeholder:text-[#FAF6F0]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] dark:bg-[#26312A] ${
      err ? "border-[#C2603F]" : "border-[#FAF6F0]/15"
    }`;

  const todayKey = status?.todayKey ?? "mon";
  const isOpen = status?.isOpen ?? null;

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
            Contact &amp; Visit
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-4 font-display text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl"
          >
            Visit Us in South Phoenix
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#FAF6F0]/75"
          >
            We welcome you to visit Baseline Flowers and discover a family story rooted in the neighbourhood.
          </motion.p>
        </div>
      </section>

      {/* ===== CONTACT INFO CARDS ===== */}
      <section className="px-6 pb-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-6 backdrop-blur-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF6F0]/10 text-[#EAD9C7]">
                <MapPin className="h-5 w-5" aria-hidden />
              </span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#EAD9C7]">Address</p>
              <p className="mt-2 text-sm leading-relaxed text-[#FAF6F0]/90">
                3801 E. Baseline Road<br />
                Phoenix, AZ 85042
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=3801+E+Baseline+Road+Phoenix+AZ+85042"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#EAD9C7] transition-colors hover:text-[#FAF6F0]"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden /> Get Directions
              </a>
            </motion.div>

            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-6 backdrop-blur-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF6F0]/10 text-[#EAD9C7]">
                <Phone className="h-5 w-5" aria-hidden />
              </span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#EAD9C7]">Phone</p>
              <a
                href="tel:+16024371230"
                className="mt-2 block font-display text-lg text-[#FAF6F0] transition-colors hover:text-[#EAD9C7]"
              >
                (602) 437-1230
              </a>
              <p className="mt-2 text-xs text-[#FAF6F0]/60">Tap to call</p>
            </motion.div>

            {/* Email */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-6 backdrop-blur-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF6F0]/10 text-[#EAD9C7]">
                <Mail className="h-5 w-5" aria-hidden />
              </span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#EAD9C7]">Email</p>
              <a
                href="mailto:baselineflowers@gmail.com"
                className="mt-2 block break-all text-sm text-[#FAF6F0]/90 transition-colors hover:text-[#EAD9C7]"
              >
                baselineflowers@gmail.com
              </a>
            </motion.div>

            {/* Status — SAME neutral glass style as the other cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-6 backdrop-blur-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF6F0]/10 text-[#EAD9C7]">
                <Clock className="h-5 w-5" aria-hidden />
              </span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#EAD9C7]">Status</p>
              <p className="mt-2 flex items-center gap-2 font-display text-xl text-[#FAF6F0]" aria-live="polite">
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                    isOpen === null ? "bg-[#FAF6F0]/30" : isOpen ? "bg-[#7FC4A0]" : "bg-[#C2603F]"
                  }`}
                  aria-hidden
                />
                {isOpen === null ? "Checking…" : isOpen ? "Open Now" : "Closed"}
              </p>
              <p className="mt-1 text-xs text-[#FAF6F0]/60">Phoenix local time · auto-updates</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== OPENING HOURS ===== */}
      <section className="px-6 pb-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center font-display text-3xl font-medium sm:text-4xl"
          >
            Opening Hours
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-10 overflow-hidden rounded-3xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 backdrop-blur-sm"
          >
            <ul className="divide-y divide-[#FAF6F0]/10">
              {(["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as DayKey[]).map((day) => {
                const hours = HOURS[day];
                const isToday = day === todayKey;
                return (
                  <li
                    key={day}
                    className={`flex items-center justify-between px-6 py-4 transition-colors ${
                      isToday ? "bg-[#C2603F]/10" : ""
                    }`}
                    aria-current={isToday ? "date" : undefined}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`font-display text-base sm:text-lg ${
                        isToday ? "text-[#FAF6F0]" : "text-[#FAF6F0]/80"
                      }`}>
                        {DAY_LABELS[day]}
                      </span>
                      {isToday && (
                        <span className="rounded-full bg-[#C2603F] px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-white">
                          Today
                        </span>
                      )}
                    </div>
                    <span className={`text-sm font-medium ${
                      hours.closed ? "text-[#C2603F]" : "text-[#FAF6F0]/85"
                    }`}>
                      {hours.closed ? "Closed" : `${formatTime(hours.open)} – ${formatTime(hours.close)}`}
                    </span>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* ===== GOOGLE MAPS ===== */}
      <section className="px-6 pb-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center font-display text-3xl font-medium sm:text-4xl"
          >
            Find Us on the Map
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-4 max-w-xl text-center text-sm text-[#FAF6F0]/70"
          >
            Located on Baseline Road in south Phoenix, just minutes from Ahwatukee and Tempe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-10 overflow-hidden rounded-3xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-2 backdrop-blur-sm"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
              <iframe
                src="https://maps.google.com/maps?q=3801+E+Baseline+Road+Phoenix+AZ+85042&t=&z=15&ie=UTF8&iwloc=&output=embed"
                title="Map showing Baseline Flowers at 3801 E. Baseline Road, Phoenix, AZ 85042"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4">
              <p className="text-sm text-[#FAF6F0]/75">
                3801 E. Baseline Road, Phoenix, AZ 85042
              </p>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=3801+E+Baseline+Road+Phoenix+AZ+85042"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C2603F] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-all hover:-translate-y-0.5 hover:bg-[#A84F32]"
              >
                <Navigation className="h-4 w-4" aria-hidden /> Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== CONTACT FORM ===== */}
      <section className="px-6 pb-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[2rem] border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-8 shadow-2xl backdrop-blur-xl sm:p-12"
          >
            <div className="mx-auto max-w-xl text-center">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">Get in Touch</p>
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">Send Us a Message</h2>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF6F0]/70">
                Have a question or special request? Send us a message and we&apos;ll get back to you.
              </p>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-10 py-8 text-center"
              >
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#C2603F] shadow-lg shadow-[#C2603F]/30">
                  <Check className="h-8 w-8 text-white" strokeWidth={3} aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-2xl font-medium sm:text-3xl">
                  Thank you — your message is ready.
                </h3>
                <div className="mx-auto mt-5 max-w-md rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-5 text-left">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#EAD9C7]" aria-hidden />
                    <p className="text-sm leading-relaxed text-[#FAF6F0]/80">
                      This is a concept contact form. No message has been sent to the shop. In a live version, your message would be delivered to the team.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#C2603F] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-all hover:bg-[#A84F32]"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="mt-10 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Full Name *</label>
                    <input id="c-name" type="text" value={form.fullName} onChange={(e) => set("fullName", e.target.value)}
                      aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "err-c-name" : undefined}
                      className={inputCls(errors.fullName)} placeholder="Your full name" />
                    {errors.fullName && <p id="err-c-name" className="mt-2 text-xs text-[#C2603F]">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Email *</label>
                    <input id="c-email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)}
                      aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-c-email" : undefined}
                      className={inputCls(errors.email)} placeholder="you@example.com" />
                    {errors.email && <p id="err-c-email" className="mt-2 text-xs text-[#C2603F]">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-phone" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Phone</label>
                    <input id="c-phone" type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)}
                      aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "err-c-phone" : undefined}
                      className={inputCls(errors.phone)} placeholder="(602) 555-0123" />
                    {errors.phone && <p id="err-c-phone" className="mt-2 text-xs text-[#C2603F]">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-subject" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Subject *</label>
                    <input id="c-subject" type="text" value={form.subject} onChange={(e) => set("subject", e.target.value)}
                      aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "err-c-subject" : undefined}
                      className={inputCls(errors.subject)} placeholder="How can we help?" />
                    {errors.subject && <p id="err-c-subject" className="mt-2 text-xs text-[#C2603F]">{errors.subject}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="c-message" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Message *</label>
                  <textarea id="c-message" rows={5} value={form.message} onChange={(e) => set("message", e.target.value)}
                    aria-invalid={!!errors.message} aria-describedby={errors.message ? "err-c-message" : "msg-help"}
                    className={`${inputCls(errors.message)} resize-none`} placeholder="Tell us what you need..." />
                  <div className="mt-2 flex items-center justify-between">
                    {errors.message ? (
                      <p id="err-c-message" className="text-xs text-[#C2603F]">{errors.message}</p>
                    ) : (
                      <p id="msg-help" className="text-xs text-[#FAF6F0]/50">Max 1000 characters.</p>
                    )}
                    <p className={`text-xs tabular-nums ${form.message.length > 1000 ? "text-[#C2603F]" : "text-[#FAF6F0]/50"}`}>
                      {form.message.length} / 1000
                    </p>
                  </div>
                </div>

                <button type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C2603F] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#C2603F]/30 transition-all hover:-translate-y-0.5 hover:bg-[#A84F32] sm:w-auto">
                  <Send className="h-4 w-4" aria-hidden /> Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}