import PageShell from "@/components/PageShell";
import Image from "next/image";

export const metadata = { title: "About — Aurelia" };

export default function AboutPage() {
  return (
    <PageShell label="/ About" title="Our Story">
      <section style={{ background: "var(--bg)", padding: "100px 0" }}>
        <div
          className="grid-2col"
          style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}
        >
          <div>
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "32px" }}>
              AURELIA is where beautiful places meet effortless stays. We curate exceptional
              accommodations that blend comfort, design, and location — so every stay feels
              thoughtfully chosen.
            </p>
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "32px" }}>
              Whether you&apos;re travelling for work or leisure, our spaces are designed to
              leave you refreshed, inspired, and already planning your return. We believe
              hospitality is an art form — one that lives in every detail, from the first
              impression to the last goodbye.
            </p>
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)" }}>
              Indulge in a world of refined tastes crafted in the centre of Europe, where
              flavour becomes art and every moment feels curated.
            </p>
          </div>
          <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden" }}>
            <Image
              src="/images/Bgo8R5ekG2cpA7gcxw1hq7lwh0.png"
              alt="Aurelia aesthetic"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
