"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ArrowRight, ShoppingBag } from "lucide-react";
import { getFeaturedProducts, type Product } from "@/data/products";
import { useFavourites } from "@/hooks/useFavourites";

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { isFavourite, addFavourite, removeFavourite } = useFavourites();
  const favourite = isFavourite(product.id);

  const handleHeart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (favourite) removeFavourite(product.id);
    else addFavourite({ id: product.id, name: product.name, image: product.image, priceLabel: product.priceLabel });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 backdrop-blur-sm transition-all duration-500 hover:border-[#FAF6F0]/25 hover:shadow-2xl hover:shadow-[#C2603F]/20"
    >
      <Link href={`/product?id=${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E2620]/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          
          {/* Occasion tag with glass effect */}
          <span className="absolute left-3 top-3 rounded-full border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 px-3 py-1.5 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-[#FAF6F0] backdrop-blur-md shadow-lg">
            {product.category}
          </span>
        </div>
      </Link>

      {/* Heart button */}
      <motion.button
        onClick={handleHeart}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.9 }}
        aria-label={favourite ? `Remove ${product.name} from favourites` : `Add ${product.name} to favourites`}
        aria-pressed={favourite}
        className={`absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 ${
          favourite
            ? "bg-[#C2603F] text-white shadow-lg shadow-[#C2603F]/40"
            : "border border-[#FAF6F0]/20 bg-[#FAF6F0]/10 text-[#FAF6F0] hover:bg-[#C2603F] hover:text-white hover:border-[#C2603F]"
        }`}
      >
        <Heart className="h-4 w-4" fill={favourite ? "currentColor" : "none"} aria-hidden />
      </motion.button>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-medium text-[#FAF6F0] transition-colors duration-300 group-hover:text-[#EAD9C7]">
          {product.name}
        </h3>
        <p className="mt-1.5 text-xs uppercase tracking-[0.1em] text-[#FAF6F0]/60">
          {product.color}
        </p>
        <p className="mt-3 text-sm font-semibold text-[#EAD9C7]">
          {product.priceLabel}
        </p>
        <Link
          href={`/product?id=${product.id}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#FAF6F0]/80 transition-all duration-300 hover:text-[#EAD9C7] group-hover:gap-2.5"
        >
          View Details
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.article>
  );
}

export default function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <section className="relative overflow-hidden bg-[#4E6B57] py-24 dark:bg-[#1E2620]">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-[#C2603F]/10 blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-[#FAF6F0]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">
            From Our Shop
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium leading-tight text-[#FAF6F0] sm:text-5xl lg:text-6xl">
            Handpicked Favorites
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#FAF6F0]/75">
            Explore a few of the arrangements available at Baseline Flowers.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 rounded-full bg-[#C2603F] px-8 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#C2603F]/30 transition-all duration-300 hover:-translate-y-1 hover:bg-[#A84F32] hover:shadow-xl hover:shadow-[#C2603F]/50"
          >
            <ShoppingBag className="h-4 w-4 transition-transform group-hover:rotate-12" aria-hidden />
            View All Flowers
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}