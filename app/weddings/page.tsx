import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Image from "next/image";

export const metadata = { title: "Weddings — Aurelia" };

const steps = [
  { num: "01", title: "Initial Consultation", body: "We sit down — or connect virtually — to understand your vision, your story, and what matters most." },
  { num: "02", title: "Space & Menu Planning", body: "Choose your ceremony and reception spaces, dining style, and every detail in between." },
  { num: "03", title: "The Day Itself", body: "Our team is there from morning to midnight so you can be fully present for every moment." },
];

export default function WeddingsPage() {
  return (
    <>
      <Navbar />

      <PageHero
        title={"Your Day,\nYour Way"}
        image="/images/BW2Cdt3l5sECIrkpKvKcNvQmo.png"
        imageAlt="Aurelia weddings"
        subtitle="Weddings at Aurelia are designed to feel personal, beautiful, and unforgettable."
      />

      {/* Intro */}
      <section style={{ background: "var(--bg)", padding: "100px 0" }}>
        <div className="grid-2col" style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 clamp(20px,5vw,80px)" }}>
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "20px" }}>/ Weddings</p>
            <h2 style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "clamp(36px,4vw,60px)", fontWeight: 300, lineHeight: 1.1, color: "var(--text)", marginBottom: "28px" }}>
              Begin With Beauty
            </h2>
            <p style={{ fontSize: "15px", lineHeight: 1.85, color: "var(--text-muted)", marginBottom: "20px" }}>
              From intimate ceremonies to grand celebrations, every detail is shaped around
              your story — not a template. Our dedicated wedding team works alongside you
              from the first conversation to the last dance.
            </p>
            <p style={{ fontSize: "15px", lineHeight: 1.85, color: "var(--text-muted)", marginBottom: "36px" }}>
              Aurelia provides the architecture, the light, the cuisine, and the care. You bring
              the people and the moments. Together, we make something unforgettable.
            </p>
            <a href="/contact" style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text)", textDecoration: "none", border: "1px solid var(--border)", padding: "12px 28px", display: "inline-block" }}>
              Start Planning
            </a>
          </div>
          <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden" }}>
            <Image src="/images/4uOQia123xeqJfdROTJTqKfWRY.png" alt="Wedding at Aurelia" fill style={{ objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section style={{ background: "var(--surface)", padding: "80px 0" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 clamp(20px,5vw,80px)" }}>
          <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "16px" }}>/ How It Works</p>
          <h3 style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "clamp(30px,3.5vw,52px)", fontWeight: 300, color: "var(--text)", marginBottom: "56px" }}>Three Steps to Your Perfect Day</h3>
          <div className="rooms-grid">
            {steps.map((s) => (
              <div key={s.num} style={{ borderTop: "1px solid var(--border)", paddingTop: "28px" }}>
                <p style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "48px", fontWeight: 300, color: "var(--border)", lineHeight: 1, marginBottom: "20px" }}>{s.num}</p>
                <p style={{ fontSize: "17px", color: "var(--text)", fontWeight: 500, marginBottom: "12px" }}>{s.title}</p>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.75 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Crimson accent */}
      <section style={{ background: "var(--accent)", padding: "100px clamp(20px,5vw,80px)", textAlign: "center" }}>
        <h2 style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "clamp(40px,6vw,80px)", fontWeight: 300, color: "#f0ede4", lineHeight: 1, marginBottom: "28px" }}>
          Let&apos;s Create Something Beautiful
        </h2>
        <p style={{ fontSize: "15px", color: "rgba(240,237,228,0.7)", maxWidth: "460px", margin: "0 auto 36px", lineHeight: 1.8 }}>
          Reach out and we&apos;ll arrange a personal consultation with our wedding team.
        </p>
        <a href="/contact" style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#f0ede4", textDecoration: "none", border: "1px solid rgba(240,237,228,0.4)", padding: "13px 32px", display: "inline-block" }}>
          Book a Consultation
        </a>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
