import type { Item } from "../lib/dates";
export default function ExportButton({
  items,
  mode,
}: {
  items: Item[];
  mode: string;
}) {
  return (
    <button type="button"
      disabled={!items.length}
      onClick={() => {
        const link = document.createElement("a");
        const url = URL.createObjectURL(
          new Blob([JSON.stringify(items, null, 2)], {
            type: "application/json",
          }),
        );
        link.href = url;
        link.download = "quotashelf-" + mode + ".json";
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }}
    >
      ↓ Export JSON
    </button>
  );
}
