"use client";

import { useSavedItems } from "@/components/saved-items-provider";
import { SaveButton } from "@/components/save-button";
import { formatPrice } from "@/lib/utils";

export function SavedItemsList() {
  const { items } = useSavedItems();

  if (items.length === 0) {
    return <p className="empty-message">Nothing saved yet</p>;
  }

  return (
    <div className="listing-grid">
      {items.map((listing) => (
        <article className="listing-card" key={listing.id}>
          <span className="category-tag">{listing.category.name}</span>
          <h3>{listing.title}</h3>
          <p>{listing.description}</p>
          <div className="card-bottom">
            <strong>{formatPrice(listing.price)}</strong>
            <SaveButton listing={listing} />
          </div>
        </article>
      ))}
    </div>
  );
}
