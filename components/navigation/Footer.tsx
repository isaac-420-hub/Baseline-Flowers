import Link from "next/link";
import {
  Leaf,
  MapPin,
  Phone,
  Mail,
  Navigation,
  Clock,
  ArrowUpRight,
  Flower2,
  Heart,
  ShoppingBag,
  MessageCircleQuestion,
} from "lucide-react";

/* ---------- Data ---------- */

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Our Story", href: "/our-story" },
  { label: "Sympathy", href: "/sympathy" },
  { label: "Weddings & Events", href: "/weddings-events" },
];

const CUSTOMER_LINKS = [
  { label: "Delivery & FAQ", href: "/delivery-faq", icon: MessageCircleQuestion },
  { label: "Contact & Visit", href: "/contact", icon: MapPin },
  { label: "Order Flowers", href: "/order", icon: ShoppingBag },
  { label: "Your Favourites", href: "/shop", icon: Heart },
];

const HOURS = [
  { day: "Monday – Wednesday", time: "9:30 AM – 3:30 PM" },
  { day: "Thursday – Friday", time: "9:30 AM – 5:00 PM" },
  { day: "Saturday", time: "9:30 AM – 12:30 PM" },
  { day: "Sunday", time: "Closed", closed: true },
];

/**
 * Baseline Flowers — Global Footer
 *
 * Server Component (no "use client") so it is present in the
 * initial HTML on every page, including the 404 page.
 *
 * Mandatory concept disclaimer is rendered at the very bottom
 * and must never be covered by floating bars or cookie banners.
 */
export default function Footer() {
  const year = 2026;

  return (
    <footer className="relative overflow-hidden bg-[#3D5746] text-[#FAF6F0] dark:bg-[#0F1311]">
      {/* Subtle top border */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FAF6F0]/15 to-transparent" />

      {/* Decorative glow */}
      <div aria-hidden className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-[#C2603F]/10 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#FAF6F0]/5 blur-3xl" />

      {/* ============ MAIN FOOTER ============ */}
      <div className="relative mx-auto max-w-[1440px] px-6 pt-20 pb-12 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* ---------- Column 1: Brand ---------- */}
          <div className="md:col-span-2 lg:col-span-1">
            <Link href="/" className="group inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#C2603F]/30 to-[#C2603F]/10 text-[#EAD9C7] transition-transform duration-300 group-hover:scale-110">
                <Leaf className="h-5 w-5" aria-hidden />
              </span>
              <div className="flex flex-col leading-tight">
                <span className="font-display text-xl font-semibold tracking-wide text-[#FAF6F0]">
                  Baseline Flowers
                </span>
                <span className="text-[0.65rem] uppercase tracking-[0.22em] text-[#FAF6F0]/60">
                  Phoenix · Family owned
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#FAF6F0]/75">
              A family flower shop rooted in South Phoenix, bringing meaningful
              flowers and a lasting local story to the community.
            </p>

            {/* Small brand flourish */}
            <div className="mt-6 flex items-center gap-2 text-[#FAF6F0]/40">
              <Flower2 className="h-4 w-4" aria-hidden />
              <span className="h-px w-12 bg-[#FAF6F0]/20" aria-hidden />
              <span className="text-[0.7rem] uppercase tracking-[0.2em]">
                Est. South Phoenix
              </span>
            </div>
          </div>

          {/* ---------- Column 2: Explore ---------- */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EAD9C7]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#FAF6F0]/75 transition-all duration-300 hover:text-[#FAF6F0] hover:translate-x-1"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:opacity-100" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ---------- Column 3: Customer Information ---------- */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EAD9C7]">
              Customer Information
            </h3>
            <ul className="mt-5 space-y-3">
              {CUSTOMER_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-sm text-[#FAF6F0]/75 transition-all duration-300 hover:text-[#FAF6F0]"
                    >
                      <Icon className="h-4 w-4 text-[#EAD9C7]/70 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* ---------- Column 4: Visit Us ---------- */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EAD9C7]">
              Visit Us
            </h3>

            <ul className="mt-5 space-y-4">
              {/* Address */}
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF6F0]/5 text-[#EAD9C7]">
                  <MapPin className="h-4 w-4" aria-hidden />
                </span>
                <div className="flex flex-col">
                  <span className="text-sm text-[#FAF6F0]/90">
                    3801 E. Baseline Road
                    <br />
                    Phoenix, AZ 85042
                  </span>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=3801+E+Baseline+Road+Phoenix+AZ+85042"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-[#EAD9C7] transition-colors hover:text-[#FAF6F0]"
                  >
                    Get Directions
                    <ArrowUpRight className="h-3 w-3" aria-hidden />
                  </a>
                </div>
              </li>

              {/* Phone */}
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF6F0]/5 text-[#EAD9C7]">
                  <Phone className="h-4 w-4" aria-hidden />
                </span>
                <a
                  href="tel:+16024371230"
                  className="text-sm text-[#FAF6F0]/90 transition-colors hover:text-[#EAD9C7]"
                >
                  (602) 437-1230
                </a>
              </li>

              {/* Email */}
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF6F0]/5 text-[#EAD9C7]">
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
                <a
                  href="mailto:baselineflowers@gmail.com"
                  className="break-all text-sm text-[#FAF6F0]/90 transition-colors hover:text-[#EAD9C7]"
                >
                  baselineflowers@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ============ HOURS ROW ============ */}
        <div className="mt-14 grid grid-cols-1 gap-8 rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-6 backdrop-blur-sm md:grid-cols-2 lg:grid-cols-[1fr_2fr] lg:p-8">
          <div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#EAD9C7]" aria-hidden />
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EAD9C7]">
                Opening Hours
              </h3>
            </div>
            <p className="mt-2 text-sm text-[#FAF6F0]/70">
              Walk-ins are always welcome during business hours.
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2">
            {HOURS.map((h) => (
              <li
                key={h.day}
                className={`flex items-center justify-between text-sm ${
                  h.closed
                    ? "text-[#C2603F]"
                    : "text-[#FAF6F0]/85"
                }`}
              >
                <span>{h.day}</span>
                <span className="font-medium">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ============ SOCIAL PLACEHOLDER ============ */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#FAF6F0]/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#FAF6F0]/50">
            [Social media links – confirm with client]
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#EAD9C7] transition-colors hover:text-[#FAF6F0]"
          >
            <Navigation className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
            Plan a visit
          </Link>
        </div>
      </div>

      {/* ============ FOOTER BOTTOM ============ */}
      <div className="border-t border-[#FAF6F0]/10 bg-[#2E4A3A]/50 dark:bg-[#0A0E0C]/60">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-6 py-6 text-center sm:flex-row sm:text-left sm:px-10 lg:px-12">
          <p className="text-xs text-[#FAF6F0]/60">
            © {year} Baseline Flowers. All rights reserved.
          </p>
          <p className="text-xs text-[#FAF6F0]/60">
            Concept design prepared by [Our Agency]. Not the official Baseline Flowers website.
          </p>
        </div>
      </div>
    </footer>
  );
}