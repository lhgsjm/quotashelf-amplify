import { shift, type Item } from "../lib/dates";
export function seed(base: string): Item[] {
  return [
    {
      id: "a",
      name: "Pebble Compute",
      category: "Compute",
      allowance: "120 demo hours",
      expiry: shift(base, 3),
      cycle: "monthly",
    },
    {
      id: "b",
      name: "Fern Storage",
      category: "Storage",
      allowance: "25 fictional GB",
      expiry: shift(base, 15),
      cycle: "monthly",
    },
    {
      id: "c",
      name: "Nimbus Studio",
      category: "Design",
      allowance: "Design trial",
      expiry: shift(base, 44),
      cycle: "none",
    },
    {
      id: "d",
      name: "Lumen API",
      category: "API",
      allowance: "8k sample calls",
      expiry: base,
      cycle: "monthly",
    },
  ];
}
