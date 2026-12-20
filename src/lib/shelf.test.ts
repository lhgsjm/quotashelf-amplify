import { it, expect } from "vitest";
import { readShelf, visible, defaults, upsert } from "./shelf";
import { daysUntil, today, resetCycle, type Item } from "./dates";
const base = "2025-02-28";
const a: Item = {
  id: "a",
  name: "Zoo",
  allowance: "50 calls",
  expiry: "2025-01-31",
  cycle: "monthly",
};
const b: Item = {
  ...a,
  id: "b",
  category: "API",
  name: "Alpha",
  expiry: "2025-03-15",
  cycle: "none",
};
const view = (f: Partial<typeof defaults>) =>
  visible([a, b], base, { ...defaults, ...f }).map((x) => x.id);
it("keeps today visible", () =>
  expect(visible([a], base)[0].expiry).toBe(base));
it("restores month end after February", () =>
  expect(visible([a], "2025-03-01")[0].expiry).toBe("2025-03-31"));
it("retains expired trials", () =>
  expect(daysUntil(visible([b], "2025-03-16")[0].expiry, "2025-03-16")).toBe(
    -1,
  ));
it("clamps century leap exceptions", () =>
  expect(resetCycle("2096-02-29", "yearly", "2099-03-01")).toBe("2100-02-28"));
it("uses local day for equivalent instants across offsets", () => {
  const east = new Date("2025-03-01T01:00:00+14:00");
  const west = new Date("2025-02-28T01:00:00-10:00");
  expect(today(east)).toBe(today(west));
  expect(today(east)).toBe(new Intl.DateTimeFormat("sv-SE").format(east));
});
it("combines filters after projection", () =>
  expect(view({ query: " CALL ", category: "API", level: "yellow" })).toEqual([
    "b",
  ]));
it("returns no matches", () =>
  expect(view({ query: "zoo", level: "yellow" })).toEqual([]));
it("orders by name", () => expect(view({ sort: "Name" })).toEqual(["b", "a"]));
it("orders by latest", () =>
  expect(view({ sort: "Latest" })).toEqual(["b", "a"]));
it("updates by id without changing anchors", () =>
  expect(upsert([a, b], { ...a, name: "New" })).toEqual([
    { ...a, name: "New" },
    b,
  ]));
it("adds a new id", () => expect(upsert([a], b)).toEqual([a, b]));
it("reads legacy backups", () =>
  expect(readShelf(JSON.stringify([a, b]))).toEqual([
    { ...a, category: "Other" },
    b,
  ]));
it.each(["{", "{}", "[null]", JSON.stringify([a, a])])("rejects %s", (raw) =>
  expect(() => readShelf(raw)).toThrow(),
);
it.each([
  { expiry: "2025-02-29" },
  { expiry: 5 },
  { name: " " },
  { allowance: null },
  { cycle: "weekly" },
  { category: "bad" },
])("rejects invalid second row %j", (patch) =>
  expect(() => readShelf(JSON.stringify([a, { ...b, ...patch }]))).toThrow(
    "Record 2",
  ),
);

it.each([
  ["name", 60],
  ["allowance", 80],
  ["id", 128],
] as const)("accepts %s at its length limit", (key, limit) => {
  const record = { ...b, [key]: "x".repeat(limit) };
  expect(readShelf(JSON.stringify([record]))).toEqual([record]);
});

it.each([
  ["name", 61],
  ["allowance", 81],
  ["id", 129],
] as const)("rejects an oversized %s in a later record", (key, length) => {
  const record = { ...b, [key]: "x".repeat(length) };
  expect(() => readShelf(JSON.stringify([a, record]))).toThrow(
    "Record 2: invalid " + key + ".",
  );
});

it.each([
  ["Soonest", ["a", "c"]],
  ["Latest", ["c", "a"]],
  ["Name", ["c", "a"]],
] as const)("applies %s ordering within filtered recurring results", (sort, ids) => {
  const c = { ...a, id: "c", name: "Beta", expiry: "2025-01-03" };
  const rows = visible([b, c, a], base, {
    query: " CALLS ", category: "Other", level: "red", sort,
  });
  expect(rows.map((row) => row.id)).toEqual(ids);
});

it("edits only the selected ID after importing two deadlines for one service", () => {
  const second = { ...b, name: a.name, allowance: "x".repeat(80) };
  const records = readShelf(JSON.stringify([a, second]));
  expect(records[1]).toEqual(second);
  const edited = { ...second, allowance: "100 calls" };
  expect(upsert(records, edited)).toEqual([records[0], edited]);
});

it("rejects the whole backup when a later allowance exceeds 80 characters", () => {
  const raw = JSON.stringify([a, { ...b, allowance: "x".repeat(81) }]);
  expect(() => readShelf(raw)).toThrow("Record 2: invalid allowance.");
});
