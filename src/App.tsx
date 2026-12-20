import { useEffect, useState } from "react";
import {
  type Item,
  daysUntil,
  today,
  sortByUrgency,
  urgencyLevel,
} from "./lib/dates";
import { categories, defaults, readShelf, visible, upsert } from "./lib/shelf";
import { seed } from "./seed";
import Board from "./components/Board";
import Calendar from "./components/Calendar";
import EntryForm from "./components/EntryForm";
import ExportButton from "./components/ExportButton";
function load(mode: string) {
  try {
    const raw = localStorage.getItem("qs.v1." + mode);
    const items: Item[] =
      raw === null ? (mode === "demo" ? seed(today()) : []) : readShelf(raw);
    return { items, error: false };
  } catch {
    return { items: [] as Item[], error: true };
  }
}
function Shelf({ mode }: { mode: string }) {
  const [{ items, error }, set] = useState(() => load(mode));
  const [base, date] = useState(() => today());
  const [calendar, view] = useState(false);
  const [editing, edit] = useState<Item>();
  const [filters, filter] = useState(defaults);
  const [message, report] = useState("");
  useEffect(() => {
    const timer = setInterval(() => date(today()), 30000);
    return () => clearInterval(timer);
  }, []);
  function save(next: Item[]) {
    try {
      localStorage.setItem("qs.v1." + mode, JSON.stringify(next));
      set({ items: next, error: false });
      edit(undefined);
      filter(defaults);
      report("");
      return true;
    } catch {
      alert("Storage unavailable. Changes were not saved.");
      return false;
    }
  }
  if (error)
    return (
      <p role="alert">
        Cannot read this shelf. Check browser storage. Existing data has been
        preserved.
      </p>
    );
  const sorted = sortByUrgency(items);
  const upcoming = visible(items, base, filters);
  return (
    <>
      <p>
        {mode === "demo"
          ? "Demo · Fictional examples. Changes stay on this demo shelf."
          : "Personal · Stored only in this browser. Never enter credentials."}
      </p>
      <details>
        <summary>New here? Start with a trial</summary>Choose a service and
        allowance, set tomorrow as a one-time expiry and add it. Check the
        countdown, then open Calendar. Use the personal shelf for your own
        records.
      </details>
      <EntryForm
        key={JSON.stringify(editing?.id) ?? "new"}
        initial={editing}
        cancel={() => edit(undefined)}
        base={base}
        add={(item) => save(upsert(items, item))}
      />
      <section className="filters" aria-label="Filter deadlines">
        <label>
          Search
          <input
            type="search"
            placeholder="Service or allowance"
            value={filters.query}
            onChange={(e) => filter({ ...filters, query: e.target.value })}
          />
        </label>
        <label>
          Urgency
          <select
            value={filters.level}
            onChange={(e) => filter({ ...filters, level: e.target.value })}
          >
            <option value="">All dates</option>
            <option value="red">Overdue or ≤7 days</option>
            <option value="yellow">8–30 days</option>
            <option value="green">31+ days</option>
          </select>
        </label>
        <label>
          Category
          <select
            value={filters.category}
            onChange={(e) => filter({ ...filters, category: e.target.value })}
          >
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Board order
          <select
            value={filters.sort}
            onChange={(e) => filter({ ...filters, sort: e.target.value })}
          >
            {["Soonest", "Latest", "Name"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <button type="button" onClick={() => filter(defaults)}>Clear filters</button>
      </section>
      <nav aria-label="Shelf actions">
        <button type="button"
          aria-pressed={!calendar}
          className={!calendar ? "active" : ""}
          onClick={() => view(false)}
        >
          Board
        </button>
        <button type="button"
          aria-pressed={calendar}
          className={calendar ? "active" : ""}
          onClick={() => view(true)}
        >
          Calendar
        </button>
        <ExportButton items={sorted} mode={mode} />
        <label>
          Import JSON
          <input
            type="file"
            accept=".json,application/json"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              e.target.value = "";
              if (!file) return;
              report("");
              try {
                const next = readShelf(await file.text());
                if (
                  confirm(
                    "Replace all " +
                      items.length +
                      " " +
                      mode +
                      " records with " +
                      next.length +
                      " imported records?",
                  ) &&
                  save(next)
                )
                  report("Imported " + next.length + " records.");
              } catch (err) {
                report(
                  err instanceof Error ? err.message : "Cannot read file.",
                );
              }
            }}
          />
        </label>
        {mode === "demo" && (
          <button type="button"
            onClick={() => {
              if (confirm("Replace demo changes with fresh examples?"))
                save(seed(base));
            }}
          >
            Reset demo
          </button>
        )}
      </nav>
      <div role="alert">{message}</div>
      <div className="counts" aria-live="polite" aria-atomic="true">
        {(["red", "yellow", "green"] as const).map((level, i) => (
          <strong key={level} className={level}>
            {
              upcoming.filter(
                (x) => urgencyLevel(daysUntil(x.expiry, base)) === level,
              ).length
            }{" "}
            · {["Due ≤7d or overdue", "8–30 days", "31+ days"][i]}
          </strong>
        ))}
      </div>
      <p role="status">
        {upcoming.length} of {items.length} · As of {base} · Showing the nearest
        date per service.
      </p>
      {!items.length ? (
        <p>
          Your shelf is empty. Add a deadline above or import a JSON backup.
        </p>
      ) : !upcoming.length ? (
        <p>No matches. Try clearing the filters.</p>
      ) : calendar ? (
        <Calendar items={upcoming} base={base} />
      ) : (
        <Board
          items={upcoming}
          base={base}
          edit={(id) => edit(items.find((x) => x.id === id))}
          remove={(id) => {
            if (confirm("Remove " + items.find((x) => x.id === id)?.name + "?"))
              save(items.filter((x) => x.id !== id));
          }}
        />
      )}
    </>
  );
}
export default function App() {
  const [mode, switchTo] = useState("demo");
  return (
    <main>
      <header>
        <b>▥ QuotaShelf</b>
        <button type="button" onClick={() => switchTo(mode === "demo" ? "personal" : "demo")}>
          {mode === "demo" ? "Open personal shelf" : "Open judge demo"}
        </button>
      </header>
      <h1>Deadline radar</h1>
      <Shelf key={mode} mode={mode} />
    </main>
  );
}
