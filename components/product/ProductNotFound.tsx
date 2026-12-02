import Link from "next/link";
import { Flower2, ArrowLeft, Home, Phone } from "lucide-react";

export default function ProductNotFound() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#4E6B57] px-6 pt-28 pb-20 text-[#FAF6F0] dark:bg-[#1E2620]">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-[#C2603F]/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#FAF6F0]/5 blur-3xl" />
      </div>

      <div className="relative w-full max-w-lg rounded-3xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-12 text-center backdrop-blur-sm">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FAF6F0]/10 text-[#EAD9C7]">
          <Flower2 className="h-8 w-8" aria-hidden />
        </span>
        <h1 className="mt-6 font-display text-3xl font-medium sm:text-4xl">
          We couldn&apos;t find that arrangement.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#FAF6F0]/75">
          The product you&apos;re looking for may have been moved or is no longer
          listed. Browse our catalogue to find something beautiful.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C2603F] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition-all hover:-translate-y-0.5 hover:bg-[#A84F32]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to Shop
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF6F0]/25 px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] transition-all hover:bg-[#FAF6F0]/10"
          >
            <Home className="h-4 w-4" aria-hidden /> Home
          </Link>
        </div>

        <a
          href="tel:+16024371230"
          className="mt-6 inline-flex items-center gap-2 text-sm text-[#EAD9C7] transition-colors hover:text-[#FAF6F0]"
        >
          <Phone className="h-4 w-4" aria-hidden /> (602) 437-1230
        </a>
      </div>
    </div>
  );
}