import type { Metadata } from "next";
import Link from "next/link";
import { SavedItemsProvider } from "@/components/saved-items-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CampusMart",
    template: "%s | CampusMart",
  },
  description: "A simple campus marketplace",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SavedItemsProvider>
          <header className="site-header">
            <Link href="/" className="brand">
              CampusMart
            </Link>
            <nav>
              <Link href="/">Browse</Link>
              <Link href="/saved">Saved items</Link>
            </nav>
          </header>

          <main className="page-container">{children}</main>

          <footer style={{ textAlign: "center", padding: "1.5rem 0" }}>
            © 2026 CampusMart · Built in CS554 Advanced Web Technologies
          </footer>
        </SavedItemsProvider>
      </body>
    </html>
  );
}