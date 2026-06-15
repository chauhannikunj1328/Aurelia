"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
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
          padding: "20px clamp(20px, 4vw, 40px)",
          background: "linear-gradient(to bottom, rgba(12,11,9,0.9) 0%, transparent 100%)",
        }}
      >
        <Link
          href="/"
          style={{
            fontFamily: "Cormorant, Georgia, serif",
            fontSize: "18px",
            letterSpacing: "0.12em",
            color: "var(--text)",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          AURELIA
        </Link>

        {/* Desktop nav */}
        <div
          style={{
            display: "flex",
            gap: "32px",
            alignItems: "center",
          }}
          className="hidden md:flex"
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                fontSize: "12px",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--text-muted)",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/rooms"
            style={{
              fontSize: "11px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--text)",
              textDecoration: "none",
              border: "1px solid rgba(240,237,228,0.3)",
              padding: "8px 20px",
              transition: "border-color 0.2s, background 0.2s",
            }}
          >
            Book Now
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            gap: "5px",
            padding: "4px",
          }}
          aria-label="Menu"
        >
          <span
            style={{
              display: "block",
              width: "24px",
              height: "1px",
              background: "var(--text)",
              transition: "transform 0.2s",
              transform: open ? "rotate(45deg) translateY(6px)" : "none",
            }}
          />
          <span
            style={{
              display: "block",
              width: "24px",
              height: "1px",
              background: "var(--text)",
              opacity: open ? 0 : 1,
              transition: "opacity 0.2s",
            }}
          />
          <span
            style={{
              display: "block",
              width: "24px",
              height: "1px",
              background: "var(--text)",
              transition: "transform 0.2s",
              transform: open ? "rotate(-45deg) translateY(-6px)" : "none",
            }}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 40,
            background: "var(--bg)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: "32px",
          }}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: "Cormorant, Georgia, serif",
                fontSize: "32px",
                color: "var(--text)",
                textDecoration: "none",
                letterSpacing: "0.05em",
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
