import { categories } from "../lib/shelf";
import { type Item, type Cycle, shift } from "../lib/dates";
export default function EntryForm({
  base,
  initial,
  cancel,
  add,
}: {
  base: string;
  initial?: Item;
  cancel: () => void;
  add: (item: Item) => boolean;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const field = (key: string) => String(data.get(key)).trim();
        if (
          add({
            category: field("category"),
            id: initial?.id ?? crypto.randomUUID(),
            name: field("name"),
            allowance: field("allowance"),
            expiry: field("expiry"),
            cycle: field("cycle") as Cycle,
          }) &&
          !initial
        )
          e.currentTarget.reset();
      }}
    >
      <label>
        Service
        <input
          name="name"
          autoFocus={!!initial}
          defaultValue={initial?.name}
          required
          pattern=".*\S.*"
          maxLength={60}
          placeholder="Project or provider"
        />
      </label>
      <label>
        Allowance
        <input
          name="allowance"
          defaultValue={initial?.allowance}
          required
          pattern=".*\S.*"
          maxLength={80}
          placeholder="500 build minutes"
        />
      </label>
      <label>
        Expiry / first reset
        <input
          type="date"
          required
          name="expiry"
          min="1900-01-01"
          max="9998-12-31"
          defaultValue={initial?.expiry ?? shift(base, 7)}
        />
      </label>
      <label>
        Cycle
        <select name="cycle" defaultValue={initial?.cycle}>
          <option value="none">One-time</option>
          <option value="monthly">Monthly</option>
          <option value="yearly">Yearly</option>
        </select>
      </label>
      <label>
        Category
        <select name="category" defaultValue={initial?.category}>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </label>
      <button type="submit" className="active">
        {initial ? "Save changes" : "+ Add deadline"}
      </button>
      {initial && (
        <button type="button" onClick={cancel}>
          Cancel edit
        </button>
      )}
    </form>
  );
}
