import PageShell from "@/components/PageShell";
import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Aurelia Premier — Rooms" };

export default function PremierPage() {
  return (
    <PageShell label="/ Premier" title="Aurelia Premier">
      <section style={{ background: "var(--bg)", padding: "80px 0 120px" }}>
        <div className="grid-2col" style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
          <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden" }}>
            <Image src="/images/5baqDWM1vBNHKw7HCNQPGO3PFTw.jpg" alt="Aurelia Premier" fill style={{ objectFit: "cover" }} />
          </div>
          <div>
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "32px" }}>
              The pinnacle of the Aurelia experience. Our Premier suite commands sweeping
              views, generous proportions, and an uncompromising level of finish — for guests
              who settle only for the exceptional.
            </p>
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "48px" }}>
              Private terrace, butler service, grand king bed, twin en-suites, and a
              dedicated living and dining area. Your home above the city.
            </p>
            <Link
              href="/contact"
              style={{
                fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase",
                color: "var(--bg)", background: "var(--text)", textDecoration: "none",
                padding: "14px 32px", display: "inline-block",
              }}
            >
              Book This Room
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
