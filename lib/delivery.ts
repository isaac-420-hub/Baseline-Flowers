/**
 * Shared delivery utilities for Baseline Flowers.
 *
 * IMPORTANT:
 * The list of approved delivery ZIP codes and any cut-off times/fees
 * are PLACEHOLDERS. They must be confirmed with the client before
 * being presented as official service information.
 *
 * Phoenix, Arizona is in the Mountain Standard Time (MST) zone year-round
 * — it does not observe daylight saving time. We therefore compute
 * "today" using UTC-7 directly instead of the browser's local date.
 */

export interface DeliveryConfig {
  /** ZIP codes the client currently delivers to. */
  approvedZips: string[];
  /** Whether the config has been confirmed by the client. */
  confirmed: false;
  /** Cut-off time (Phoenix local) for same-day delivery, if any. */
  sameDayCutoff: string | null; // e.g. "11:00"
  /** Flat delivery fee, if any. */
  deliveryFee: string | null;
}

/**
 * Delivery configuration.
 *
 * The ZIPs below cover common South Phoenix and neighbouring areas
 * mentioned in the brief (Phoenix, Laveen, Tempe, Ahwatukee, and
 * parts of Scottsdale, Mesa and Glendale). This is a placeholder set
 * — confirm exact coverage with the client before publishing.
 */
export const DELIVERY_CONFIG: DeliveryConfig = {
  approvedZips: [
    // South Phoenix / Baseline Road area
    "85040", "85041", "85042", "85043", "85044", "85045", "85048",
    // Phoenix central
    "85003", "85004", "85006", "85007", "85008", "85012", "85013",
    "85014", "85015", "85016", "85017", "85018", "85019", "85020",
    "85021", "85022", "85023", "85024", "85027", "85028", "85029",
    "85030", "85031", "85032", "85033", "85034", "85035", "85036",
    "85037", "85038", "85039", "85050", "85051", "85053", "85054",
    // Laveen
    "85339",
    // Tempe
    "85281", "85282", "85283", "85284", "85285",
    // Ahwatukee
    "85044", "85048",
    // Scottsdale (partial)
    "85250", "85251", "85254", "85255", "85257", "85258", "85259",
    "85260", "85266", "85271",
    // Mesa (partial)
    "85201", "85202", "85203", "85204", "85205", "85206", "85207",
    "85208", "85209", "85210", "85211", "85212", "85213", "85215",
    "85216",
    // Glendale (partial)
    "85301", "85302", "85303", "85304", "85305", "85306", "85307",
    "85308", "85310", "85311", "85312", "85318",
  ],
  confirmed: false,
  sameDayCutoff: null, // "[Confirm with client]"
  deliveryFee: null,   // "[Confirm with client]"
};

export function isValidDeliveryZip(zip: string): boolean {
  return DELIVERY_CONFIG.approvedZips.includes(zip.trim());
}

export function isZipFormatValid(zip: string): boolean {
  return /^\d{5}$/.test(zip.trim());
}

/**
 * Returns the current date/time in Phoenix (UTC-7 year-round).
 * Do NOT use `new Date()` alone — browser-local dates can drift by a day
 * for users whose clocks are in a different timezone (e.g. UTC+3:30).
 */
export function getPhoenixNow(): Date {
  const now = new Date();
  // Convert to UTC, then offset to UTC-7
  const utc = now.getTime() + now.getTimezoneOffset() * 60_000;
  return new Date(utc - 7 * 3_600_000);
}

/** Phoenix today as a YYYY-MM-DD string for <input type="date">. */
export function getPhoenixDateString(): string {
  const d = getPhoenixNow();
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function getDayOfWeek(yyyymmdd: string): number {
  const [y, m, d] = yyyymmdd.split("-").map(Number);
  // Use Date.UTC to avoid any local-time drift
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

export function isSunday(yyyymmdd: string): boolean {
  return getDayOfWeek(yyyymmdd) === 0;
}

export function isSaturday(yyyymmdd: string): boolean {
  return getDayOfWeek(yyyymmdd) === 6;
}

export function isPastDate(yyyymmdd: string): boolean {
  const today = getPhoenixDateString();
  return yyyymmdd < today;
}

export function formatDateNice(yyyymmdd: string): string {
  const [y, m, d] = yyyymmdd.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}