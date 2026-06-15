import PageShell from "@/components/PageShell";
import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Aurelia Essential — Rooms" };

export default function EssentialPage() {
  return (
    <PageShell label="/ Essential" title="Aurelia Essential">
      <section style={{ background: "var(--bg)", padding: "80px 0 120px" }}>
        <div className="grid-2col" style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
          <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden" }}>
            <Image src="/images/irpzvput8T6wavQdmcsbXA48hjw.jpg" alt="Aurelia Essential" fill style={{ objectFit: "cover" }} />
          </div>
          <div>
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "32px" }}>
              Clean lines, calm spaces. The Aurelia Essential is designed for travellers who
              value simplicity, comfort, and a well-considered environment. Every element has
              been chosen with intention — nothing superfluous, nothing missing.
            </p>
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "48px" }}>
              King bed, en-suite bathroom, high-speed Wi-Fi, and a curated minibar. The
              perfect base from which to explore.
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
