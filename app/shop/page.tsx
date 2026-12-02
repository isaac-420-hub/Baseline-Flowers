import type { Metadata } from "next";
import { Suspense } from "react";
import ShopClient from "@/components/shop/ShopClient";

export const metadata: Metadata = {
  title: "Shop Flowers — Baseline Flowers Phoenix",
  description:
    "Browse seasonal bouquets, roses, sympathy and wedding flowers from Baseline Flowers, a family-owned florist in South Phoenix.",
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#4E6B57] dark:bg-[#1E2620]" />}>
      <ShopClient />
    </Suspense>
  );
}