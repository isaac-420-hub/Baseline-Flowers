"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Info, ArrowLeft, ArrowRight, Send, RotateCcw, Phone } from "lucide-react";
import { usePhoenixDate } from "@/hooks/usePhoenixDate";

const STYLE_OPTIONS = ["Classic", "Romantic", "Garden-inspired", "Minimal", "Modern", "Colorful", "Neutral"];

const BUDGET_OPTIONS = [
  "Not sure yet",
  "Under $500",
  "$500 – $1,000",
  "$1,000 – $2,500",
  "$2,500 – $5,000",
  "$5,000+",
];

type Phase = "form" | "review" | "success";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  eventDate: string;
  venue: string;
  guestCount: string;
  budget: string;
  styles: string[];
  message: string;
}

const EMPTY: FormState = {
  fullName: "", email: "", phone: "", eventDate: "", venue: "",
  guestCount: "", budget: "", styles: [], message: "",
};

export default function ConsultationForm() {
  const [phase, setPhase] = useState<Phase>("form");
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const today = usePhoenixDate();

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

  const toggleStyle = (s: string) =>
    setForm((f) => ({
      ...f,
      styles: f.styles.includes(s) ? f.styles.filter((x) => x !== s) : [...f.styles, s],
    }));

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (!form.fullName.trim()) errs.fullName = "Full name is required.";
    if (!form.email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Enter a valid email address.";
    if (form.phone && !/^[\d\s+\-().]{7,20}$/.test(form.phone)) errs.phone = "Enter a valid phone number.";
    if (!form.eventDate) errs.eventDate = "Event date is required.";
    else if (today && form.eventDate < today) errs.eventDate = "Event date cannot be in the past.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setPhase("review");
  };

  const onConfirm = () => {
    setPhase("success");
    setForm(EMPTY);
    setErrors({});
  };

  const inputCls = (hasError: boolean) =>
    `mt-2 w-full rounded-xl border bg-[#3D5746] px-4 py-3 text-sm text-[#FAF6F0] placeholder:text-[#FAF6F0]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] dark:bg-[#26312A] ${
      hasError ? "border-[#C2603F]" : "border-[#FAF6F0]/15"
    }`;

  return (
    <section id="consultation" className="scroll-mt-28 px-6 py-20 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-3xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">Consultation</p>
          <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">Request a Consultation</h2>
          <p className="mt-4 text-sm leading-relaxed text-[#FAF6F0]/70">
            Share a few details about your event and we&apos;ll be in touch to talk flowers.
          </p>
        </div>

        <div className="mt-12 rounded-[2rem] border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
          <AnimatePresence mode="wait" initial={false}>
            {/* ===== FORM ===== */}
            {phase === "form" && (
              <motion.form
                key="form"
                onSubmit={onSubmit}
                noValidate
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="w-name" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Full Name *</label>
                    <input id="w-name" type="text" value={form.fullName} onChange={(e) => set("fullName", e.target.value)}
                      aria-invalid={!!errors.fullName} aria-describedby={errors.fullName ? "err-w-name" : undefined}
                      className={inputCls(!!errors.fullName)} placeholder="Your full name" />
                    {errors.fullName && <p id="err-w-name" className="mt-2 text-xs text-[#C2603F]">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="w-email" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Email *</label>
                    <input id="w-email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)}
                      aria-invalid={!!errors.email} aria-describedby={errors.email ? "err-w-email" : undefined}
                      className={inputCls(!!errors.email)} placeholder="you@example.com" />
                    {errors.email && <p id="err-w-email" className="mt-2 text-xs text-[#C2603F]">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="w-phone" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Phone</label>
                    <input id="w-phone" type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)}
                      aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "err-w-phone" : undefined}
                      className={inputCls(!!errors.phone)} placeholder="(602) 555-0123" />
                    {errors.phone && <p id="err-w-phone" className="mt-2 text-xs text-[#C2603F]">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="w-date" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Event Date *</label>
                    <input id="w-date" type="date" min={today} value={form.eventDate} onChange={(e) => set("eventDate", e.target.value)}
                      aria-invalid={!!errors.eventDate} aria-describedby={errors.eventDate ? "err-w-date" : undefined}
                      className={inputCls(!!errors.eventDate)} />
                    {errors.eventDate && <p id="err-w-date" className="mt-2 text-xs text-[#C2603F]">{errors.eventDate}</p>}
                  </div>
                  <div>
                    <label htmlFor="w-venue" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Venue</label>
                    <input id="w-venue" type="text" value={form.venue} onChange={(e) => set("venue", e.target.value)}
                      className={inputCls(false)} placeholder="Ceremony / reception location" />
                  </div>
                  <div>
                    <label htmlFor="w-guests" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Guest Count</label>
                    <input id="w-guests" type="number" min={1} value={form.guestCount} onChange={(e) => set("guestCount", e.target.value)}
                      className={inputCls(false)} placeholder="Approximate number" />
                  </div>
                </div>

                <div>
                  <label htmlFor="w-budget" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">
                    Budget Range <span className="normal-case tracking-normal text-[#FAF6F0]/50">(preliminary preference — not a quote)</span>
                  </label>
                  <select id="w-budget" value={form.budget} onChange={(e) => set("budget", e.target.value)} className={inputCls(false)}>
                    <option value="">Select a range (optional)</option>
                    {BUDGET_OPTIONS.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>

                <fieldset>
                  <legend className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Style Preferences</legend>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {STYLE_OPTIONS.map((s) => {
                      const checked = form.styles.includes(s);
                      return (
                        <label key={s} className="cursor-pointer">
                          <input type="checkbox" checked={checked} onChange={() => toggleStyle(s)} className="peer sr-only" />
                          <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-[#FAF6F0] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#4E6B57] ${
                            checked ? "border-[#C2603F] bg-[#C2603F]/20 text-[#FAF6F0]" : "border-[#FAF6F0]/20 bg-[#FAF6F0]/5 text-[#FAF6F0]/75 hover:border-[#FAF6F0]/40"
                          }`}>
                            <span className={`flex h-4 w-4 items-center justify-center rounded-full border transition-all ${checked ? "border-[#C2603F] bg-[#C2603F]" : "border-[#FAF6F0]/30"}`}>
                              {checked && <Check className="h-2.5 w-2.5 text-white" strokeWidth={4} aria-hidden />}
                            </span>
                            {s}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="w-message" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Message</label>
                  <textarea id="w-message" rows={4} value={form.message} onChange={(e) => set("message", e.target.value)}
                    className={`${inputCls(false)} resize-none`} placeholder="Tell us about your vision, colours, or anything else." />
                </div>

                <button type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C2603F] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#C2603F]/30 transition-all hover:-translate-y-0.5 hover:bg-[#A84F32] sm:w-auto">
                  Review Request <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </motion.form>
            )}

            {/* ===== REVIEW ===== */}
            {phase === "review" && (
              <motion.div key="review" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }}>
                <h3 className="font-display text-2xl font-medium">Review Your Request</h3>
                <dl className="mt-6 space-y-3 text-sm">
                  <Row label="Name" value={form.fullName} />
                  <Row label="Email" value={form.email} />
                  {form.phone && <Row label="Phone" value={form.phone} />}
                  <Row label="Event Date" value={form.eventDate} />
                  {form.venue && <Row label="Venue" value={form.venue} />}
                  {form.guestCount && <Row label="Guests" value={form.guestCount} />}
                  {form.budget && <Row label="Budget (preference)" value={form.budget} />}
                  {form.styles.length > 0 && <Row label="Styles" value={form.styles.join(", ")} />}
                  {form.message && <Row label="Message" value={form.message} />}
                </dl>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button type="button" onClick={onConfirm}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C2603F] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-all hover:bg-[#A84F32]">
                    <Send className="h-4 w-4" aria-hidden /> Confirm Request
                  </button>
                  <button type="button" onClick={() => setPhase("form")}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF6F0]/25 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] transition-all hover:bg-[#FAF6F0]/10">
                    <ArrowLeft className="h-4 w-4" aria-hidden /> Edit Details
                  </button>
                </div>
              </motion.div>
            )}

            {/* ===== SUCCESS ===== */}
            {phase === "success" && (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="py-6 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#C2603F] shadow-lg shadow-[#C2603F]/30">
                  <Check className="h-8 w-8 text-white" strokeWidth={3} aria-hidden />
                </span>
                <h3 className="mt-6 font-display text-2xl font-medium sm:text-3xl">Thank you — your request is ready.</h3>
                <div className="mx-auto mt-5 max-w-md rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-5 text-left">
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#EAD9C7]" aria-hidden />
                    <p className="text-sm leading-relaxed text-[#FAF6F0]/80">
                      This is a concept request form. No consultation has been booked and no information has been sent to the shop. In a live version, our team would follow up by phone to discuss your event.
                    </p>
                  </div>
                </div>
                <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <button type="button" onClick={() => setPhase("form")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#C2603F] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-all hover:bg-[#A84F32]">
                    <RotateCcw className="h-4 w-4" aria-hidden /> Start Another Request
                  </button>
                  <a href="tel:+16024371230"
                    className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/25 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] transition-all hover:bg-[#FAF6F0]/10">
                    <Phone className="h-4 w-4" aria-hidden /> (602) 437-1230
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-[#FAF6F0]/10 pb-3 sm:flex-row sm:justify-between">
      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[#EAD9C7]">{label}</dt>
      <dd className="text-[#FAF6F0]/85 sm:text-right">{value}</dd>
    </div>
  );
}