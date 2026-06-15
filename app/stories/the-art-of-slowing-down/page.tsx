import Navbar from "@/components/Navbar";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "The Art of Slowing Down — Aurelia" };

export default function Story3() {
  return (
    <>
      <Navbar />
      <section style={{ paddingTop: "120px", background: "var(--bg)" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "0 clamp(20px,5vw,40px)" }}>
          <Link href="/stories" style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "32px" }}>← Stories</Link>
          <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "16px" }}>December 10, 2025</p>
          <h1 style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "clamp(36px,6vw,72px)", fontWeight: 300, lineHeight: 1.05, color: "var(--text)", marginBottom: "40px", letterSpacing: "-0.02em" }}>
            The Art of Slowing Down
          </h1>
          <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden", marginBottom: "56px" }}>
            <Image src="/images/nzg8fDr0hzhA23MQmZDwgsEPpaU.jpg" alt="Slowing Down" fill style={{ objectFit: "cover" }} />
          </div>
        </div>
        <div style={{ maxWidth: "680px", margin: "0 auto", padding: "0 clamp(20px,5vw,40px) 100px" }}>
          {[
            { heading: "Speed Is the Enemy of Experience", body: "We live at a pace that makes most places feel like backdrops rather than destinations. Aurelia is an argument against that — a place designed to make you decelerate. The architecture invites pause. The service anticipates without intruding. The silence is cultivated." },
            { heading: "What Stillness Actually Feels Like", body: "Stillness is not emptiness. It is the state in which you begin to notice things: the quality of late afternoon light, the texture of a well-made bed, the way a room feels different when you have genuinely rested in it. Aurelia is built around these moments of noticing." },
            { heading: "The Practice of Being Present", body: "Most of us need a setting that makes presence feel like the natural choice. At Aurelia, that setting is deliberate. Every element of the experience — from the materials in the room to the rhythm of service — is designed to support a more attentive, more embodied way of being." },
            { heading: "Coming Back to Yourself", body: "The best thing a place can do is return you to yourself. Not the rushed, half-present version, but the one that has capacity for conversation, for observation, for rest. That is what slowing down is really for — and it is what Aurelia is designed to offer." },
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
