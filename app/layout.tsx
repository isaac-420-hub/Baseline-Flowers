import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Baseline Flowers — Family-Owned Florist in South Phoenix",
  description:
    "Thoughtfully selected flowers and a family story rooted in South Phoenix.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fraunces.variable} ${inter.variable} antialiased`}>
        <ThemeProvider>
          <Suspense
            fallback={
              <div className="fixed top-0 left-0 right-0 z-50 h-20 bg-[#4E6B57]/90 backdrop-blur-md dark:bg-[#1E2620]/90" />
            }
          >
            <Navbar />
          </Suspense>
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}