import Link from "next/link";
import { SavedItemsList } from "@/components/saved-items-list";

export default function SavedPage() {
  return (
    <main className="page-container">
      <Link href="/" className="back-link">← Back to CampusMart</Link>
      <h1>Saved items</h1>
      <p className="page-intro">Your favourite campus listings.</p>
      <SavedItemsList />
    </main>
  );
}
