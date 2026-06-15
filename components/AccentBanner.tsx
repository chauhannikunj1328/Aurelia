import Link from "next/link";

export default function AccentBanner() {
  return (
    <section
      style={{
        background: "var(--accent)",
        padding: "100px 40px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        minHeight: "320px",
      }}
    >
      <p
        style={{
          fontSize: "11px",
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "rgba(240,237,228,0.65)",
          marginBottom: "20px",
        }}
      >
        / Weddings
      </p>
      <h2
        style={{
          fontFamily: "Cormorant, Georgia, serif",
          fontSize: "clamp(40px, 7vw, 88px)",
          fontWeight: 300,
          lineHeight: 1,
          color: "#f0ede4",
          marginBottom: "32px",
          letterSpacing: "-0.02em",
        }}
      >
        Begin With Beauty
      </h2>
      <p
        style={{
          fontSize: "15px",
          color: "rgba(240,237,228,0.7)",
          maxWidth: "540px",
          lineHeight: 1.75,
          marginBottom: "40px",
        }}
      >
        Weddings at AURELIA are designed to feel personal, beautiful, and unforgettable.
        From intimate ceremonies to grand celebrations, every detail is shaped around your story.
      </p>
      <Link
        href="/weddings"
        style={{
          fontSize: "11px",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "#f0ede4",
          textDecoration: "none",
          border: "1px solid rgba(240,237,228,0.4)",
          padding: "12px 32px",
        }}
      >
        Plan Your Wedding
      </Link>
    </section>
  );
}
