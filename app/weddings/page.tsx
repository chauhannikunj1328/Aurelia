import PageShell from "@/components/PageShell";
import Link from "next/link";

export const metadata = { title: "Weddings — Aurelia" };

export default function WeddingsPage() {
  return (
    <PageShell label="/ Weddings" title="Begin With Beauty">
      <section style={{ background: "var(--bg)", padding: "80px 0 120px" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 40px" }}>
          <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "24px" }}>
            Weddings at AURELIA are designed to feel personal, beautiful, and unforgettable.
            From intimate ceremonies to grand celebrations, every detail is shaped around
            your story — not a template.
          </p>
          <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "48px" }}>
            Our dedicated wedding team works alongside you from the first conversation to
            the last dance, ensuring the day unfolds exactly as you imagined it.
          </p>
          <Link
            href="/contact"
            style={{
              fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase",
              color: "var(--bg)", background: "var(--text)", textDecoration: "none",
              padding: "14px 32px", display: "inline-block",
            }}
          >
            Start Planning
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
