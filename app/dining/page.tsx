import PageShell from "@/components/PageShell";
import Image from "next/image";

export const metadata = { title: "Dining — Aurelia" };

export default function DiningPage() {
  return (
    <PageShell label="/ Dining" title="Taste the Stay">
      <section style={{ background: "var(--bg)", padding: "80px 0 120px" }}>
        <div className="grid-2col" style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
          <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
            <Image src="/images/W2eeIoIC1arHmMobKSPU8jAwVY.jpg" alt="Aurelia dining" fill style={{ objectFit: "cover" }} />
          </div>
          <div>
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "24px" }}>
              Where flavour becomes art and every moment feels curated. Indulge in a world
              of refined tastes crafted in the centre of Europe, with seasonal menus
              designed around the finest local produce.
            </p>
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)" }}>
              From intimate dinners to celebratory feasts, our kitchen is your stage.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
