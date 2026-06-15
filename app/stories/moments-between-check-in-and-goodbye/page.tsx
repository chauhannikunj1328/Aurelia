import PageShell from "@/components/PageShell";
import Image from "next/image";
export const metadata = { title: "Moments Between Check-In and Goodbye — Aurelia" };
export default function Story2() {
  return (
    <PageShell label="/ Stories" title="Moments Between Check-In and Goodbye">
      <section style={{ background: "var(--bg)", padding: "80px 0 120px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "0 40px" }}>
          <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden", marginBottom: "56px" }}>
            <Image src="/images/jkrN8mvDbY7UDlXBrst6vS3r2E.png" alt="Moments" fill style={{ objectFit: "cover" }} />
          </div>
          <p style={{ fontSize: "16px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "24px" }}>A stay is never just one thing. It is a sequence of small moments that accumulate into a memory: the first morning coffee, an unexpected view, the ease of a conversation with staff who actually see you.</p>
          <p style={{ fontSize: "16px", lineHeight: 1.9, color: "var(--text-muted)" }}>At Aurelia, we design for these in-between moments as carefully as we design for the obvious ones. The result is a stay that feels, in retrospect, larger than its duration.</p>
        </div>
      </section>
    </PageShell>
  );
}
