import { ListingBrowser } from "@/components/listing-browser";
import { NewsletterForm } from "@/components/newsletter-form";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <p className="eyebrow">Campus marketplace</p>
        <h1>Buy and sell with your campus community.</h1>
        <p>Browse books, electronics, furniture and stationery.</p>
      </section>

      <ListingBrowser />

      <footer className="newsletter-section">
        <h2>Get weekly campus deals</h2>
        <p>Subscribe using your university email address.</p>
        <NewsletterForm />
      </footer>
    </>
  );
}