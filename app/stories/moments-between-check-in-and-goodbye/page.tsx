import Navbar from "@/components/Navbar";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Moments Between Check-In and Goodbye — Aurelia" };

export default function Story2() {
  return (
    <>
      <Navbar />
      <section style={{ paddingTop: "120px", background: "var(--bg)" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "0 clamp(20px,5vw,40px)" }}>
          <Link href="/stories" style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "32px" }}>← Stories</Link>
          <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "16px" }}>December 18, 2025</p>
          <h1 style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "clamp(36px,6vw,72px)", fontWeight: 300, lineHeight: 1.05, color: "var(--text)", marginBottom: "40px", letterSpacing: "-0.02em" }}>
            Moments Between Check-In and Goodbye
          </h1>
          <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden", marginBottom: "56px" }}>
            <Image src="/images/jkrN8mvDbY7UDlXBrst6vS3r2E.png" alt="Moments" fill style={{ objectFit: "cover" }} />
          </div>
        </div>
        <div style={{ maxWidth: "680px", margin: "0 auto", padding: "0 clamp(20px,5vw,40px) 100px" }}>
          {[
            { heading: "It's Never Just One Thing", body: "A stay is never just one thing. It is a sequence of small moments that accumulate into a memory: the first morning coffee, an unexpected view, the ease of a conversation with staff who actually see you. We design for these in-between moments as carefully as we design for the obvious ones." },
            { heading: "The Architecture of Ease", body: "Aurelia's spaces are designed to reduce the friction of being somewhere new. The layout is intuitive. The lighting is considered for every hour. The service is present without being performative. All of this adds up to a kind of ease that becomes noticeable only when you've returned home and realised it's gone." },
            { heading: "Staff Who Remember Your Name", body: "Hospitality is not a transaction. It's a relationship built over the course of a stay — sometimes short, sometimes long — through small acts of attention. At Aurelia, this is not trained behaviour. It is the culture of the place." },
            { heading: "The Memory That Outlasts the Stay", body: "A stay that ends well feels, in retrospect, larger than its duration. You carry it with you — not as a photograph but as a feeling. At Aurelia, we design for that feeling. The result is a stay that feels, in retrospect, larger than its duration." },
          ].map((s) => (
            <div key={s.heading} style={{ marginBottom: "48px" }}>
              <h2 style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "clamp(22px,3vw,30px)", fontWeight: 400, color: "var(--text)", marginBottom: "16px" }}>{s.heading}</h2>
              <p style={{ fontSize: "16px", lineHeight: 1.9, color: "var(--text-muted)" }}>{s.body}</p>
            </div>
          ))}
        </div>
      </section>
      <CTA />
      <Footer />
    </>
  );
}
