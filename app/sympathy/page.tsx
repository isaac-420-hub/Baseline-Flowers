import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Home, Church, Phone, Flower2, Heart, Flower, Leaf, ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Sympathy Flowers — Baseline Flowers",
  description:
    "Thoughtful sympathy and funeral flowers from Baseline Flowers, a family-owned florist in South Phoenix. Gentle guidance for homes and services.",
};

const CATEGORIES = [
  {
    title: "Wreaths",
    description:
      "A circular tribute symbolising enduring remembrance, suited to services and memorials.",
    image: "/images/image 1.webp",
    icon: Flower2,
  },
  {
    title: "Hearts and Crosses",
    description:
      "Shaped tributes that express love and faith, often placed near the casket or altar.",
    image: "/images/image 2.webp",
    icon: Heart,
  },
  {
    title: "Sprays and Baskets",
    description:
      "Standing sprays and gathered baskets that offer comfort at a service or in the home.",
    image: "/images/image 3.webp",
    icon: Flower,
  },
  {
    title: "Casket Flowers",
    description:
      "Dignified arrangements designed to rest gently upon the casket.",
    image: "/images/image 4.webp",
    icon: Leaf,
  },
];

export default function SympathyPage() {
  return (
    <div className="min-h-screen bg-[#4E6B57] text-[#FAF6F0] dark:bg-[#1E2620]">
      {/* ============ HERO ============ */}
      <section className="relative px-6 pt-36 pb-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-[#C9D6CB]">
            Sympathy &amp; Funeral Flowers
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
            Flowers That Offer Comfort
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#FAF6F0]/70">
            Thoughtful floral arrangements can help express care, remembrance,
            and support during difficult moments.
          </p>
        </div>

        {/* Gentle hero photograph */}
        <div className="mx-auto mt-14 max-w-5xl">
          <div className="relative aspect-[21/9] overflow-hidden rounded-[2rem] ring-1 ring-[#FAF6F0]/15">
            <Image
              src="/images/Flower-bg-sys .webp"
              alt="Soft, muted white and green sympathy flowers arranged gently"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4E6B57]/50 via-transparent to-transparent dark:from-[#1E2620]/50" />
          </div>
        </div>
      </section>

      {/* ============ GUIDANCE: HOME OR SERVICE ============ */}
      <section className="px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-display text-3xl font-medium sm:text-4xl">
            Sending to a home or to a service?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-center text-sm leading-relaxed text-[#FAF6F0]/70">
            Both are meaningful gestures. Choose the path that fits your needs
            and we will help you from there.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* To a Home */}
            <div className="rounded-[1.75rem] border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-8 backdrop-blur-sm transition-colors duration-500 hover:border-[#FAF6F0]/25">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF6F0]/10 text-[#C9D6CB]">
                <Home className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-2xl font-medium">To a Home</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#FAF6F0]/70">
                Send a gentle arrangement directly to the family&apos;s home,
                offering comfort in the days that follow.
              </p>
              <Link
                href="/shop?occasion=sympathy"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-[#FAF6F0]/20 px-6 py-3 text-sm font-medium text-[#FAF6F0] transition-colors duration-300 hover:bg-[#FAF6F0]/30"
              >
                Explore Arrangements
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>

            {/* To a Service */}
            <div className="rounded-[1.75rem] border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-8 backdrop-blur-sm transition-colors duration-500 hover:border-[#FAF6F0]/25">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAF6F0]/10 text-[#C9D6CB]">
                <Church className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-2xl font-medium">To a Service</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#FAF6F0]/70">
                Choose tributes intended for a funeral or memorial service,
                from wreaths to casket flowers.
              </p>
              <a
                href="#sympathy-categories"
                className="group mt-6 inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/25 px-6 py-3 text-sm font-medium text-[#FAF6F0] transition-colors duration-300 hover:bg-[#FAF6F0]/10"
              >
                View Service Flowers
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CATEGORIES ============ */}
      <section id="sympathy-categories" className="scroll-mt-28 px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center font-display text-3xl font-medium sm:text-4xl">
            Sympathy Arrangements
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-center text-sm leading-relaxed text-[#FAF6F0]/70">
            Four thoughtful categories, each prepared with care and respect.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.title}
                  href="/shop?occasion=sympathy"
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 backdrop-blur-sm transition-colors duration-500 hover:border-[#FAF6F0]/25"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={`${cat.title} sympathy arrangement`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF6F0]/10 text-[#C9D6CB]">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-medium">{cat.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#FAF6F0]/70">
                      {cat.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#C9D6CB] transition-colors group-hover:text-[#FAF6F0]">
                      View arrangements
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ GENTLE ASSISTANCE ============ */}
      <section className="px-6 py-24 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-2xl rounded-[2rem] border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-10 text-center backdrop-blur-sm sm:p-14">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FAF6F0]/10 text-[#C9D6CB]">
            <Phone className="h-6 w-6" aria-hidden />
          </span>
          <h2 className="mt-6 font-display text-3xl font-medium sm:text-4xl">
            Need a Little Guidance?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#FAF6F0]/70">
            If you are unsure which arrangement is appropriate, you can call the
            shop to discuss your request.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3">
            <a
              href="tel:+16024371230"
              className="inline-flex items-center gap-2 rounded-full bg-[#FAF6F0]/20 px-8 py-3.5 text-sm font-medium text-[#FAF6F0] transition-colors duration-300 hover:bg-[#FAF6F0]/30"
            >
              <Phone className="h-4 w-4" aria-hidden />
              Call the Shop
            </a>
            <a
              href="tel:+16024371230"
              className="text-sm text-[#FAF6F0]/70 transition-colors hover:text-[#FAF6F0]"
            >
              (602) 437-1230
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}