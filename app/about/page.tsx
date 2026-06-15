import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Image from "next/image";

export const metadata = { title: "About — Aurelia" };

const cards = [
  { image: "/images/lUVfpLQXpphoShyclmvzGrJpWfc.png", label: "Our Spaces" },
  { image: "/images/OsG8PpeZIWdNfZVcqCcUzx7Vbus.png", label: "The Details" },
  { image: "/images/nHQSOI8KhxXZWcrRpVCkK66B2I.png", label: "The Experience" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <PageHero
        title={"More Than\nA Place to Stay"}
        image="/images/CuqtmnTZ5R7MUFjqqKLzxOuE.jpg"
        imageAlt="Aurelia architecture"
        subtitle="We believe a stay should feel like more than a room. It should feel like belonging somewhere."
      />

      {/* Main content */}
      <section style={{ background: "var(--bg)", padding: "100px 0" }}>
        <div
          className="grid-2col"
          style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 clamp(20px,5vw,80px)" }}
        >
          {/* Text */}
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "24px" }}>
              / About Aurelia
            </p>
            <h2
              style={{
                fontFamily: "Cormorant, Georgia, serif",
                fontSize: "clamp(36px, 4vw, 60px)",
                fontWeight: 300,
                lineHeight: 1.1,
                color: "var(--text)",
                marginBottom: "32px",
              }}
            >
              Where Beautiful Places Meet Effortless Stays
            </h2>
            <p style={{ fontSize: "15px", lineHeight: 1.85, color: "var(--text-muted)", marginBottom: "20px" }}>
              AURELIA is where beautiful places meet effortless stays. We curate exceptional
              accommodations that blend comfort, design, and location — so every stay feels
              thoughtfully chosen.
            </p>
            <p style={{ fontSize: "15px", lineHeight: 1.85, color: "var(--text-muted)", marginBottom: "20px" }}>
              Whether you&apos;re travelling for work or leisure, our spaces are designed to leave
              you refreshed, inspired, and already planning your return. We believe hospitality
              is an art form — one that lives in every detail, from the first impression to the
              last goodbye.
            </p>
            <p style={{ fontSize: "15px", lineHeight: 1.85, color: "var(--text-muted)" }}>
              Indulge in a world of refined tastes crafted in the centre of Europe, where
              flavour becomes art and every moment feels curated.
            </p>
          </div>

          {/* Image stacked pair */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
              <Image src="/images/3A53BTeppyXv4kXscSfBwXGHCs.png" alt="Aurelia view" fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
              <Image src="/images/7dMnmPMkcRWqcYHo12Ex4K7LQY.png" alt="Aurelia stairs" fill style={{ objectFit: "cover" }} />
            </div>
          </div>
        </div>
      </section>

      {/* Three image cards */}
      <section style={{ background: "var(--surface)", padding: "80px 0" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 clamp(20px,5vw,80px)" }}>
          <div className="rooms-grid">
            {cards.map((card) => (
              <div key={card.label} style={{ position: "relative", overflow: "hidden", aspectRatio: "4/3" }}>
                <Image src={card.image} alt={card.label} fill style={{ objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(12,11,9,0.7) 0%, transparent 60%)" }} />
                <p
                  style={{
                    position: "absolute",
                    bottom: "24px",
                    left: "24px",
                    fontSize: "11px",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--text)",
                  }}
                >
                  {card.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
