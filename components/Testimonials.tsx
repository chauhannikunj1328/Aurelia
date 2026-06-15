"use client";

import { useState } from "react";

const testimonials = [
  {
    text: "Aurelia felt calm, thoughtful, and beautifully designed. Every detail just made sense, from the room to the service. Easily one of the best stays I've had.",
    author: "S. Whitmore",
    role: "Guest",
  },
  {
    text: "The balance between comfort and elegance is spot on. It's the kind of place you want to come back to after a long day and truly unwind.",
    author: "L. Marchetti",
    role: "Guest",
  },
  {
    text: "We hosted meetings here and stayed overnight — the experience was seamless. Great spaces, attentive staff, and a peaceful atmosphere.",
    author: "T. Okafor",
    role: "Corporate Guest",
  },
  {
    text: "From check-in to checkout, everything felt effortless. Aurelia doesn't just offer rooms, it offers an experience.",
    author: "A. Reyes",
    role: "Guest",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section style={{ background: "var(--bg)", padding: "100px 0" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "64px",
            flexWrap: "wrap",
            gap: "24px",
          }}
        >
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "14px" }}>
              / Testimonials
            </p>
            <h2
              style={{
                fontFamily: "Cormorant, Georgia, serif",
                fontSize: "clamp(36px, 4.5vw, 64px)",
                fontWeight: 300,
                color: "var(--text)",
                lineHeight: 1.05,
              }}
            >
              Stories From the Stay
            </h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "24px", color: "#d4af37" }}>★</span>
            <span style={{ fontSize: "16px", color: "var(--text)", fontWeight: 500 }}>4.9</span>
            <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>| 25K+ Reviews</span>
          </div>
        </div>

        <div style={{ maxWidth: "760px", marginBottom: "48px", minHeight: "160px" }}>
          <p
            style={{
              fontFamily: "Cormorant, Georgia, serif",
              fontSize: "clamp(22px, 3vw, 34px)",
              fontWeight: 300,
              lineHeight: 1.5,
              color: "var(--text)",
              fontStyle: "italic",
              marginBottom: "24px",
            }}
          >
            &ldquo;{testimonials[active].text}&rdquo;
          </p>
          <p style={{ fontSize: "13px", color: "var(--text-muted)", letterSpacing: "0.08em" }}>
            — {testimonials[active].author},{" "}
            <span>{testimonials[active].role}</span>
          </p>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: i === active ? "32px" : "8px",
                height: "2px",
                background: i === active ? "var(--text)" : "var(--border)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
                padding: 0,
              }}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
