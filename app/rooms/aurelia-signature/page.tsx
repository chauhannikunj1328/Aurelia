import PageShell from "@/components/PageShell";
import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Aurelia Signature — Rooms" };

export default function SignaturePage() {
  return (
    <PageShell label="/ Signature" title="Aurelia Signature">
      <section style={{ background: "var(--bg)", padding: "80px 0 120px" }}>
        <div className="grid-2col" style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
          <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden" }}>
            <Image src="/images/y2z8SWTM9KYApISpwHugI0C9TU.jpg" alt="Aurelia Signature" fill style={{ objectFit: "cover" }} />
          </div>
          <div>
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "32px" }}>
              Elevated comfort meets curated design. The Aurelia Signature room offers a
              more generous living space with premium finishes, bespoke furniture, and an
              atmosphere that feels both refined and genuinely restful.
            </p>
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "48px" }}>
              Super king bed, walk-in wardrobe, deep soaking bath, and dedicated workspace.
              For guests who want more than a room — they want an experience.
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
