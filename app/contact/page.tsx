import Navbar from "@/components/Navbar";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export const metadata = { title: "Contact — Aurelia" };

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <section style={{ background: "var(--bg)", paddingTop: "140px", paddingBottom: "100px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 clamp(20px,5vw,80px)" }}>
          {/* Heading */}
          <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "16px" }}>
            / Contact
          </p>
          <h1
            style={{
              fontFamily: "Cormorant, Georgia, serif",
              fontSize: "clamp(48px, 8vw, 100px)",
              fontWeight: 300,
              lineHeight: 1,
              color: "var(--text)",
              letterSpacing: "-0.02em",
              marginBottom: "16px",
            }}
          >
            Get In Touch
          </h1>
          <p style={{ fontSize: "15px", color: "var(--text-muted)", marginBottom: "72px" }}>
            We&apos;d love to hear from you.
          </p>

          <div className="grid-2col" style={{ alignItems: "flex-start" }}>
            {/* Left: contact info */}
            <div>
              <div style={{ display: "flex", flexDirection: "column", gap: "36px" }}>
                {[
                  { label: "Address", value: "123 Vista Boulevard, Palm Heights District,\nDowntown Marina Area" },
                  { label: "Phone", value: "+92 313 251 8909", href: "tel:+923132518909" },
                  { label: "Email", value: "hello@aurelia.com", href: "mailto:hello@aurelia.com" },
                ].map((item) => (
                  <div key={item.label}>
                    <p style={{ fontSize: "10px", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "10px" }}>
                      {item.label}
                    </p>
                    {item.href ? (
                      <a href={item.href} style={{ fontSize: "16px", color: "var(--text)", textDecoration: "none", lineHeight: 1.6 }}>
                        {item.value}
                      </a>
                    ) : (
                      <p style={{ fontSize: "16px", color: "var(--text)", lineHeight: 1.6, whiteSpace: "pre-line" }}>{item.value}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: form */}
            <form style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {[
                { label: "Name", type: "text", placeholder: "Your full name" },
                { label: "Email", type: "email", placeholder: "your@email.com" },
                { label: "Subject", type: "text", placeholder: "How can we help?" },
              ].map((field) => (
                <div key={field.label} style={{ borderBottom: "1px solid var(--border)", paddingBottom: "0", marginBottom: "0" }}>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    style={{
                      width: "100%",
                      background: "transparent",
                      border: "none",
                      borderBottom: "none",
                      padding: "20px 0",
                      color: "var(--text)",
                      fontSize: "15px",
                      outline: "none",
                      fontFamily: "inherit",
                    }}
                  />
                </div>
              ))}

              <div style={{ borderBottom: "1px solid var(--border)", marginBottom: "32px" }}>
                <textarea
                  rows={4}
                  placeholder="Your message"
                  style={{
                    width: "100%",
                    background: "transparent",
                    border: "none",
                    padding: "20px 0",
                    color: "var(--text)",
                    fontSize: "15px",
                    outline: "none",
                    resize: "none",
                    fontFamily: "inherit",
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  width: "100%",
                  background: "var(--accent)",
                  border: "none",
                  color: "#f0ede4",
                  fontSize: "11px",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  padding: "18px",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontWeight: 500,
                  transition: "background 0.2s",
                }}
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
