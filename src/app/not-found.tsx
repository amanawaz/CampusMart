import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "5rem 1rem" }}>
      <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: "0.75rem" }}>
        404
      </h1>
      <p style={{ marginBottom: "1.25rem", opacity: 0.75 }}>
        We couldn&apos;t find that page or listing.
      </p>
      <Link href="/" style={{ textDecoration: "underline" }}>
        Browse listings
      </Link>
    </div>
  );
}