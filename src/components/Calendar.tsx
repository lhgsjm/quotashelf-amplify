import { useState } from "react";
import {
  type Item,
  daysUntil,
  groupMonth,
  moveMonth,
  shift,
  urgencyLevel,
} from "../lib/dates";
export default function Calendar({
  items,
  base,
}: {
  items: Item[];
  base: string;
}) {
  const current = base.slice(0, 7) + "-01";
  const [first, set] = useState(current);
  const groups = groupMonth(items, first.slice(0, 7));
  const offset = new Date(first).getUTCDay();
  return (
    <section>
      <nav aria-label="Calendar month">
        <button type="button" onClick={() => set(moveMonth(first, -1))}>← Prev</button>
        <b aria-live="polite">{first.slice(0, 7)}</b>
        <button type="button" onClick={() => set(moveMonth(first, 1))}>Next →</button>
        <button type="button" onClick={() => set(current)}>Today</button>
      </nav>
      {!Object.keys(groups).length && <p>No matching deadlines this month.</p>}
      <div className="month">
        {"Sun Mon Tue Wed Thu Fri Sat".split(" ").map((n) => (
          <b key={n}>{n}</b>
        ))}
        {Array.from(
          { length: daysUntil(moveMonth(first, 1), first) },
          (_, i) => {
            const day = shift(first, i);
            return (
              <div
                key={day}
                className={day === base ? "today" : ""}
                style={{ gridColumnStart: i === 0 ? offset + 1 : undefined }}
              >
                {i + 1}
                {groups[day]?.map((item) => (
                  <strong
                    className={urgencyLevel(daysUntil(day, base))}
                    key={item.id}
                  >
                    {item.name}
                  </strong>
                ))}
              </div>
            );
          },
        )}
      </div>
    </section>
  );
}
