import Link from "next/link";

const navCols = [
  {
    heading: "Aurelia",
    links: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Rooms", href: "/rooms" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Dining",
    links: [
      { label: "Restaurant", href: "/dining" },
      { label: "Meetings", href: "/meetings" },
      { label: "Weddings", href: "/weddings" },
    ],
  },
  {
    heading: "Discover",
    links: [
      { label: "Stories", href: "/stories" },
      { label: "Gallery", href: "/#gallery" },
    ],
  },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", padding: "80px 0 40px" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
        {/* Top grid */}
        <div className="grid-footer" style={{ marginBottom: "80px" }}>
          <div>
            <p
              style={{
                fontFamily: "Cormorant, Georgia, serif",
                fontSize: "24px",
                fontWeight: 600,
                letterSpacing: "0.1em",
                color: "var(--text)",
                marginBottom: "20px",
              }}
            >
              AURELIA
            </p>
            <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "16px" }}>
              123 Vista Boulevard, Palm Heights District,<br />
              Downtown Marina Area
            </p>
            <p style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "4px" }}>
              <a href="tel:+923132518909" style={{ color: "inherit", textDecoration: "none" }}>+92 313 251 8909</a>
            </p>
            <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>
              <a href="mailto:hello@aurelia.com" style={{ color: "inherit", textDecoration: "none" }}>hello@aurelia.com</a>
            </p>
          </div>

          {navCols.map((col) => (
            <div key={col.heading}>
              <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "20px" }}>
                {col.heading}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {col.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    style={{ fontSize: "14px", color: "var(--text)", textDecoration: "none" }}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "40px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <p
            style={{
              fontFamily: "Cormorant, Georgia, serif",
              fontSize: "clamp(56px, 13vw, 180px)",
              fontWeight: 300,
              letterSpacing: "-0.04em",
              lineHeight: 0.85,
              color: "var(--border)",
              userSelect: "none",
            }}
          >
            AURELIA
          </p>
          <p style={{ fontSize: "12px", color: "var(--text-muted)" }}>© 2025 Aurelia. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
