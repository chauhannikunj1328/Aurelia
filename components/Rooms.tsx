"use client";

import Image from "next/image";
import Link from "next/link";

const rooms = [
  {
    name: "Aurelia Essential",
    slug: "aurelia-essential",
    image: "/images/irpzvput8T6wavQdmcsbXA48hjw.jpg",
  },
  {
    name: "Aurelia Signature",
    slug: "aurelia-signature",
    image: "/images/y2z8SWTM9KYApISpwHugI0C9TU.jpg",
  },
  {
    name: "Aurelia Premier",
    slug: "aurelia-premier",
    image: "/images/5baqDWM1vBNHKw7HCNQPGO3PFTw.jpg",
  },
];

export default function Rooms() {
  return (
    <section style={{ background: "var(--surface)", padding: "100px 0" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
        {/* Header row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "20px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "14px" }}>
              / Stay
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
              Your Kind of Stay
            </h2>
          </div>
          <Link
            href="/rooms"
            style={{
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              textDecoration: "none",
              borderBottom: "1px solid var(--border)",
              paddingBottom: "4px",
              whiteSpace: "nowrap",
            }}
          >
            View All
          </Link>
        </div>

        <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.8, maxWidth: "520px", marginBottom: "56px" }}>
          From peaceful escapes to city favourites, we focus on comfort, character, and
          the little details that make a place worth the night.
        </p>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "2px",
          }}
          className="rooms-grid"
        >
          {rooms.map((room) => (
            <Link
              key={room.slug}
              href={`/rooms/${room.slug}`}
              style={{ textDecoration: "none", display: "block" }}
            >
              <div style={{ position: "relative", overflow: "hidden", aspectRatio: "3/4" }}>
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  style={{ objectFit: "cover", transition: "transform 0.6s ease" }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(12,11,9,0.85) 0%, transparent 55%)",
                  }}
                />
                <div style={{ position: "absolute", bottom: "28px", left: "24px", right: "24px" }}>
                  <p
                    style={{
                      fontSize: "11px",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--text)",
                      fontWeight: 500,
                    }}
                  >
                    {room.name}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
