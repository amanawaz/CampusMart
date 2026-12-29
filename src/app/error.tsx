"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div style={{ textAlign: "center", padding: "5rem 1rem" }}>
      <h2 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "1rem" }}>
        Something went wrong
      </h2>
      <button
        type="button"
        onClick={() => reset()}
        style={{
          padding: "0.5rem 1.25rem",
          borderRadius: "0.375rem",
          backgroundColor: "#4f46e5",
          color: "#ffffff",
          border: "none",
          cursor: "pointer",
        }}
      >
        Try again
      </button>
    </div>
  );
}