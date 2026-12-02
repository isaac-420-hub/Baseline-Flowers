"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Heart,
  ShoppingBag,
} from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import FavouritesPanel from "./FavouritesPanel";
import { useFavourites } from "@/hooks/useFavourites";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Our Story", href: "/our-story" },
  { label: "Sympathy", href: "/sympathy" },
  { label: "Weddings & Events", href: "/weddings-events" },
  { label: "Delivery & FAQ", href: "/delivery-faq" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [favouritesOpen, setFavouritesOpen] = useState(false);
  const { favourites, removeFavourite, count } = useFavourites();

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMobileOpen(false), [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Close on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setFavouritesOpen(false);
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#4E6B57]/90 backdrop-blur-xl shadow-[0_8px_32px_-12px_rgba(0,0,0,0.2)] dark:bg-[#1E2620]/90"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1550px] items-center px-4 sm:px-6 lg:px-8">
          {/* ========== LOGO ========== */}
          <Link
            href="/"
            className="group flex shrink-0 flex-col transition-opacity hover:opacity-80"
          >
            <span className="font-display text-[1.35rem] font-semibold leading-tight tracking-wide text-[#FAF6F0]">
              Baseline Flowers
            </span>
            <span className="text-[0.6rem] uppercase leading-tight tracking-[0.22em] text-[#FAF6F0]/60">
              Phoenix · Family owned
            </span>
          </Link>

          {/* ========== NAV LINKS — فقط دسکتاپ ========== */}
          <nav className="hidden flex-1 items-center justify-center lg:flex" aria-label="Main navigation">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`block whitespace-nowrap rounded-full px-4 py-2 text-[0.78rem] font-medium uppercase tracking-[0.06em] transition-all duration-300 ${
                        isActive
                          ? "bg-[#FAF6F0]/15 text-[#FAF6F0]"
                          : "text-[#FAF6F0]/80 hover:bg-[#FAF6F0]/10 hover:text-[#FAF6F0]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* ========== RIGHT ACTIONS ========== */}
          <div className="ml-auto flex shrink-0 items-center gap-2.5 lg:ml-6">
            {/* Favourites */}
            <button
              onClick={() => setFavouritesOpen(true)}
              aria-label={`Open favourites (${count} items)`}
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF6F0]/20 text-[#FAF6F0] transition-all duration-300 hover:border-[#FAF6F0]/40 hover:bg-[#FAF6F0]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
            >
              <Heart className="h-[18px] w-[18px]" aria-hidden />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#C2603F] text-[0.6rem] font-bold text-white ring-2 ring-[#4E6B57] dark:ring-[#1E2620]">
                  {count}
                </span>
              )}
            </button>

            {/* Theme toggle */}
            <ThemeToggle />

            {/* Phone (desktop) */}
            <a
              href="tel:+16024371230"
              className="hidden items-center gap-2 rounded-full border border-[#FAF6F0]/20 px-4 py-2 text-[0.78rem] font-medium text-[#FAF6F0] transition-all duration-300 hover:border-[#FAF6F0]/40 hover:bg-[#FAF6F0]/10 xl:flex"
            >
              <Phone className="h-[15px] w-[15px]" aria-hidden />
              (602) 437-1230
            </a>

            {/* Shop CTA (desktop) */}
            <Link
              href="/shop"
              className="hidden items-center gap-2 rounded-full bg-[#C2603F] px-5 py-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.1em] text-white shadow-lg shadow-[#C2603F]/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A84F32] hover:shadow-xl hover:shadow-[#C2603F]/35 lg:flex"
            >
              <ShoppingBag className="h-[15px] w-[15px]" aria-hidden />
              Shop Flowers
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF6F0]/20 text-[#FAF6F0] transition-all duration-300 hover:border-[#FAF6F0]/40 hover:bg-[#FAF6F0]/10 lg:hidden"
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="h-5 w-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="h-5 w-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[55] bg-black/40 backdrop-blur-sm lg:hidden"
              aria-hidden
            />
            <motion.nav
              id="mobile-menu"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed left-4 right-4 top-20 z-[60] max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-[#FAF6F0]/10 bg-[#4E6B57]/95 p-6 shadow-2xl backdrop-blur-xl lg:hidden dark:bg-[#1E2620]/95"
              aria-label="Mobile navigation"
            >
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className={`block rounded-xl px-4 py-3 text-[0.9rem] font-medium uppercase tracking-[0.08em] transition-all duration-200 ${
                          isActive
                            ? "bg-[#FAF6F0]/15 text-[#EAD9C7]"
                            : "text-[#FAF6F0]/85 hover:bg-[#FAF6F0]/10 hover:text-[#FAF6F0]"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-6 space-y-3 border-t border-[#FAF6F0]/10 pt-6">
                <a
                  href="tel:+16024371230"
                  className="flex items-center justify-center gap-2 rounded-full border border-[#FAF6F0]/20 px-4 py-3 text-sm font-medium text-[#FAF6F0] transition-colors hover:bg-[#FAF6F0]/10"
                >
                  <Phone className="h-4 w-4" />
                  (602) 437-1230
                </a>
                <Link
                  href="/shop"
                  className="flex items-center justify-center gap-2 rounded-full bg-[#C2603F] px-4 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#A84F32]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Shop Flowers
                </Link>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>

      {/* Favourites Panel */}
      <FavouritesPanel
        isOpen={favouritesOpen}
        onClose={() => setFavouritesOpen(false)}
        favourites={favourites}
        onRemove={removeFavourite}
      />
    </>
  );
}