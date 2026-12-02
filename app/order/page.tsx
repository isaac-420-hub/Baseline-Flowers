import type { Metadata } from "next";
import { Suspense } from "react";
import OrderClient from "@/components/order/OrderClient";

export const metadata: Metadata = {
  title: "Place an Order — Baseline Flowers",
  description:
    "Request a flower arrangement from Baseline Flowers. Share a few details and our team will call to confirm.",
};

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#4E6B57] text-[#FAF6F0] dark:bg-[#1E2620]">
          <p className="text-sm opacity-60">Loading order form…</p>
        </div>
      }
    >
      <OrderClient />
    </Suspense>
  );
}