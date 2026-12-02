"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Heart, ShoppingBag, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { FavouriteItem } from "@/hooks/useFavourites";

interface FavouritesPanelProps {
  isOpen: boolean;
  onClose: () => void;
  favourites: FavouriteItem[];
  onRemove: (id: string) => void;
}

export default function FavouritesPanel({
  isOpen,
  onClose,
  favourites,
  onRemove,
}: FavouritesPanelProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/20 backdrop-blur-sm"
            aria-hidden
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-4 top-24 z-[70] w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-[#FAF6F0]/20 bg-[#4E6B57]/95 p-5 shadow-2xl backdrop-blur-xl sm:right-10 dark:bg-[#1E2620]/95 dark:border-[#F3EFE6]/10"
            role="dialog"
            aria-label="Favourites panel"
          >
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-[#EAD9C7]" fill="currentColor" aria-hidden />
                <h3 className="font-display text-lg font-semibold text-[#FAF6F0]">
                  Your Favourites
                </h3>
                {favourites.length > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C2603F] px-1.5 text-[0.65rem] font-bold text-white">
                    {favourites.length}
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                aria-label="Close favourites panel"
                className="flex h-8 w-8 items-center justify-center rounded-full text-[#FAF6F0]/70 transition-colors hover:bg-[#FAF6F0]/10 hover:text-[#FAF6F0]"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            {/* Content */}
            {favourites.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <Heart className="mb-3 h-12 w-12 text-[#FAF6F0]/20" aria-hidden />
                <p className="text-sm font-medium text-[#FAF6F0]/80">No favourites yet</p>
                <p className="mt-1 text-xs text-[#FAF6F0]/50">
                  Click the heart icon on any product to save it here.
                </p>
              </div>
            ) : (
              <ul className="max-h-[50vh] space-y-2.5 overflow-y-auto pr-1">
                {favourites.map((item) => (
                  <li
                    key={item.id}
                    className="group flex items-center gap-2 rounded-xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-2.5 transition-colors hover:border-[#FAF6F0]/20 hover:bg-[#FAF6F0]/10"
                  >
                    {/* Whole row links to the product page */}
                    <Link
                      href={`/product/${item.id}`}
                      onClick={onClose}
                      className="flex min-w-0 flex-1 items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0]"
                    >
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#FAF6F0]/10">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        ) : (
                          <span className="flex h-full w-full items-center justify-center">
                            <Heart className="h-5 w-5 text-[#FAF6F0]/30" aria-hidden />
                          </span>
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-[#FAF6F0] transition-colors group-hover:text-[#EAD9C7]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#FAF6F0]/60">
                          {item.priceLabel}
                        </p>
                      </div>

                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#EAD9C7] opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden
                      />
                    </Link>

                    {/* Remove button (outside the link) */}
                    <button
                      onClick={() => onRemove(item.id)}
                      aria-label={`Remove ${item.name} from favourites`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#FAF6F0]/50 transition-colors hover:bg-[#C2603F]/20 hover:text-[#C2603F]"
                    >
                      <X className="h-4 w-4" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {/* Footer CTA */}
            {favourites.length > 0 && (
              <Link
                href="/order"
                onClick={onClose}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#C2603F] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A84F32]"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden />
                Order Now
              </Link>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}