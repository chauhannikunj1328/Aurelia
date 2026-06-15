import PageShell from "@/components/PageShell";

export const metadata = { title: "Contact — Aurelia" };

export default function ContactPage() {
  return (
    <PageShell label="/ Contact" title="Get in Touch">
      <section style={{ background: "var(--bg)", padding: "80px 0 120px" }}>
        <div className="grid-2col" style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
          <div>
            <p style={{ fontSize: "15px", lineHeight: 1.9, color: "var(--text-muted)", marginBottom: "48px" }}>
              Whether you&apos;re looking to book a room, plan an event, or simply want to
              know more — we&apos;d love to hear from you.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {[
                { label: "Phone", value: "+92 313 251 8909", href: "tel:+923132518909" },
                { label: "Email", value: "hello@aurelia.com", href: "mailto:hello@aurelia.com" },
                { label: "Address", value: "123 Vista Boulevard, Palm Heights District, Downtown Marina Area", href: undefined },
              ].map((item) => (
                <div key={item.label}>
                  <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "6px" }}>
                    {item.label}
                  </p>
                  {item.href ? (
                    <a href={item.href} style={{ fontSize: "16px", color: "var(--text)", textDecoration: "none" }}>{item.value}</a>
                  ) : (
                    <p style={{ fontSize: "16px", color: "var(--text)" }}>{item.value}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
          <form style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {["Name", "Email", "Subject"].map((field) => (
              <div key={field}>
                <label style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", display: "block", marginBottom: "8px" }}>
                  {field}
                </label>
                <input
                  type={field === "Email" ? "email" : "text"}
                  placeholder={field}
                  style={{
                    width: "100%", background: "var(--surface)", border: "1px solid var(--border)",
                    padding: "12px 16px", color: "var(--text)", fontSize: "14px",
                    outline: "none", fontFamily: "inherit",
                  }}
                />
              </div>
            ))}
            <div>
              <label style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", display: "block", marginBottom: "8px" }}>
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Your message"
                style={{
                  width: "100%", background: "var(--surface)", border: "1px solid var(--border)",
                  padding: "12px 16px", color: "var(--text)", fontSize: "14px",
                  outline: "none", resize: "vertical", fontFamily: "inherit",
                }}
              />
            </div>
            <button
              type="submit"
              style={{
                fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase",
                color: "var(--bg)", background: "var(--text)", border: "none",
                padding: "14px 32px", cursor: "pointer", alignSelf: "flex-start",
                fontFamily: "inherit",
              }}
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </PageShell>
  );
}
