"use client";

import { useState, useEffect } from "react";
import { getPhoenixDateString } from "@/lib/delivery";

/**
 * Returns the current Phoenix date as a YYYY-MM-DD string.
 *
 * Because Next.js 16 blocks `new Date()` during SSR of Client Components,
 * this hook starts with an empty string and only resolves the real
 * Phoenix date after the component has mounted on the client.
 *
 * While the date is resolving, consumers should treat it as "unknown"
 * and disable date-dependent UI (e.g. `<input type="date" min=...>`).
 */
export function usePhoenixDate(): string {
  const [date, setDate] = useState("");

  useEffect(() => {
    // Set real Phoenix date after mount (client-side only)
    setDate(getPhoenixDateString());
  }, []);

  return date;
}