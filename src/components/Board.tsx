import { type Item, daysUntil, urgencyLevel } from "../lib/dates";
type Props = {
  base: string;
  edit: (id: string) => void;
  remove: (id: string) => void;
};
export function CountdownCard({
  item,
  base,
  edit,
  remove,
}: Props & { item: Item }) {
  const days = daysUntil(item.expiry, base);
  return (
    <article className={urgencyLevel(days)}>
      <strong>
        {days < 0
          ? -days + " days overdue"
          : days === 0
            ? "Due today"
            : days === 1
              ? "1 day left"
              : days + " days left"}
      </strong>
      <h2>{item.name}</h2>
      {item.allowance}
      <p>
        {item.cycle === "none" ? "Expires" : "Resets"} · {item.expiry}
      </p>
      <small>
        {item.category ?? "Other"} ·{" "}
        {item.cycle !== "none" ? item.cycle : "One-time deadline"}
      </small>
      <div>
        <button type="button" aria-label={"Edit " + item.name} onClick={() => edit(item.id)}>
          Edit
        </button>
        <button type="button"
          aria-label={"Remove " + item.name}
          onClick={() => remove(item.id)}
        >
          Remove
        </button>
      </div>
    </article>
  );
}
export default function Board({ items, ...props }: Props & { items: Item[] }) {
  return (
    <section className="cards">
      {items.map((item) => (
        <CountdownCard key={item.id} item={item} {...props} />
      ))}
    </section>
  );
}
