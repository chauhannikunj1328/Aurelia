import Navbar from "@/components/Navbar";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "A Different Kind of Escape — Aurelia Stories" };

export default function Story1() {
  return (
    <>
      <Navbar />
      <section style={{ paddingTop: "120px", background: "var(--bg)" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "0 clamp(20px,5vw,40px)" }}>
          <Link href="/stories" style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "32px" }}>
            ← Stories
          </Link>
          <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "16px" }}>December 26, 2025</p>
          <h1 style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "clamp(36px,6vw,72px)", fontWeight: 300, lineHeight: 1.05, color: "var(--text)", marginBottom: "40px", letterSpacing: "-0.02em" }}>
            A Different Kind of Escape
          </h1>
          <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden", marginBottom: "56px" }}>
            <Image src="/images/nkuTtv3wFdDvIX5xgimU7lY0I.png" alt="A Different Kind of Escape" fill style={{ objectFit: "cover" }} />
          </div>
        </div>
        <div style={{ maxWidth: "680px", margin: "0 auto", padding: "0 clamp(20px,5vw,40px) 100px" }}>
          {[
            { heading: "Rethinking What Escape Means", body: "Some escapes are about distance. Others are about depth — about slowing the pace until you notice things you'd normally rush past. Aurelia was built for the second kind. Escape doesn't always require distance. Sometimes, it's about finding a corner of the world that allows you to exist at a different frequency, at least for a little while." },
            { heading: "Comfort Without Compromise", body: "Every detail is designed to ease you into stillness. The quality of light in the corridors. The weight of a linen duvet. The silence that greets you when you close the door behind you. Nothing intrudes unnecessarily, yet nothing is missing. There is nothing quite like a room that feels like it was waiting for you." },
            { heading: "Disconnecting to Reconnect", body: "Aurelia is an argument against the always-on culture. There are no televisions mounted to face the bed. The Wi-Fi is fast when you need it and forgettable when you don't. The result is a kind of space that makes you want to put the phone down — and actually mean it." },
            { heading: "Returning Changed, Not Rushed", body: "The best escapes don't just offer rest. They offer a reset. You leave a place like Aurelia with a different relationship to pace — a reminder that slow is sometimes the most productive mode. That's the power of a stay designed not merely to host you, but to hold you." },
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
