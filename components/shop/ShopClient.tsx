"use client";

import { useMemo, useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart, ArrowRight, SlidersHorizontal, X, RotateCcw, Flower2, Info,
  Check, ChevronDown, Lock, Sparkles, ArrowUp, ArrowDown,
} from "lucide-react";
import {
  PRODUCTS, OCCASION_OPTIONS, COLOUR_OPTIONS, hasConfirmedPrices,
  type Product, type Occasion, type Colour,
} from "@/data/products";
import { useFavourites } from "@/hooks/useFavourites";

const PRICE_ENABLED = hasConfirmedPrices();

type SortKey = "featured" | "price-asc" | "price-desc";

const SORT_OPTIONS: { value: SortKey; label: string; icon: typeof Sparkles; disabled: boolean }[] = [
  { value: "featured", label: "Featured", icon: Sparkles, disabled: false },
  { value: "price-asc", label: "Price: Low to High", icon: ArrowUp, disabled: !PRICE_ENABLED },
  { value: "price-desc", label: "Price: High to Low", icon: ArrowDown, disabled: !PRICE_ENABLED },
];

/* ============================================================
   Circular animated checkbox (replaces native square checkbox)
   ============================================================ */
function CircleCheck({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden
      className={`relative flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-[#FAF6F0] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#3D5746] ${
        checked
          ? "border-[#C2603F] bg-[#C2603F] shadow-[0_0_14px_rgba(194,96,63,0.55)]"
          : "border-[#FAF6F0]/30 bg-transparent group-hover:border-[#EAD9C7]/80 group-hover:scale-110"
      }`}
    >
      <motion.span
        initial={false}
        animate={{ scale: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 520, damping: 26 }}
        className="flex items-center justify-center"
      >
        <Check className="h-3 w-3 text-white" strokeWidth={3.5} />
      </motion.span>
      {/* soft pulse ring when selected */}
      <AnimatePresence>
        {checked && (
          <motion.span
            initial={{ scale: 0.6, opacity: 0.7 }}
            animate={{ scale: 1.7, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="absolute inset-0 rounded-full border-2 border-[#C2603F]"
          />
        )}
      </AnimatePresence>
    </span>
  );
}

/* ============================================================
   Custom glass sort dropdown (replaces native <select>)
   ============================================================ */
function SortDropdown({ value, onChange }: { value: SortKey; onChange: (v: SortKey) => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = SORT_OPTIONS.find((o) => o.value === value) ?? SORT_OPTIONS[0];

  // Close on outside click + Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); buttonRef.current?.focus(); }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const focusOption = (i: number) => optionRefs.current[i]?.focus();

  const onButtonKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen(true);
      requestAnimationFrame(() => focusOption(0));
    }
  };

  const onOptionKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key === "ArrowDown") { e.preventDefault(); focusOption(Math.min(i + 1, SORT_OPTIONS.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); focusOption(Math.max(i - 1, 0)); }
    if (e.key === "Home") { e.preventDefault(); focusOption(0); }
    if (e.key === "End") { e.preventDefault(); focusOption(SORT_OPTIONS.length - 1); }
  };

  const select = (v: SortKey, disabled: boolean) => {
    if (disabled) return;
    onChange(v);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const ActiveIcon = active.icon;

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onButtonKey}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Sort products: ${active.label}`}
        className={`group flex items-center gap-2.5 rounded-full border px-5 py-2.5 text-sm font-medium backdrop-blur-md transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] ${
          open
            ? "border-[#EAD9C7]/60 bg-[#FAF6F0]/15 text-[#FAF6F0] shadow-lg shadow-[#C2603F]/10"
            : "border-[#FAF6F0]/20 bg-[#FAF6F0]/5 text-[#FAF6F0]/90 hover:border-[#FAF6F0]/40 hover:bg-[#FAF6F0]/10"
        }`}
      >
        <ActiveIcon className="h-4 w-4 text-[#EAD9C7]" aria-hidden />
        <span className="whitespace-nowrap">{active.label}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
          <ChevronDown className="h-4 w-4 text-[#FAF6F0]/60" aria-hidden />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="listbox"
            aria-label="Sort options"
            className="absolute right-0 top-full z-40 mt-3 w-64 origin-top-right overflow-hidden rounded-2xl border border-[#FAF6F0]/15 bg-[#3D5746]/95 shadow-2xl shadow-black/30 backdrop-blur-xl dark:bg-[#26312A]/95"
          >
            <div className="p-2">
              {SORT_OPTIONS.map((opt, i) => {
                const Icon = opt.icon;
                const selected = opt.value === value;
                return (
                  <motion.button
                    key={opt.value}
                    ref={(el) => { optionRefs.current[i] = el; }}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.05 }}
                    role="option"
                    aria-selected={selected}
                    aria-disabled={opt.disabled}
                    onClick={() => select(opt.value, opt.disabled)}
                    onKeyDown={(e) => onOptionKey(e, i)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-sm transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FAF6F0] ${
                      opt.disabled
                        ? "cursor-not-allowed text-[#FAF6F0]/35"
                        : selected
                          ? "bg-[#C2603F]/20 text-[#FAF6F0]"
                          : "text-[#FAF6F0]/80 hover:bg-[#FAF6F0]/10 hover:text-[#FAF6F0] hover:translate-x-0.5"
                    }`}
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${selected ? "bg-[#C2603F] text-white" : "bg-[#FAF6F0]/10 text-[#EAD9C7]"}`}>
                      {opt.disabled ? <Lock className="h-3.5 w-3.5" aria-hidden /> : <Icon className="h-4 w-4" aria-hidden />}
                    </span>
                    <span className="flex-1">{opt.label}</span>
                    {selected && (
                      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 25 }}>
                        <Check className="h-4 w-4 text-[#EAD9C7]" strokeWidth={3} aria-hidden />
                      </motion.span>
                    )}
                  </motion.button>
                );
              })}
            </div>
            {!PRICE_ENABLED && (
              <p className="border-t border-[#FAF6F0]/10 px-4 py-3 text-[0.7rem] leading-relaxed text-[#FAF6F0]/50">
                Price sorting unlocks once prices are confirmed with the client.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   Product card
   ============================================================ */
function ProductCard({ product, index }: { product: Product; index: number }) {
  const { isFavourite, addFavourite, removeFavourite } = useFavourites();
  const fav = isFavourite(product.id);

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (fav) removeFavourite(product.id);
    else addFavourite({ id: product.id, name: product.name, image: product.image, priceLabel: product.priceLabel });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.3) }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-[#FAF6F0]/25 hover:shadow-2xl hover:shadow-[#C2603F]/20"
    >
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E2620]/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <span className="absolute left-3 top-3 rounded-full border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-[#FAF6F0] backdrop-blur-md">
            {product.category}
          </span>
          {!product.verified && (
            <span className="absolute bottom-3 left-3 rounded-full bg-[#1E2620]/70 px-2.5 py-1 text-[0.65rem] uppercase tracking-[0.08em] text-[#FAF6F0]/80 backdrop-blur-md">
              Sample
            </span>
          )}
        </div>
      </Link>

      <motion.button
        onClick={toggle}
        whileTap={{ scale: 0.85 }}
        aria-label={fav ? `Remove ${product.name} from favourites` : `Add ${product.name} to favourites`}
        aria-pressed={fav}
        className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 ${
          fav ? "bg-[#C2603F] text-white shadow-lg shadow-[#C2603F]/40" : "border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 text-[#FAF6F0] hover:bg-[#C2603F] hover:border-[#C2603F]"
        }`}
      >
        <motion.span key={String(fav)} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 22 }}>
          <Heart className="h-4 w-4" fill={fav ? "currentColor" : "none"} aria-hidden />
        </motion.span>
      </motion.button>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-medium text-[#FAF6F0] transition-colors group-hover:text-[#EAD9C7]">
          {product.name}
        </h3>
        <p className="mt-1 text-xs uppercase tracking-[0.1em] text-[#FAF6F0]/60">
          {OCCASION_OPTIONS.find((o) => o.value === product.occasion)?.label}
        </p>
        <p className="mt-3 text-sm font-semibold text-[#EAD9C7]">{product.priceLabel}</p>
        <Link
          href={`/product/${product.id}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#FAF6F0]/80 transition-all hover:text-[#EAD9C7] hover:gap-2.5"
        >
          View Details <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>
    </motion.article>
  );
}

/* ============================================================
   Filter panel (sidebar + mobile drawer)
   ============================================================ */
function FilterPanel({
  occasions, colours, onToggleOccasion, onToggleColour, onReset,
}: {
  occasions: Occasion[];
  colours: Colour[];
  onToggleOccasion: (v: Occasion) => void;
  onToggleColour: (v: Colour) => void;
  onReset: () => void;
}) {
  return (
    <div className="space-y-8">
      {/* Occasion */}
      <fieldset>
        <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EAD9C7]">Occasion</legend>
        <div className="mt-4 space-y-1">
          {OCCASION_OPTIONS.map((o) => {
            const checked = occasions.includes(o.value);
            return (
              <label
                key={o.value}
                className={`group flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-300 ${
                  checked ? "bg-[#C2603F]/15 text-[#FAF6F0]" : "text-[#FAF6F0]/80 hover:bg-[#FAF6F0]/5 hover:text-[#FAF6F0] hover:translate-x-0.5"
                }`}
              >
                <input type="checkbox" checked={checked} onChange={() => onToggleOccasion(o.value)} className="peer sr-only" />
                <CircleCheck checked={checked} />
                <span className="flex-1">{o.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Colour */}
      <fieldset>
        <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EAD9C7]">Colour</legend>
        <div className="mt-4 space-y-1">
          {COLOUR_OPTIONS.map((c) => {
            const checked = colours.includes(c.value);
            return (
              <label
                key={c.value}
                className={`group flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-300 ${
                  checked ? "bg-[#C2603F]/15 text-[#FAF6F0]" : "text-[#FAF6F0]/80 hover:bg-[#FAF6F0]/5 hover:text-[#FAF6F0] hover:translate-x-0.5"
                }`}
              >
                <input type="checkbox" checked={checked} onChange={() => onToggleColour(c.value)} className="peer sr-only" />
                <CircleCheck checked={checked} />
                <motion.span
                  animate={{ scale: checked ? 1.15 : 1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  className={`h-4 w-4 rounded-full border ${checked ? "border-[#FAF6F0]/60 shadow-[0_0_8px_rgba(250,246,240,0.3)]" : "border-[#FAF6F0]/20"}`}
                  style={{ background: c.swatch }}
                  aria-hidden
                />
                <span className="flex-1">{c.label}</span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Price range */}
      <fieldset>
        <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EAD9C7]">Price Range</legend>
        {PRICE_ENABLED ? (
          <p className="mt-3 text-sm text-[#FAF6F0]/70">Price controls active.</p>
        ) : (
          <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-3 text-xs leading-relaxed text-[#FAF6F0]/70">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#EAD9C7]" aria-hidden />
            Price filtering will be available once prices are confirmed with the client.
          </div>
        )}
      </fieldset>

      <motion.button
        onClick={onReset}
        whileTap={{ scale: 0.96 }}
        className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] transition-all hover:border-[#FAF6F0]/40 hover:bg-[#FAF6F0]/10"
      >
        <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset Filters
      </motion.button>
    </div>
  );
}

/* ============================================================
   Main
   ============================================================ */
export default function ShopClient() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawerOpen]);

  const occasions = (searchParams.get("occasion")?.split(",").filter(Boolean) ?? []) as Occasion[];
  const colours = (searchParams.get("color")?.split(",").filter(Boolean) ?? []) as Colour[];
  const sort = (searchParams.get("sort") as SortKey) || "featured";

  const updateParams = useCallback((mutate: (p: URLSearchParams) => void) => {
    const p = new URLSearchParams(searchParams.toString());
    mutate(p);
    const qs = p.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [searchParams, pathname, router]);

  const toggleOccasion = (v: Occasion) =>
    updateParams((p) => {
      const list = new Set(occasions);
      if (list.has(v)) list.delete(v); else list.add(v);
      if (list.size) p.set("occasion", [...list].join(",")); else p.delete("occasion");
    });

  const toggleColour = (v: Colour) =>
    updateParams((p) => {
      const list = new Set(colours);
      if (list.has(v)) list.delete(v); else list.add(v);
      if (list.size) p.set("color", [...list].join(",")); else p.delete("color");
    });

  const setSort = (v: SortKey) =>
    updateParams((p) => (v === "featured" ? p.delete("sort") : p.set("sort", v)));

  const reset = () => router.replace(pathname, { scroll: false });

  const results = useMemo(() => {
    let list = PRODUCTS.filter(
      (p) =>
        (occasions.length === 0 || occasions.includes(p.occasion)) &&
        (colours.length === 0 || colours.includes(p.color))
    );
    if (sort === "featured") list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    else if (PRICE_ENABLED && sort === "price-asc") list = [...list].sort((a, b) => (a.price ?? 0) - (b.price ?? 0));
    else if (PRICE_ENABLED && sort === "price-desc") list = [...list].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    return list;
  }, [occasions, colours, sort]);

  return (
    <div className="relative min-h-screen bg-[#4E6B57] pt-28 pb-20 text-[#FAF6F0] dark:bg-[#1E2620]">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-[#C2603F]/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#FAF6F0]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        <motion.header initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">Our Catalogue</p>
          <h1 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">Find the Perfect Flowers</h1>
          <p className="mt-4 text-base leading-relaxed text-[#FAF6F0]/75">
            Explore thoughtful floral arrangements for celebrations, meaningful moments, and everyday gestures.
          </p>
        </motion.header>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-3xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-6 backdrop-blur-sm">
              <FilterPanel occasions={occasions} colours={colours} onToggleOccasion={toggleOccasion} onToggleColour={toggleColour} onReset={reset} />
            </div>
          </aside>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p aria-live="polite" className="text-sm text-[#FAF6F0]/80">
                Showing <span className="font-semibold text-[#FAF6F0]">{results.length}</span> of {PRODUCTS.length}
              </p>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setDrawerOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/20 px-4 py-2.5 text-sm font-medium text-[#FAF6F0] transition-all hover:bg-[#FAF6F0]/10 lg:hidden"
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden /> Filters
                </button>
                <SortDropdown value={sort} onChange={setSort} />
              </div>
            </div>

            {!PRICE_ENABLED && (
              <p className="mt-3 flex items-center gap-2 text-xs text-[#FAF6F0]/60">
                <Info className="h-3.5 w-3.5" aria-hidden />
                Price sorting becomes available after prices are provided by the client.
              </p>
            )}

            {results.length > 0 ? (
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {results.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
              </div>
            ) : (
              <div className="mt-16 flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#FAF6F0]/20 bg-[#FAF6F0]/5 p-16 text-center">
                <Flower2 className="mb-4 h-12 w-12 text-[#FAF6F0]/30" aria-hidden />
                <p className="font-display text-2xl text-[#FAF6F0]/80">No flowers found for these filters.</p>
                <button onClick={reset} className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C2603F] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-all hover:-translate-y-0.5 hover:bg-[#A84F32]">
                  <RotateCcw className="h-4 w-4" aria-hidden /> Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawerOpen(false)} className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm lg:hidden" aria-hidden />
            <motion.div
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-y-0 left-0 z-[70] w-[300px] max-w-[85vw] overflow-y-auto border-r border-[#FAF6F0]/10 bg-[#3D5746] p-6 backdrop-blur-xl dark:bg-[#26312A] lg:hidden"
              role="dialog" aria-label="Filters"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-xl text-[#FAF6F0]">Filters</h2>
                <button onClick={() => setDrawerOpen(false)} aria-label="Close filters" className="flex h-9 w-9 items-center justify-center rounded-full text-[#FAF6F0]/70 hover:bg-[#FAF6F0]/10">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <FilterPanel occasions={occasions} colours={colours} onToggleOccasion={toggleOccasion} onToggleColour={toggleColour} onReset={reset} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}