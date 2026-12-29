"use client";

import { useState } from "react";
import { listings } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { useDebounce } from "@/hooks/use-debounce";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { SaveButton } from "@/components/save-button";
import { SavedCount } from "@/components/saved-count";

const categories = ["All", "Books", "Electronics", "Furniture", "Stationery"];

export function ListingBrowser() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [category, setCategory] = useLocalStorage("campusmart:category", "All");

  const filtered = listings.filter((listing) => {
    const matchesSearch =
      listing.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
      listing.description.toLowerCase().includes(debouncedQuery.toLowerCase());
    const matchesCategory =
      category === "All" || listing.category.name === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <section className="browser-section">
      <div className="browser-controls">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search CampusMart..."
          aria-label="Search listings"
        />
        <SavedCount />
      </div>

      <div className="category-filters" role="group" aria-label="Filter by category">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={category === cat ? "active" : ""}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="empty-message">No listings match your search.</p>
      ) : (
        <div className="listing-grid">
          {filtered.map((listing) => (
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
      )}
    </section>
  );
}