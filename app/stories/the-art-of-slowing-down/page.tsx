import PageShell from "@/components/PageShell";
import Image from "next/image";
export const metadata = { title: "The Art of Slowing Down — Aurelia" };
export default function Story3() {
  return (
    <PageShell label="/ Stories" title="The Art of Slowing Down">
      <section style={{ background: "var(--bg)", padding: "80px 0 120px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "0 40px" }}>
          <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden", marginBottom: "56px" }}>
            <Image src="/images/nzg8fDr0hzhA23MQmZDwgsEPpaU.jpg" alt="Slowing Down" fill style={{ objectFit: "cover" }} />
          </div>
          <p style={{ fontSize: "16px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "24px" }}>Speed is the enemy of experience. We live at a pace that makes most places feel like backdrops rather than destinations. Aurelia is an argument against that — a place designed to make you decelerate.</p>
          <p style={{ fontSize: "16px", lineHeight: 1.9, color: "var(--text-muted)" }}>The architecture invites pause. The service anticipates without intruding. The silence is cultivated. Here, slowing down is not a sacrifice — it is the entire point.</p>
        </div>
      </section>
    </PageShell>
  );
}
