export type Cycle = "none" | "monthly" | "yearly";
export interface Item {
  id: string;
  name: string;
  allowance: string;
  category?: string;
  expiry: string;
  cycle: Cycle;
}
const pad = (n: number) => String(n).padStart(2, "0");
export function today(d = new Date()) {
  return [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join("-");
}
// Use UTC as a calendar coordinate, independent of daylight saving.
function parse(day: string) {
  const date = new Date(day + "T00:00:00Z");
  if (
    !/^\d{4}-\d\d-\d\d$/.test(day) ||
    !Number.isFinite(+date) ||
    iso(date) !== day
  )
    throw RangeError("Invalid date");
  return date;
}
const iso = (date: Date) => date.toISOString().slice(0, 10);
export const shift = (day: string, n: number) =>
  iso(new Date(+parse(day) + 86400000 * n));
export const daysUntil = (expiry: string, base = today()) =>
  (+parse(expiry) - +parse(base)) / 86400000;
export const urgencyLevel = (days: number) =>
  days <= 7 ? "red" : days <= 30 ? "yellow" : "green";
export function moveMonth(first: string, n: number) {
  const d = parse(first);
  d.setUTCMonth(d.getUTCMonth() + n, 1);
  return iso(d);
}
/** Return the first reset strictly after base, or null for one-time items.
 * Short months clamp the day for that occurrence only.
 */
export function resetCycle(anchor: string, cycle: Cycle, base = today()) {
  if (cycle === "none") return null;
  const start = parse(anchor),
    now = parse(base);
  if (anchor > base) return anchor;
  const step = cycle === "monthly" ? 1 : 12;
  const elapsed =
    (now.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    now.getUTCMonth() -
    start.getUTCMonth();
  function occurrence(n: number) {
    const d = parse(anchor);
    d.setUTCMonth(d.getUTCMonth() + n + 1, 0);
    d.setUTCDate(Math.min(d.getUTCDate(), start.getUTCDate()));
    return iso(d);
  }
  const n = Math.floor(elapsed / step) * step;
  const candidate = occurrence(n);
  return candidate > base ? candidate : occurrence(n + step);
}
export function sortByUrgency(items: Item[]) {
  return [...items].sort(
    (a, b) => a.expiry.localeCompare(b.expiry) || a.name.localeCompare(b.name),
  );
}
export function groupMonth(items: Item[], month: string) {
  const groups: Record<string, Item[]> = {};
  for (const item of sortByUrgency(items))
    if (item.expiry.slice(0, 7) === month)
      (groups[item.expiry] ??= []).push(item);
  return groups;
}
