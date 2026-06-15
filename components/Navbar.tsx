"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Rooms", href: "/rooms" },
  { label: "Dining", href: "/dining" },
  { label: "Meetings", href: "/meetings" },
  { label: "Weddings", href: "/weddings" },
  { label: "Stories", href: "/stories" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ── Navbar bar ── */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          height: "64px",
          background: "rgba(12,11,9,0.55)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          borderBottom: "1px solid rgba(240,237,228,0.06)",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
          }}
        >
          {/* Decorative icon — ⊗ style compass mark */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ flexShrink: 0, opacity: 0.85 }}
          >
            <circle cx="10" cy="10" r="9" stroke="#f0ede4" strokeWidth="1" />
            <circle cx="10" cy="10" r="3.5" stroke="#f0ede4" strokeWidth="1" />
            <line x1="10" y1="1" x2="10" y2="19" stroke="#f0ede4" strokeWidth="1" />
            <line x1="1" y1="10" x2="19" y2="10" stroke="#f0ede4" strokeWidth="1" />
          </svg>

          <span
            style={{
              fontFamily: "NeueMontreal, system-ui, sans-serif",
              fontSize: "13px",
              letterSpacing: "0.16em",
              fontWeight: 500,
              color: "var(--text)",
              textTransform: "uppercase",
            }}
          >
            Aurelia
          </span>
        </Link>

        {/* Right side: Book Now + Hamburger */}
        <div style={{ display: "flex", alignItems: "center", gap: "0" }}>
          <Link
            href="/rooms"
            style={{
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#1a1714",
              background: "#f0ede4",
              textDecoration: "none",
              padding: "0 24px",
              height: "40px",
              display: "flex",
              alignItems: "center",
              fontWeight: 500,
              whiteSpace: "nowrap",
              transition: "background 0.2s",
            }}
          >
            Book Now
          </Link>

          {/* Hamburger — crimson background */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Open menu"
            style={{
              width: "40px",
              height: "40px",
              background: open ? "#7a1515" : "var(--accent)",
              border: "none",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "5px",
              padding: "0",
              transition: "background 0.2s",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                display: "block",
                width: "18px",
                height: "1.5px",
                background: "#f0ede4",
                transition: "transform 0.25s",
                transform: open ? "rotate(45deg) translateY(6.5px)" : "none",
              }}
            />
            <span
              style={{
                display: "block",
                width: "18px",
                height: "1.5px",
                background: "#f0ede4",
                opacity: open ? 0 : 1,
                transition: "opacity 0.2s",
              }}
            />
            <span
              style={{
                display: "block",
                width: "18px",
                height: "1.5px",
                background: "#f0ede4",
                transition: "transform 0.25s",
                transform: open ? "rotate(-45deg) translateY(-6.5px)" : "none",
              }}
            />
          </button>
        </div>
      </nav>

      {/* ── Full-screen menu overlay ── */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 40,
          background: "var(--bg)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "0 10vw",
          gap: "8px",
          pointerEvents: open ? "all" : "none",
          opacity: open ? 1 : 0,
          transform: open ? "none" : "translateY(-12px)",
          transition: "opacity 0.3s ease, transform 0.3s ease",
        }}
      >
        {links.map((l, i) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            style={{
              fontFamily: "Cormorant, Georgia, serif",
              fontSize: "clamp(36px, 6vw, 80px)",
              fontWeight: 300,
              color: "var(--text)",
              textDecoration: "none",
              lineHeight: 1.2,
              letterSpacing: "-0.01em",
              opacity: open ? 1 : 0,
              transform: open ? "none" : "translateY(10px)",
              transition: `opacity 0.35s ease ${i * 0.04}s, transform 0.35s ease ${i * 0.04}s, color 0.2s`,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text)")}
          >
            {l.label}
          </Link>
        ))}

        {/* Bottom contact info */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "10vw",
            right: "10vw",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: "16px",
            borderTop: "1px solid var(--border)",
            paddingTop: "24px",
            opacity: open ? 1 : 0,
            transition: "opacity 0.4s ease 0.3s",
          }}
        >
          <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>123 Vista Boulevard, Palm Heights</p>
          <a
            href="mailto:hello@aurelia.com"
            style={{ fontSize: "13px", color: "var(--text-muted)", textDecoration: "none" }}
          >
            hello@aurelia.com
          </a>
        </div>
      </div>
    </>
  );
}
