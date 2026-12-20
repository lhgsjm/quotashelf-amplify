import { it, expect } from "vitest";
import {
  daysUntil,
  urgencyLevel,
  resetCycle,
  sortByUrgency,
  groupMonth,
  moveMonth,
  type Item,
} from "./dates";
it("counts signed calendar days across DST and leap years", () => {
  expect(daysUntil("2026-03-09", "2026-03-07")).toBe(2);
  expect(daysUntil("2024-02-28", "2024-03-01")).toBe(-2);
  expect(() => daysUntil("2025-02-29")).toThrow();
});
it("includes threshold days", () =>
  expect([-1, 0, 7, 8, 30, 31].map(urgencyLevel)).toEqual([
    "red",
    "red",
    "red",
    "yellow",
    "yellow",
    "green",
  ]));
it("clamps without drift", () => {
  const anchor = "2024-01-31";
  expect(resetCycle(anchor, "monthly", anchor)).toBe("2024-02-29");
  expect(resetCycle(anchor, "monthly", "2024-02-29")).toBe("2024-03-31");
  expect(resetCycle("2024-02-29", "yearly", "2027-03-01")).toBe("2028-02-29");
  expect(resetCycle(anchor, "none", anchor)).toBeNull();
  expect(moveMonth("2026-12-01", 1)).toBe("2027-01-01");
});
it("keeps collisions and original order", () => {
  const items: Item[] = ["2027-02-01", "2027-01-02", "2027-01-02"].map(
    (expiry, i) => ({
      expiry,
      name: String(i),
      id: String(i),
      allowance: "10",
      cycle: "none",
    }),
  );
  expect(sortByUrgency(items)[0]).toBe(items[1]);
  expect(groupMonth(items, "2027-01")).toEqual({
    "2027-01-02": items.slice(1),
  });
});

it.each([
  ["2024-02-28", "2024-02-29"],
  ["2024-02-29", "2025-02-28"],
  ["2025-02-27", "2025-02-28"],
  ["2025-02-28", "2026-02-28"],
  ["2028-02-28", "2028-02-29"],
  ["2028-02-29", "2029-02-28"],
])("advances a yearly leap-day anchor after %s to %s", (base, expected) => {
  expect(resetCycle("2024-02-29", "yearly", base)).toBe(expected);
});

it("alphabetizes a shared day and preserves ties without mutating input", () => {
  const items: Item[] = ["Zoo", "Alpha", "Alpha"].map((name, i) => ({
    id: String(i), name, expiry: "2028-02-29", allowance: "1", cycle: "none",
  }));
  const [z, first, second] = items;
  expect(groupMonth(items, "2028-02")).toEqual({
    "2028-02-29": [first, second, z],
  });
  expect(items).toEqual([z, first, second]);
});
