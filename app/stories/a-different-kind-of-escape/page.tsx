import PageShell from "@/components/PageShell";
import Image from "next/image";
export const metadata = { title: "A Different Kind of Escape — Aurelia" };
export default function Story1() {
  return (
    <PageShell label="/ Stories" title="A Different Kind of Escape">
      <section style={{ background: "var(--bg)", padding: "80px 0 120px" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "0 40px" }}>
          <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden", marginBottom: "56px" }}>
            <Image src="/images/nkuTtv3wFdDvIX5xgimU7lY0I.png" alt="A Different Kind of Escape" fill style={{ objectFit: "cover" }} />
          </div>
          <p style={{ fontSize: "16px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "24px" }}>Some escapes are about distance. Others are about depth — about slowing the pace until you notice things you'd normally rush past. Aurelia was built for the second kind.</p>
          <p style={{ fontSize: "16px", lineHeight: 1.9, color: "var(--text-muted)" }}>From the moment you arrive, there is an intention to every detail: the quality of light in the corridors, the weight of a linen duvet, the silence that greets you when you close the door behind you. This is what it means to truly escape.</p>
        </div>
      </section>
    </PageShell>
  );
}
