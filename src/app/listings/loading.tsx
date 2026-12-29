export default function Loading() {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            style={{
              height: "18rem",
              borderRadius: "0.75rem",
              backgroundColor: "#e2e8f0",
            }}
          />
        ))}
      </div>
    );
  }