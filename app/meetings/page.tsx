import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Image from "next/image";

export const metadata = { title: "Meetings — Aurelia" };

const features = [
  { title: "Flexible Spaces", body: "Configurable rooms for boardrooms, workshops, town halls, or intimate strategy sessions." },
  { title: "Full AV Suite", body: "4K displays, wireless presentation, professional sound, and dedicated tech support on call." },
  { title: "Seamless Catering", body: "From working lunches to multi-course dinners — all handled so you stay focused." },
  { title: "Overnight Packages", body: "Combine meeting space with Aurelia rooms for a fully integrated corporate retreat." },
];

export default function MeetingsPage() {
  return (
    <>
      <Navbar />

      <PageHero
        title={"Meetings\nThat Flow"}
        image="/images/w37VRnVmWKiyyGURI2yNe9ryA4.png"
        imageAlt="Aurelia meetings"
        subtitle="Spaces designed for focus, creativity, and the kind of conversation that moves things forward."
      />

      {/* Intro */}
      <section style={{ background: "var(--bg)", padding: "100px 0" }}>
        <div className="grid-2col" style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 clamp(20px,5vw,80px)" }}>
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "20px" }}>/ Meetings & Events</p>
            <h2 style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "clamp(36px,4vw,60px)", fontWeight: 300, lineHeight: 1.1, color: "var(--text)", marginBottom: "28px" }}>
              Work With a View
            </h2>
            <p style={{ fontSize: "15px", lineHeight: 1.85, color: "var(--text-muted)", marginBottom: "20px" }}>
              Host your next meeting, workshop, or corporate retreat in an environment that
              elevates every conversation. Our spaces blend the focus of a professional venue
              with the atmosphere of a luxury hotel.
            </p>
            <p style={{ fontSize: "15px", lineHeight: 1.85, color: "var(--text-muted)" }}>
              State-of-the-art AV, natural light, breakout spaces, and seamless catering —
              all managed so you can stay focused on what matters.
            </p>
          </div>
          <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
            <Image src="/images/gH4tZo5HIfRgI0xXhAK2kL6JLp0.png" alt="Meeting space" fill style={{ objectFit: "cover" }} />
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section style={{ background: "var(--surface)", padding: "80px 0" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 clamp(20px,5vw,80px)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "2px" }}>
            {features.map((f) => (
              <div key={f.title} style={{ background: "var(--bg)", padding: "40px 32px", borderTop: "2px solid var(--accent)" }}>
                <p style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "22px", fontWeight: 400, color: "var(--text)", marginBottom: "12px" }}>
                  {f.title}
                </p>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.75 }}>{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Crimson accent */}
      <section style={{ background: "var(--accent)", padding: "100px clamp(20px,5vw,80px)", textAlign: "center" }}>
        <h2 style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "clamp(40px,6vw,80px)", fontWeight: 300, color: "#f0ede4", lineHeight: 1, marginBottom: "28px" }}>
          Plan Your Event
        </h2>
        <p style={{ fontSize: "15px", color: "rgba(240,237,228,0.7)", maxWidth: "460px", margin: "0 auto 36px", lineHeight: 1.8 }}>
          Talk to our events team to find the right space and package for your next gathering.
        </p>
        <a href="/contact" style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "#f0ede4", textDecoration: "none", border: "1px solid rgba(240,237,228,0.4)", padding: "13px 32px", display: "inline-block" }}>
          Get in Touch
        </a>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
