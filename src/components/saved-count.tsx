"use client";

import { useSavedItems } from "@/components/saved-items-provider";
import { formatPrice } from "@/lib/utils";

export function SavedCount() {
  const { items, clear } = useSavedItems();
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <p className="saved-summary">
      ❤️ {items.length} saved · {formatPrice(total)}{" "}
      {items.length > 0 && (
        <button type="button" className="text-button" onClick={clear}>
          Clear
        </button>
      )}
    </p>
  );
}
