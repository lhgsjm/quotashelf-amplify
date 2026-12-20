import {
  type Item,
  daysUntil,
  resetCycle,
  shift,
  sortByUrgency,
  urgencyLevel,
} from "./dates";
export const categories = ["Other", "Compute", "Storage", "Design", "API"];
/** Validate the entire backup before returning records with known fields only. */
export function readShelf(raw: string): Item[] {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    throw Error("Invalid JSON syntax.");
  }
  if (!Array.isArray(data)) throw Error("Expected an array of records.");
  const ids = new Set<string>();
  return data.map((row, i) => {
    const fail = (field: string): never => {
      throw Error("Record " + (i + 1) + ": invalid " + field + ".");
    };
    if (!row || typeof row !== "object" || Array.isArray(row))
      return fail("record");
    const { id, name, allowance, expiry, cycle, category = "Other" } = row;
    for (const [key, max] of Object.entries({
      id: 128,
      name: 60,
      allowance: 80,
    })) {
      const value = row[key];
      if (
        typeof value !== "string" ||
        !value.trim() ||
        value.length > max ||
        /[\r\n]/.test(value)
      )
        fail(key);
    }
    if (ids.has(id)) fail("id (duplicate)");
    ids.add(id);
    if (!categories.includes(category)) fail("category");
    if (!["none", "monthly", "yearly"].includes(cycle)) fail("cycle");
    if (
      typeof expiry !== "string" ||
      expiry < "1900-01-01" ||
      expiry > "9998-12-31"
    )
      fail("expiry");
    try {
      daysUntil(expiry, expiry);
    } catch {
      fail("expiry");
    }
    return { id, name, allowance, expiry, cycle, category };
  });
}
export const defaults = { query: "", category: "", level: "", sort: "Soonest" };
/** Project resets from yesterday so items due today survive filtering and sorting. */
export function visible(items: Item[], base: string, f = defaults) {
  const yesterday = shift(base, -1);
  const rows = items
    .map((x) => ({
      ...x,
      expiry: resetCycle(x.expiry, x.cycle, yesterday) ?? x.expiry,
    }))
    .filter(
      (x) =>
        (!f.category || (x.category ?? "Other") === f.category) &&
        (!f.level || urgencyLevel(daysUntil(x.expiry, base)) === f.level) &&
        [x.name, x.allowance].some((s) =>
          s.toLowerCase().includes(f.query.trim().toLowerCase()),
        ),
    );
  const sorted = sortByUrgency(rows);
  if (f.sort === "Name")
    return sorted.sort((a, b) => a.name.localeCompare(b.name));
  return f.sort === "Latest" ? sorted.reverse() : sorted;
}
export function upsert(items: Item[], item: Item) {
  return items.some((x) => x.id === item.id)
    ? items.map((x) => (x.id === item.id ? item : x))
    : [...items, item];
}
