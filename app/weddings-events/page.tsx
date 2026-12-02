import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Flower2, Church, GlassWater, Utensils, Sparkles, ArrowRight, Phone,
} from "lucide-react";
import WeddingGallery from "@/components/weddings/WeddingGallery";
import ConsultationForm from "@/components/weddings/ConsultationForm";

export const metadata: Metadata = {
  title: "Weddings & Events — Baseline Flowers",
  description:
    "Floral inspiration for weddings, gatherings and celebrations from Baseline Flowers, a family-owned florist in South Phoenix.",
};

const SERVICE_AREAS = [
  { icon: Flower2, title: "Wedding Bouquets", text: "Hand-tied bouquets for the couple and wedding party." },
  { icon: Church, title: "Ceremony Flowers", text: "Arrangements to frame the moment you say yes." },
  { icon: GlassWater, title: "Reception Arrangements", text: "Statement pieces and soft accents for the celebration." },
  { icon: Utensils, title: "Table Flowers", text: "Centrepieces and low arrangements for guest tables." },
  { icon: Sparkles, title: "Event Floral Details", text: "Small touches that tie the whole day together." },
];

export default function WeddingsEventsPage() {
  return (
    <div className="min-h-screen bg-[#4E6B57] text-[#FAF6F0] dark:bg-[#1E2620]">
      {/* ===== HERO ===== */}
      <section className="relative px-6 pt-36 pb-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">Weddings &amp; Events</p>
          <h1 className="mt-4 font-display text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
            Flowers for Moments Worth Celebrating
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#FAF6F0]/75">
            Explore floral inspiration for weddings, gatherings, and meaningful celebrations.
          </p>
          <a
            href="#consultation"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-[#C2603F] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#C2603F]/30 transition-all hover:-translate-y-0.5 hover:bg-[#A84F32]"
          >
            Request a Consultation
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </a>
        </div>

        <div className="mx-auto mt-14 max-w-5xl">
          <div className="relative aspect-[21/9] overflow-hidden rounded-[2rem] ring-1 ring-[#FAF6F0]/15">
            <Image
              src="/images/weddings/weddings.webp"
              alt="Bright, natural wedding flowers arranged for a celebration"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4E6B57]/40 via-transparent to-transparent dark:from-[#1E2620]/40" />
          </div>
        </div>
      </section>

      {/* ===== SERVICES INTRO ===== */}
      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">What We Can Help With</p>
            <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">Areas of Floral Inspiration</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#FAF6F0]/70">
              These are general directions we love to explore together — not fixed
              packages. Every event is shaped around your story and season.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICE_AREAS.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-6 backdrop-blur-sm transition-colors duration-500 hover:border-[#FAF6F0]/25">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FAF6F0]/10 text-[#EAD9C7]">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-medium">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#FAF6F0]/70">{s.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== GALLERY + LIGHTBOX ===== */}
      <WeddingGallery />

      {/* ===== CONSULTATION FORM ===== */}
      <ConsultationForm />

      {/* ===== CLOSING CTA ===== */}
      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-10 text-center backdrop-blur-sm sm:p-14">
          <h2 className="font-display text-3xl font-medium sm:text-4xl">Let&apos;s Talk About Your Event</h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#FAF6F0]/70">
            Prefer to talk it through? Call the shop and we&apos;ll happily chat about flowers.
          </p>
          <a
            href="tel:+16024371230"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#C2603F] px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#C2603F]/30 transition-all hover:-translate-y-0.5 hover:bg-[#A84F32]"
          >
            <Phone className="h-4 w-4" aria-hidden /> (602) 437-1230
          </a>
        </div>
      </section>
    </div>
  );
}