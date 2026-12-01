/**
 * Location-agnostic calendar date utilities for YYYY-MM-DD strings.
 * Uses Temporal.PlainDate when available and falls back to pure calendar-integer
 * parsing so dates never shift backward for viewers west of UTC.
 */

const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

interface PlainDateParts {
  year: number;
  month: number;
  day: number;
}

function parsePlainDateParts(value: string | null | undefined): PlainDateParts | null {
  if (!value) return null;
  const match = ISO_DATE_RE.exec(value.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  // Validate real calendar day via UTC date check
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() + 1 !== month ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

type TemporalLike = {
  PlainDate: {
    from: (val: string) => {
      year: number;
      month: number;
      day: number;
      toString: () => string;
    };
    compare: (a: unknown, b: unknown) => number;
  };
  Now: {
    plainDateISO: (timeZone?: string) => {
      year: number;
      month: number;
      day: number;
      toString: () => string;
    };
  };
};

function getTemporal(): TemporalLike | null {
  const g = globalThis as unknown as { Temporal?: Partial<TemporalLike> };
  if (
    g.Temporal?.PlainDate &&
    typeof g.Temporal.PlainDate.from === "function" &&
    g.Temporal?.Now &&
    typeof g.Temporal.Now.plainDateISO === "function"
  ) {
    return g.Temporal as TemporalLike;
  }
  return null;
}

/**
 * Returns today's calendar date in Asia/Kolkata (YYYY-MM-DD) without timezone drift.
 */
export function getTodayIsoDate(): string {
  const temporal = getTemporal();
  if (temporal) {
    try {
      return temporal.Now.plainDateISO("Asia/Kolkata").toString();
    } catch {
      // Fallback below
    }
  }
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const y = parts.find((p) => p.type === "year")?.value ?? "2026";
  const m = parts.find((p) => p.type === "month")?.value ?? "01";
  const d = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${y}-${m}-${d}`;
}

/**
 * Compare two YYYY-MM-DD calendar dates: returns -1 if a < b, 0 if equal, 1 if a > b.
 */
export function compareIsoDates(a: string, b: string): number {
  const temporal = getTemporal();
  if (temporal) {
    try {
      return temporal.PlainDate.compare(
        temporal.PlainDate.from(a),
        temporal.PlainDate.from(b)
      );
    } catch {
      // Fallback below
    }
  }
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

/**
 * Subtract N days from a YYYY-MM-DD calendar date and return YYYY-MM-DD.
 */
export function addDaysToIsoDate(isoDate: string, days: number): string {
  const parts = parsePlainDateParts(isoDate);
  if (!parts) return isoDate;
  const utc = Date.UTC(parts.year, parts.month - 1, parts.day + days);
  const d = new Date(utc);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/**
 * Difference in calendar days (target - base). Positive if target is in the future.
 */
export function diffDaysBetweenIsoDates(baseIso: string, targetIso: string): number | null {
  const base = parsePlainDateParts(baseIso);
  const target = parsePlainDateParts(targetIso);
  if (!base || !target) return null;
  const baseMs = Date.UTC(base.year, base.month - 1, base.day);
  const targetMs = Date.UTC(target.year, target.month - 1, target.day);
  return Math.round((targetMs - baseMs) / 86_400_000);
}

const MONTHS_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * Format a YYYY-MM-DD calendar date as e.g. "01 Dec 2026" without timezone shift.
 */
export function formatCalendarDate(value: string | null | undefined): string {
  if (!value) return "Ongoing / As per official portal";
  const parts = parsePlainDateParts(value);
  if (!parts) return value;
  const dayStr = String(parts.day).padStart(2, "0");
  const monthStr = MONTHS_SHORT[parts.month - 1] ?? "";
  return `${dayStr} ${monthStr} ${parts.year}`;
}

export function isValidIsoDate(value: string): boolean {
  return parsePlainDateParts(value) !== null;
}
