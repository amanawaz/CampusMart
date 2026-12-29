import Link from "next/link";
import { CONDITION_LABELS, formatPrice } from "@/lib/utils";
import type { Listing } from "@/lib/mock-data";

export type ListingCardData = Pick<
  Listing,
  "id" | "title" | "price" | "condition" | "imageUrl" | "featured" | "category"
>;

export function ListingCard({ listing }: { listing: ListingCardData }) {
  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-card transition hover:shadow-md">
      <Link href={`/listings/${listing.id}`} className="block">
        <div
          className="relative flex aspect-[4/3] items-center justify-center bg-muted text-4xl"
          aria-hidden
        >
          📦
          {listing.featured && (
            <span className="absolute left-2 top-2 rounded-md bg-amber-400 px-2 py-0.5 text-xs font-semibold text-black">
              Featured
            </span>
          )}
        </div>
        <div className="space-y-1 p-4">
          <h3 className="line-clamp-1 font-semibold">{listing.title}</h3>
          <p className="text-lg font-bold text-primary">
            {formatPrice(listing.price)}
          </p>
          <p className="text-xs text-muted-foreground">
            {listing.category.name} · {CONDITION_LABELS[listing.condition]}
          </p>
        </div>
      </Link>
    </article>
  );
}

export function ListingGrid({ listings }: { listings: ListingCardData[] }) {
  if (listings.length === 0) {
    return (
      <p className="py-12 text-center text-muted-foreground">
        No listings found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {listings.map((l) => (
        <ListingCard key={l.id} listing={l} />
      ))}
    </div>
  );
}