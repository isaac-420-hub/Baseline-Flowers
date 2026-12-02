"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Heart, ShoppingBag, ArrowRight, ArrowLeft, Check, Info, ChevronRight, Sparkles,
} from "lucide-react";
import {
  OCCASION_OPTIONS, type Product, type ProductSize,
} from "@/data/products";
import { useFavourites } from "@/hooks/useFavourites";

const SIZE_DESCRIPTIONS: Record<ProductSize["label"], string> = {
  Standard: "The essential size for this arrangement.",
  Deluxe: "A more generous size for added presence.",
  Premium: "The most generous size for a standout gesture.",
};

function RelatedCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-[#FAF6F0]/25 hover:shadow-2xl hover:shadow-[#C2603F]/20"
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-medium text-[#FAF6F0] transition-colors group-hover:text-[#EAD9C7]">
          {product.name}
        </h3>
        <p className="mt-2 text-sm font-semibold text-[#EAD9C7]">{product.priceLabel}</p>
      </div>
    </Link>
  );
}

export default function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const [size, setSize] = useState<ProductSize["label"]>("Standard");
  const [activeImage, setActiveImage] = useState(0);
  const { isFavourite, addFavourite, removeFavourite } = useFavourites();
  const fav = isFavourite(product.id);

  const images = [product.image];
  const occasionLabel =
    OCCASION_OPTIONS.find((o) => o.value === product.occasion)?.label ?? product.occasion;

  const toggleFavourite = () => {
    if (fav) removeFavourite(product.id);
    else
      addFavourite({
        id: product.id,
        name: product.name,
        image: product.image,
        priceLabel: product.priceLabel,
      });
  };

  return (
    <div className="relative min-h-screen bg-[#4E6B57] pt-28 pb-20 text-[#FAF6F0] dark:bg-[#1E2620]">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-[#C2603F]/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#FAF6F0]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#FAF6F0]/60">
            <li><Link href="/" className="transition-colors hover:text-[#FAF6F0]">Home</Link></li>
            <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
            <li><Link href="/shop" className="transition-colors hover:text-[#FAF6F0]">Shop</Link></li>
            <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
            <li>
              <Link href={`/shop?occasion=${product.occasion}`} className="transition-colors hover:text-[#FAF6F0]">
                {occasionLabel}
              </Link>
            </li>
            <li aria-hidden><ChevronRight className="h-3.5 w-3.5" /></li>
            <li aria-current="page" className="text-[#FAF6F0]">{product.name}</li>
          </ol>
        </nav>

        <Link
          href="/shop"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#EAD9C7] transition-all hover:gap-3 hover:text-[#FAF6F0]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back to Shop
        </Link>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT — image */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 shadow-2xl ring-1 ring-[#FAF6F0]/10">
              <Image
                src={images[activeImage]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {product.featured && (
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 px-3 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-[#FAF6F0] backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 text-[#EAD9C7]" aria-hidden /> Featured
                </span>
              )}
            </div>

            {/* Thumbnails only if multiple images exist */}
            {images.length > 1 && (
              <div className="mt-4 flex gap-3">
                {images.map((img, i) => (
                  <button
                    key={img}
                    onClick={() => setActiveImage(i)}
                    aria-label={`View image ${i + 1}`}
                    aria-current={i === activeImage}
                    className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 transition-all ${
                      i === activeImage ? "border-[#C2603F]" : "border-[#FAF6F0]/15 hover:border-[#FAF6F0]/40"
                    }`}
                  >
                    <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* RIGHT — details */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-[#FAF6F0]">
                {product.category}
              </span>
              <span className="rounded-full border border-[#EAD9C7]/30 bg-[#EAD9C7]/10 px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-[#EAD9C7]">
                {occasionLabel}
              </span>
            </div>

            <h1 className="mt-4 font-display text-4xl font-medium leading-tight sm:text-5xl">
              {product.name}
            </h1>

            <p className="mt-4 text-2xl font-semibold text-[#EAD9C7]">{product.priceLabel}</p>

            <p className="mt-5 text-base leading-relaxed text-[#FAF6F0]/80">
              {product.description}
            </p>

            {/* Size selector */}
            <fieldset className="mt-8">
              <legend className="text-xs font-semibold uppercase tracking-[0.2em] text-[#EAD9C7]">
                Choose a Size
              </legend>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {product.sizes.map((s) => {
                  const selected = size === s.label;
                  return (
                    <label key={s.label} className="group cursor-pointer">
                      <input
                        type="radio"
                        name="size"
                        value={s.label}
                        checked={selected}
                        onChange={() => setSize(s.label)}
                        className="peer sr-only"
                      />
                      <div
                        className={`relative flex h-full flex-col rounded-2xl border p-4 transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-[#FAF6F0] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#4E6B57] ${
                          selected
                            ? "border-[#C2603F] bg-[#C2603F]/15 shadow-lg shadow-[#C2603F]/20"
                            : "border-[#FAF6F0]/15 bg-[#FAF6F0]/5 hover:border-[#FAF6F0]/35 hover:bg-[#FAF6F0]/10"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-lg text-[#FAF6F0]">{s.label}</span>
                          <span
                            className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all ${
                              selected ? "border-[#C2603F] bg-[#C2603F]" : "border-[#FAF6F0]/30"
                            }`}
                          >
                            {selected && <Check className="h-3 w-3 text-white" strokeWidth={3.5} aria-hidden />}
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#FAF6F0]/65">
                          {SIZE_DESCRIPTIONS[s.label]}
                        </p>
                        <p className="mt-3 text-xs font-semibold text-[#EAD9C7]">{s.priceLabel}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Price confirmation notice */}
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-4 text-sm leading-relaxed text-[#FAF6F0]/75">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#EAD9C7]" aria-hidden />
              <p>
                Prices are not yet published online. We will confirm the price and
                payment with you by phone when you place your order.
              </p>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href={`/order?product=${product.id}&size=${size}`}
                className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#C2603F] px-7 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#C2603F]/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A84F32] hover:shadow-xl hover:shadow-[#C2603F]/40"
              >
                <ShoppingBag className="h-4 w-4 transition-transform group-hover:rotate-12" aria-hidden />
                Order This
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>

              <motion.button
                onClick={toggleFavourite}
                whileTap={{ scale: 0.95 }}
                aria-pressed={fav}
                aria-label={fav ? "Remove from favourites" : "Add to favourites"}
                className={`inline-flex items-center justify-center gap-2 rounded-full border px-7 py-4 text-sm font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                  fav
                    ? "border-[#C2603F] bg-[#C2603F]/15 text-[#FAF6F0]"
                    : "border-[#FAF6F0]/25 text-[#FAF6F0] hover:border-[#FAF6F0]/50 hover:bg-[#FAF6F0]/10"
                }`}
              >
                <Heart className="h-4 w-4" fill={fav ? "currentColor" : "none"} aria-hidden />
                {fav ? "Saved" : "Save"}
              </motion.button>
            </div>

            {/* Availability disclaimer */}
            <p className="mt-6 text-xs leading-relaxed text-[#FAF6F0]/55">
              Availability and final pricing are confirmed by phone when you place
              your order. Same-day options depend on the season and are confirmed
              with the shop.
            </p>
          </motion.div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-24" aria-labelledby="related-heading">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">
                  More to Explore
                </p>
                <h2 id="related-heading" className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                  You May Also Like
                </h2>
              </div>
              <Link href="/shop" className="hidden items-center gap-1.5 text-sm font-medium text-[#EAD9C7] transition-all hover:gap-2.5 hover:text-[#FAF6F0] sm:inline-flex">
                View All <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <RelatedCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}