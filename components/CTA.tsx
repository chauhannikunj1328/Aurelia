import Image from "next/image";
import Link from "next/link";

export default function CTA() {
  return (
    <section
      style={{
        position: "relative",
        overflow: "hidden",
        padding: "120px 40px",
        background: "var(--bg)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}
    >
      {/* Background image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.18,
        }}
      >
        <Image
          src="/images/gH4tZo5HIfRgI0xXhAK2kL6JLp0.png"
          alt=""
          fill
          style={{ objectFit: "cover" }}
        />
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>
        <p
          style={{
            fontSize: "11px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
            marginBottom: "24px",
          }}
        >
          Book Your Stay
        </p>
        <h2
          style={{
            fontFamily: "Cormorant, Georgia, serif",
            fontSize: "clamp(40px, 7vw, 96px)",
            fontWeight: 300,
            lineHeight: 1,
            color: "var(--text)",
            marginBottom: "40px",
            letterSpacing: "-0.02em",
          }}
        >
          Your Next Stay
          <br />
          Starts Here
        </h2>
        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <Link
            href="/rooms"
            style={{
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--bg)",
              textDecoration: "none",
              background: "var(--text)",
              padding: "14px 36px",
              transition: "opacity 0.2s",
            }}
          >
            Book Now
          </Link>
          <Link
            href="/contact"
            style={{
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--text)",
              textDecoration: "none",
              border: "1px solid var(--border)",
              padding: "14px 36px",
            }}
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
