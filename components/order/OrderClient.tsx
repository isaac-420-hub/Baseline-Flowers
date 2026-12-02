"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package, Truck, MapPin, MessageSquare, User, Check, ArrowLeft,
  ArrowRight, Info, Phone, ShoppingBag, RotateCcw, Edit3, ChevronDown,
} from "lucide-react";

import { PRODUCTS, type Product, type ProductSize } from "@/data/products";
import {
  isValidDeliveryZip, isZipFormatValid, isSunday, isSaturday,
  isPastDate, formatDateNice,
} from "@/lib/delivery";
import { usePhoenixDate } from "@/hooks/usePhoenixDate";

type Step = 1 | 2 | 3 | 4 | "summary" | "success";

const STEP_META = [
  { n: 1, label: "Product & Size", icon: Package },
  { n: 2, label: "Delivery or Pickup", icon: Truck },
  { n: 3, label: "Card Message", icon: MessageSquare },
  { n: 4, label: "Your Details", icon: User },
] as const;

const MAX_MESSAGE = 200;

const SIZE_DESCRIPTIONS: Record<ProductSize["label"], string> = {
  Standard: "The essential size for this arrangement.",
  Deluxe: "A more generous size for added presence.",
  Premium: "The most generous size for a standout gesture.",
};

/* ============================================================
   Custom glass product dropdown (replaces native <select>)
   ============================================================ */
function ProductSelect({
  value,
  onChange,
  describedBy,
}: {
  value: string;
  onChange: (id: string) => void;
  describedBy?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const selected = PRODUCTS.find((p) => p.id === value) ?? PRODUCTS[0];

  // Close on outside click / Escape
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
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Focus the selected option when opened
  useEffect(() => {
    if (open) {
      listRef.current?.querySelector<HTMLElement>('[data-selected="true"]')?.focus();
    }
  }, [open]);

  const onButtonKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen(true);
    }
  };

  const onItemKey = (e: React.KeyboardEvent, index: number) => {
    const items = listRef.current?.querySelectorAll<HTMLElement>('[role="option"]');
    if (!items) return;
    if (e.key === "ArrowDown") { e.preventDefault(); items[Math.min(index + 1, items.length - 1)].focus(); }
    if (e.key === "ArrowUp") { e.preventDefault(); items[Math.max(index - 1, 0)].focus(); }
    if (e.key === "Home") { e.preventDefault(); items[0].focus(); }
    if (e.key === "End") { e.preventDefault(); items[items.length - 1].focus(); }
  };

  const choose = (id: string) => {
    onChange(id);
    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onButtonKey}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-describedby={describedBy}
        className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm backdrop-blur-md transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] ${
          open
            ? "border-[#EAD9C7]/60 bg-[#FAF6F0]/10"
            : "border-[#FAF6F0]/15 bg-[#3D5746] hover:border-[#FAF6F0]/35 dark:bg-[#26312A]"
        }`}
      >
        <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg ring-1 ring-[#FAF6F0]/15">
          <Image src={selected.image} alt="" fill sizes="36px" className="object-cover" />
        </span>
        <span className="flex-1 truncate font-medium text-[#FAF6F0]">{selected.name}</span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.25 }}>
          <ChevronDown className="h-4 w-4 text-[#FAF6F0]/60" aria-hidden />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={listRef}
            role="listbox"
            aria-label="Choose an arrangement"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 z-40 mt-2 max-h-72 overflow-y-auto rounded-2xl border border-[#FAF6F0]/15 bg-[#3D5746]/95 p-2 shadow-2xl backdrop-blur-xl dark:bg-[#26312A]/95"
          >
            {PRODUCTS.map((p, i) => {
              const isSel = p.id === value;
              return (
                <motion.li
                  key={p.id}
                  role="option"
                  aria-selected={isSel}
                  data-selected={isSel}
                  tabIndex={-1}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: i * 0.02 }}
                  onClick={() => choose(p.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(p.id); }
                    else onItemKey(e, i);
                  }}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#FAF6F0] ${
                    isSel
                      ? "bg-[#C2603F]/20 text-[#FAF6F0]"
                      : "text-[#FAF6F0]/80 hover:bg-[#FAF6F0]/10 hover:text-[#FAF6F0]"
                  }`}
                >
                  <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-md ring-1 ring-[#FAF6F0]/10">
                    <Image src={p.image} alt="" fill sizes="32px" className="object-cover" />
                  </span>
                  <span className="flex-1 truncate">{p.name}</span>
                  {isSel && <Check className="h-4 w-4 text-[#EAD9C7]" strokeWidth={3} aria-hidden />}
                </motion.li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================
   Main order flow
   ============================================================ */
export default function OrderClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const preselectedId = searchParams.get("product") ?? PRODUCTS[0].id;
  const preselectedSize =
    (searchParams.get("size") as ProductSize["label"] | null) ?? "Standard";

  const [step, setStep] = useState<Step>(1);
  const [direction, setDirection] = useState<1 | -1>(1);

  const [productId, setProductId] = useState(preselectedId);
  const [size, setSize] = useState<ProductSize["label"]>(preselectedSize);

  const [method, setMethod] = useState<"delivery" | "pickup">("delivery");
  const [zip, setZip] = useState("");
  const [zipError, setZipError] = useState<string | null>(null);
  const [zipOutside, setZipOutside] = useState(false);

  const today = usePhoenixDate();
  const [date, setDate] = useState("");

  useEffect(() => {
    if (today && !date) setDate(today);
  }, [today, date]);

  const [recipientName, setRecipientName] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});

  const product = useMemo(
    () => PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0],
    [productId]
  );

  useEffect(() => {
    if (method === "pickup") {
      setZipError(null);
      setZipOutside(false);
    }
  }, [method]);

  const validateStep1 = (): boolean => {
    setErrors({});
    if (!product) {
      setErrors({ product: "Please select a product." });
      return false;
    }
    return true;
  };

  const validateStep2 = (): boolean => {
    const errs: Record<string, string> = {};
    if (!recipientName.trim()) errs.recipientName = "Recipient name is required.";

    if (!date) errs.date = "Please choose a date.";
    else if (isPastDate(date)) errs.date = "That date has already passed.";
    else if (isSunday(date)) errs.date = "We are closed on Sundays. Please choose another day.";

    if (method === "delivery") {
      if (!zip.trim()) errs.zip = "Delivery ZIP code is required.";
      else if (!isZipFormatValid(zip)) errs.zip = "Please enter a 5-digit ZIP code.";
      else if (!isValidDeliveryZip(zip)) {
        setZipOutside(true);
        setZipError("This ZIP is outside our current delivery area.");
        errs.zip = "This ZIP is outside our current delivery area.";
      } else {
        setZipOutside(false);
        setZipError(null);
      }
      if (!address.trim() && !errs.zip) errs.address = "Delivery address is required.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = (): boolean => {
    const errs: Record<string, string> = {};
    if (message.length > MAX_MESSAGE) errs.message = `Message must be ${MAX_MESSAGE} characters or fewer.`;
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep4 = (): boolean => {
    const errs: Record<string, string> = {};
    if (!customerName.trim()) errs.customerName = "Your name is required.";
    if (!email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Enter a valid email address.";
    if (!phone.trim()) errs.phone = "Phone number is required.";
    else if (!/^[\d\s+\-().]{7,20}$/.test(phone)) errs.phone = "Enter a valid phone number.";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const goNext = () => {
    let ok = true;
    if (step === 1) ok = validateStep1();
    else if (step === 2) ok = validateStep2();
    else if (step === 3) ok = validateStep3();
    else if (step === 4) ok = validateStep4();
    if (!ok) return;

    setDirection(1);
    if (step === 4) setStep("summary");
    else setStep(((step as number) + 1) as Step);
  };

  const goBack = () => {
    setDirection(-1);
    if (step === "summary") setStep(4);
    else if (step === 1) router.push("/shop");
    else setStep(((step as number) - 1) as Step);
  };

  const confirmOrder = () => {
    setDirection(1);
    setStep("success");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetAll = () => {
    setStep(1);
    setProductId(PRODUCTS[0].id);
    setSize("Standard");
    setMethod("delivery");
    setZip("");
    setZipError(null);
    setZipOutside(false);
    setDate(today);
    setRecipientName("");
    setAddress("");
    setMessage("");
    setCustomerName("");
    setEmail("");
    setPhone("");
    setErrors({});
  };

  const dateIsSunday = date ? isSunday(date) : false;
  const dateIsSaturday = date ? isSaturday(date) : false;

  return (
    <div className="relative min-h-screen bg-[#4E6B57] pt-28 pb-20 text-[#FAF6F0] dark:bg-[#1E2620]">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-0 h-96 w-96 rounded-full bg-[#C2603F]/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#FAF6F0]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-[1100px] px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#EAD9C7]">Place an Order</p>
          <h1 className="mt-3 font-display text-4xl font-medium leading-tight sm:text-5xl">
            Let&apos;s Make Someone&apos;s Day
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#FAF6F0]/75">
            Share a few details and our team will call to confirm your order.
          </p>
        </div>

        {step !== "success" && (
          <nav aria-label="Order progress" className="mt-10 mb-10">
            <ol className="grid grid-cols-4 gap-2 sm:gap-4">
              {STEP_META.map(({ n, label, icon: Icon }) => {
                const isDone = typeof step === "number" && step > n;
                const isCurrent = step === n;
                const isFuture = typeof step === "number" && step < n;
                const isSummary = step === "summary";
                const active = isDone || isSummary || isCurrent;
                return (
                  <li key={n} className="flex flex-col items-center">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                        active
                          ? "border-[#C2603F] bg-[#C2603F] text-white shadow-lg shadow-[#C2603F]/30"
                          : "border-[#FAF6F0]/25 bg-[#FAF6F0]/5 text-[#FAF6F0]/60"
                      }`}
                      aria-current={isCurrent ? "step" : undefined}
                    >
                      {isDone ? <Check className="h-5 w-5" strokeWidth={3} aria-hidden /> : <Icon className="h-5 w-5" aria-hidden />}
                    </span>
                    <span className={`mt-2 text-center text-[0.7rem] font-medium uppercase tracking-[0.1em] transition-colors sm:text-xs ${
                      active ? "text-[#FAF6F0]" : isFuture ? "text-[#FAF6F0]/40" : "text-[#FAF6F0]/60"
                    }`}>
                      <span className="hidden sm:inline">{label}</span>
                      <span className="sm:hidden">Step {n}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="rounded-[2rem] border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-6 shadow-2xl backdrop-blur-xl sm:p-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={String(step)}
              initial={{ opacity: 0, x: direction * 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 30 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* ===== STEP 1 ===== */}
              {step === 1 && (
                <div>
                  <h2 className="font-display text-2xl font-medium sm:text-3xl">Choose Your Arrangement</h2>
                  <p className="mt-2 text-sm text-[#FAF6F0]/70">Select the arrangement and size you&apos;d like to request.</p>

                  {/* ✅ Custom dropdown instead of native select */}
                  <div className="mt-6">
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">
                      Arrangement
                    </span>
                    <div className="mt-2">
                      <ProductSelect
                        value={productId}
                        onChange={setProductId}
                        describedBy={errors.product ? "err-product" : undefined}
                      />
                    </div>
                    {errors.product && <p id="err-product" className="mt-2 text-xs text-[#C2603F]">{errors.product}</p>}
                  </div>

                  <div className="mt-6 flex gap-4 rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-4">
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                      <Image src={product.image} alt={product.name} fill sizes="96px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-lg text-[#FAF6F0]">{product.name}</p>
                      <p className="mt-0.5 text-xs uppercase tracking-[0.1em] text-[#FAF6F0]/60">{product.category}</p>
                      <p className="mt-2 line-clamp-2 text-sm text-[#FAF6F0]/75">{product.description}</p>
                    </div>
                  </div>

                  <fieldset className="mt-8">
                    <legend className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Size</legend>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {product.sizes.map((s) => {
                        const selected = size === s.label;
                        return (
                          <label key={s.label} className="group cursor-pointer">
                            <input type="radio" name="size" value={s.label} checked={selected} onChange={() => setSize(s.label)} className="peer sr-only" />
                            <div className={`relative flex h-full flex-col rounded-2xl border p-4 transition-all duration-300 peer-focus-visible:ring-2 peer-focus-visible:ring-[#FAF6F0] peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-[#4E6B57] ${
                              selected ? "border-[#C2603F] bg-[#C2603F]/15 shadow-lg shadow-[#C2603F]/20" : "border-[#FAF6F0]/15 bg-[#FAF6F0]/5 hover:border-[#FAF6F0]/35"
                            }`}>
                              <div className="flex items-center justify-between">
                                <span className="font-display text-lg text-[#FAF6F0]">{s.label}</span>
                                <span className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all ${selected ? "border-[#C2603F] bg-[#C2603F]" : "border-[#FAF6F0]/30"}`}>
                                  {selected && <Check className="h-3 w-3 text-white" strokeWidth={3.5} aria-hidden />}
                                </span>
                              </div>
                              <p className="mt-2 text-xs leading-relaxed text-[#FAF6F0]/65">{SIZE_DESCRIPTIONS[s.label]}</p>
                              <p className="mt-3 text-xs font-semibold text-[#EAD9C7]">{s.priceLabel}</p>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <p className="mt-6 flex items-start gap-2 rounded-xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-3 text-xs leading-relaxed text-[#FAF6F0]/70">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#EAD9C7]" aria-hidden />
                    We will confirm the final price by phone when you place the order.
                  </p>
                </div>
              )}

              {/* ===== STEP 2 ===== */}
              {step === 2 && (
                <div>
                  <h2 className="font-display text-2xl font-medium sm:text-3xl">Delivery or Pickup</h2>
                  <p className="mt-2 text-sm text-[#FAF6F0]/70">How would you like the recipient to receive the flowers?</p>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {(["delivery", "pickup"] as const).map((m) => {
                      const selected = method === m;
                      const Icon = m === "delivery" ? Truck : MapPin;
                      return (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setMethod(m)}
                          className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-all duration-300 ${
                            selected ? "border-[#C2603F] bg-[#C2603F]/15 shadow-lg shadow-[#C2603F]/20" : "border-[#FAF6F0]/15 bg-[#FAF6F0]/5 hover:border-[#FAF6F0]/35"
                          }`}
                          aria-pressed={selected}
                        >
                          <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${selected ? "bg-[#C2603F] text-white" : "bg-[#FAF6F0]/10 text-[#EAD9C7]"}`}>
                            <Icon className="h-5 w-5" aria-hidden />
                          </span>
                          <div>
                            <p className="font-display text-base text-[#FAF6F0]">
                              {m === "delivery" ? "Delivery" : "Store Pickup"}
                            </p>
                            <p className="text-[0.7rem] text-[#FAF6F0]/60">
                              {m === "delivery" ? "To a home or service" : "Collect from the shop"}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="zip" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">
                        {method === "delivery" ? "Delivery ZIP Code" : "Your ZIP Code (optional)"}
                      </label>
                      <input
                        id="zip" type="text" inputMode="numeric" maxLength={5}
                        value={zip}
                        onChange={(e) => {
                          const v = e.target.value.replace(/\D/g, "").slice(0, 5);
                          setZip(v); setZipError(null); setZipOutside(false);
                        }}
                        aria-invalid={!!errors.zip}
                        aria-describedby={errors.zip ? "err-zip" : undefined}
                        className={`mt-2 w-full rounded-xl border bg-[#3D5746] px-4 py-3 text-sm text-[#FAF6F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] dark:bg-[#26312A] ${errors.zip ? "border-[#C2603F]" : "border-[#FAF6F0]/15"}`}
                        placeholder="85042"
                      />
                      {errors.zip && <p id="err-zip" className="mt-2 text-xs text-[#C2603F]">{errors.zip}</p>}
                    </div>

                    <div>
                      <label htmlFor="date" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Requested Date</label>
                      <input
                        id="date" type="date" value={date} min={today}
                        onChange={(e) => setDate(e.target.value)}
                        aria-invalid={!!errors.date}
                        aria-describedby={errors.date || dateIsSunday || dateIsSaturday ? "err-date" : undefined}
                        className={`mt-2 w-full rounded-xl border bg-[#3D5746] px-4 py-3 text-sm text-[#FAF6F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] dark:bg-[#26312A] ${errors.date ? "border-[#C2603F]" : "border-[#FAF6F0]/15"}`}
                      />
                      {errors.date ? (
                        <p id="err-date" className="mt-2 text-xs text-[#C2603F]">{errors.date}</p>
                      ) : dateIsSunday ? (
                        <p id="err-date" className="mt-2 text-xs text-[#C2603F]">We are closed on Sundays.</p>
                      ) : dateIsSaturday ? (
                        <p id="err-date" className="mt-2 flex items-center gap-1.5 text-xs text-[#EAD9C7]">
                          <Info className="h-3.5 w-3.5" aria-hidden /> Saturday: shorter opening hours (9:30 AM – 12:30 PM).
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label htmlFor="recipient" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Recipient Name</label>
                    <input
                      id="recipient" type="text" value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      aria-invalid={!!errors.recipientName}
                      aria-describedby={errors.recipientName ? "err-recipient" : undefined}
                      className={`mt-2 w-full rounded-xl border bg-[#3D5746] px-4 py-3 text-sm text-[#FAF6F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] dark:bg-[#26312A] ${errors.recipientName ? "border-[#C2603F]" : "border-[#FAF6F0]/15"}`}
                      placeholder="Full name of the recipient"
                    />
                    {errors.recipientName && <p id="err-recipient" className="mt-2 text-xs text-[#C2603F]">{errors.recipientName}</p>}
                  </div>

                  {method === "delivery" && (
                    <div className="mt-5">
                      <label htmlFor="address" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Delivery Address</label>
                      <textarea
                        id="address" rows={2} value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        aria-invalid={!!errors.address}
                        aria-describedby={errors.address ? "err-address" : undefined}
                        className={`mt-2 w-full resize-none rounded-xl border bg-[#3D5746] px-4 py-3 text-sm text-[#FAF6F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] dark:bg-[#26312A] ${errors.address ? "border-[#C2603F]" : "border-[#FAF6F0]/15"}`}
                        placeholder="Street, city, and any delivery instructions"
                      />
                      {errors.address && <p id="err-address" className="mt-2 text-xs text-[#C2603F]">{errors.address}</p>}
                    </div>
                  )}

                  {zipOutside && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-5 rounded-2xl border border-[#C2603F]/30 bg-[#C2603F]/10 p-5">
                      <div className="flex items-start gap-3">
                        <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#EAD9C7]" aria-hidden />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[#FAF6F0]">Outside our delivery area</p>
                          <p className="mt-1 text-xs leading-relaxed text-[#FAF6F0]/75">
                            We can still prepare your arrangement for store pickup, or you can call the shop to discuss options.
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => setMethod("pickup")}
                              className="inline-flex items-center gap-2 rounded-full bg-[#C2603F] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-all hover:bg-[#A84F32]"
                            >
                              <MapPin className="h-3.5 w-3.5" aria-hidden /> Switch to Pickup
                            </button>
                            <a
                              href="tel:+16024371230"
                              className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#FAF6F0] transition-all hover:bg-[#FAF6F0]/10"
                            >
                              <Phone className="h-3.5 w-3.5" aria-hidden /> Call the Shop
                            </a>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              {/* ===== STEP 3 ===== */}
              {step === 3 && (
                <div>
                  <h2 className="font-display text-2xl font-medium sm:text-3xl">Add a Personal Message</h2>
                  <p className="mt-2 text-sm text-[#FAF6F0]/70">Include a short note to accompany your flowers. This step is optional.</p>

                  <div className="mt-6">
                    <div className="flex items-center justify-between">
                      <label htmlFor="message" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Card Message</label>
                      <span className={`text-xs tabular-nums ${message.length > MAX_MESSAGE ? "text-[#C2603F]" : "text-[#FAF6F0]/60"}`} aria-live="polite">
                        {message.length} / {MAX_MESSAGE}
                      </span>
                    </div>
                    <textarea
                      id="message" rows={6} maxLength={MAX_MESSAGE + 10}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? "err-message" : "message-help"}
                      className={`mt-2 w-full resize-none rounded-2xl border bg-[#3D5746] px-4 py-3 text-sm leading-relaxed text-[#FAF6F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] dark:bg-[#26312A] ${errors.message ? "border-[#C2603F]" : "border-[#FAF6F0]/15"}`}
                      placeholder="e.g. Happy birthday, with love always — M."
                    />
                    {errors.message ? (
                      <p id="err-message" className="mt-2 text-xs text-[#C2603F]">{errors.message}</p>
                    ) : (
                      <p id="message-help" className="mt-2 text-xs text-[#FAF6F0]/50">Keep it short — the card has limited space.</p>
                    )}
                  </div>
                </div>
              )}

              {/* ===== STEP 4 ===== */}
              {step === 4 && (
                <div>
                  <h2 className="font-display text-2xl font-medium sm:text-3xl">Your Details</h2>
                  <p className="mt-2 text-sm text-[#FAF6F0]/70">So we can call you to confirm the order.</p>

                  <div className="mt-6 grid grid-cols-1 gap-5">
                    <div>
                      <label htmlFor="customer-name" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Full Name</label>
                      <input
                        id="customer-name" type="text" value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        aria-invalid={!!errors.customerName}
                        aria-describedby={errors.customerName ? "err-customer-name" : undefined}
                        className={`mt-2 w-full rounded-xl border bg-[#3D5746] px-4 py-3 text-sm text-[#FAF6F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] dark:bg-[#26312A] ${errors.customerName ? "border-[#C2603F]" : "border-[#FAF6F0]/15"}`}
                        placeholder="Your full name"
                      />
                      {errors.customerName && <p id="err-customer-name" className="mt-2 text-xs text-[#C2603F]">{errors.customerName}</p>}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="email" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Email</label>
                        <input
                          id="email" type="email" value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          aria-invalid={!!errors.email}
                          aria-describedby={errors.email ? "err-email" : undefined}
                          className={`mt-2 w-full rounded-xl border bg-[#3D5746] px-4 py-3 text-sm text-[#FAF6F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] dark:bg-[#26312A] ${errors.email ? "border-[#C2603F]" : "border-[#FAF6F0]/15"}`}
                          placeholder="you@example.com"
                        />
                        {errors.email && <p id="err-email" className="mt-2 text-xs text-[#C2603F]">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">Phone</label>
                        <input
                          id="phone" type="tel" value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          aria-invalid={!!errors.phone}
                          aria-describedby={errors.phone ? "err-phone" : undefined}
                          className={`mt-2 w-full rounded-xl border bg-[#3D5746] px-4 py-3 text-sm text-[#FAF6F0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF6F0] dark:bg-[#26312A] ${errors.phone ? "border-[#C2603F]" : "border-[#FAF6F0]/15"}`}
                          placeholder="(602) 555-0123"
                        />
                        {errors.phone && <p id="err-phone" className="mt-2 text-xs text-[#C2603F]">{errors.phone}</p>}
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 flex items-start gap-2 rounded-xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-3 text-xs leading-relaxed text-[#FAF6F0]/70">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#EAD9C7]" aria-hidden />
                    This form only submits a request. No payment is taken online. We will call to confirm the final price and payment method.
                  </p>
                </div>
              )}

              {/* ===== SUMMARY ===== */}
              {step === "summary" && (
                <div>
                  <h2 className="font-display text-2xl font-medium sm:text-3xl">Review Your Request</h2>
                  <p className="mt-2 text-sm text-[#FAF6F0]/70">Please confirm everything looks right before you submit.</p>

                  <dl className="mt-6 space-y-5">
                    <SummaryRow icon={Package} label="Arrangement">
                      <p className="font-display text-base text-[#FAF6F0]">{product.name}</p>
                      <p className="text-xs text-[#FAF6F0]/60">{size} · {product.priceLabel}</p>
                    </SummaryRow>

                    <SummaryRow icon={method === "delivery" ? Truck : MapPin} label="Delivery">
                      <p className="font-display text-base text-[#FAF6F0] capitalize">{method}</p>
                      <p className="text-xs text-[#FAF6F0]/60">
                        {date ? formatDateNice(date) : ""}
                        {dateIsSaturday && " (shorter hours)"}
                      </p>
                      {method === "delivery" && (
                        <>
                          <p className="mt-2 text-sm text-[#FAF6F0]/80">To: {recipientName}</p>
                          <p className="text-xs text-[#FAF6F0]/60">ZIP {zip}</p>
                          <p className="mt-1 text-xs text-[#FAF6F0]/60">{address}</p>
                        </>
                      )}
                      {method === "pickup" && recipientName && (
                        <p className="mt-2 text-sm text-[#FAF6F0]/80">For: {recipientName}</p>
                      )}
                    </SummaryRow>

                    <SummaryRow icon={MessageSquare} label="Card Message">
                      <p className="whitespace-pre-wrap font-display text-base italic text-[#FAF6F0]/90">
                        {message.trim() || "(No message — blank card)"}
                      </p>
                    </SummaryRow>

                    <SummaryRow icon={User} label="Your Details">
                      <p className="font-display text-base text-[#FAF6F0]">{customerName}</p>
                      <p className="text-xs text-[#FAF6F0]/60">{email}</p>
                      <p className="text-xs text-[#FAF6F0]/60">{phone}</p>
                    </SummaryRow>
                  </dl>
                </div>
              )}

              {/* ===== SUCCESS ===== */}
              {step === "success" && (
                <div className="py-8 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 18 }}
                    className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#C2603F] to-[#A84F32] shadow-xl shadow-[#C2603F]/30"
                  >
                    <Check className="h-10 w-10 text-white" strokeWidth={3} aria-hidden />
                  </motion.div>
                  <h2 className="mt-6 font-display text-3xl font-medium sm:text-4xl">Thank you — your request is in.</h2>
                  <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#FAF6F0]/85">
                    We will call you to confirm the price and payment.
                  </p>

                  <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-5 text-left">
                    <div className="flex items-start gap-3">
                      <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#EAD9C7]" aria-hidden />
                      <p className="text-sm leading-relaxed text-[#FAF6F0]/80">
                        This is a request only. No payment has been made. Our team will reach out during business hours to confirm availability, the final price and how you&apos;d like to pay.
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                      type="button" onClick={resetAll}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C2603F] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#C2603F]/30 transition-all hover:-translate-y-0.5 hover:bg-[#A84F32]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden /> Start Again
                    </button>
                    <Link
                      href="/shop"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF6F0]/25 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] transition-all hover:bg-[#FAF6F0]/10"
                    >
                      <ShoppingBag className="h-4 w-4" aria-hidden /> Back to Shop
                    </Link>
                    <a
                      href="tel:+16024371230"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF6F0]/25 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-[#FAF6F0] transition-all hover:bg-[#FAF6F0]/10"
                    >
                      <Phone className="h-4 w-4" aria-hidden /> (602) 437-1230
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {step !== "success" && (
            <div className="mt-10 flex flex-col-reverse justify-between gap-3 border-t border-[#FAF6F0]/10 pt-6 sm:flex-row">
              <button
                type="button" onClick={goBack}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#FAF6F0]/25 px-6 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-[#FAF6F0] transition-all hover:border-[#FAF6F0]/50 hover:bg-[#FAF6F0]/10"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                {step === 1 ? "Back to Shop" : "Back"}
              </button>

              {step === "summary" ? (
                <button
                  type="button" onClick={confirmOrder}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C2603F] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#C2603F]/30 transition-all hover:-translate-y-0.5 hover:bg-[#A84F32]"
                >
                  <Check className="h-4 w-4" aria-hidden /> Confirm Request <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              ) : (
                <button
                  type="button" onClick={goNext}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C2603F] px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-white shadow-lg shadow-[#C2603F]/30 transition-all hover:-translate-y-0.5 hover:bg-[#A84F32]"
                >
                  Continue <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SummaryRow({
  icon: Icon, label, children,
}: { icon: typeof Package; label: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-[#FAF6F0]/10 bg-[#FAF6F0]/5 p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C2603F]/20 text-[#EAD9C7]">
            <Icon className="h-4 w-4" aria-hidden />
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#EAD9C7]">{label}</span>
        </div>
        <Edit3 className="h-3.5 w-3.5 text-[#FAF6F0]/50" aria-hidden />
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}