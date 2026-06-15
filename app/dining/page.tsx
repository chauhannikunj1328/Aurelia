import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Image from "next/image";

export const metadata = { title: "Dining — Aurelia" };

export default function DiningPage() {
  return (
    <>
      <Navbar />

      <PageHero
        title={"Flavors Worth\nthe Stay"}
        image="/images/W2eeIoIC1arHmMobKSPU8jAwVY.jpg"
        imageAlt="Aurelia dining"
        subtitle="Where flavour becomes art and every moment feels curated."
      />

      {/* Intro */}
      <section style={{ background: "var(--bg)", padding: "100px 0" }}>
        <div className="grid-2col" style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 clamp(20px,5vw,80px)" }}>
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "20px" }}>/ Dining</p>
            <h2 style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "clamp(36px,4vw,60px)", fontWeight: 300, lineHeight: 1.1, color: "var(--text)", marginBottom: "28px" }}>
              A Restaurant That Earns its Place in Your Memory
            </h2>
            <p style={{ fontSize: "15px", lineHeight: 1.85, color: "var(--text-muted)", marginBottom: "20px" }}>
              Indulge in a world of refined tastes crafted in the centre of Europe. Our kitchen
              is led by a team obsessed with seasonal produce, honest technique, and the kind of
              flavour that stays with you long after the meal is over.
            </p>
            <p style={{ fontSize: "15px", lineHeight: 1.85, color: "var(--text-muted)" }}>
              From intimate dinners to celebratory feasts, every dish is designed to feel personal —
              a reflection of where you are, and the best version of it.
            </p>
          </div>
          <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden" }}>
            <Image src="/images/Kf66WKXP16ItwFl36hqGDVuWPU.png" alt="Aurelia dining interior" fill style={{ objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* Crimson accent */}
      <section style={{ background: "var(--accent)", padding: "100px clamp(20px,5vw,80px)", textAlign: "center" }}>
        <p style={{ fontSize: "11px", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(240,237,228,0.6)", marginBottom: "16px" }}>/ Reservations</p>
        <h2 style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "clamp(40px,6vw,80px)", fontWeight: 300, color: "#f0ede4", lineHeight: 1, marginBottom: "28px" }}>
          Reserve Your Table
        </h2>
        <p style={{ fontSize: "15px", color: "rgba(240,237,228,0.7)", maxWidth: "480px", margin: "0 auto 36px", lineHeight: 1.8 }}>
          We recommend booking in advance. Walk-ins are welcome subject to availability.
        </p>
        <a
          href="/contact"
          style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#f0ede4", textDecoration: "none", border: "1px solid rgba(240,237,228,0.4)", padding: "13px 32px", display: "inline-block" }}
        >
          Make a Reservation
        </a>
      </section>

      {/* Three feature images */}
      <section style={{ background: "var(--surface)", padding: "80px 0" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 clamp(20px,5vw,80px)" }}>
          <div className="rooms-grid">
            {["/images/lUVfpLQXpphoShyclmvzGrJpWfc.png", "/images/OsG8PpeZIWdNfZVcqCcUzx7Vbus.png", "/images/Eg2S7D2ctZG2CSzaqZwEB9FquXQ.png"].map((img, i) => (
              <div key={i} style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
                <Image src={img} alt="Dining" fill style={{ objectFit: "cover" }} />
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
