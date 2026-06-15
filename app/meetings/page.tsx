import PageShell from "@/components/PageShell";
import Image from "next/image";

export const metadata = { title: "Meetings — Aurelia" };

export default function MeetingsPage() {
  return (
    <PageShell label="/ Meetings" title="Work With a View">
      <section style={{ background: "var(--bg)", padding: "80px 0 120px" }}>
        <div className="grid-2col" style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
          <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
            <Image src="/images/w37VRnVmWKiyyGURI2yNe9ryA4.png" alt="Aurelia meetings" fill style={{ objectFit: "cover" }} />
          </div>
          <div>
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "24px" }}>
              Spaces designed for focus and inspiration. Host your next meeting, workshop,
              or corporate retreat in an environment that elevates every conversation.
            </p>
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)" }}>
              State-of-the-art AV, natural light, breakout spaces, and seamless catering —
              all managed so you can stay focused on what matters.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
