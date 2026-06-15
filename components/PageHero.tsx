import Image from "next/image";
import Link from "next/link";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image: string;
  imageAlt?: string;
  cta?: { label: string; href: string };
  height?: string;
}

export default function PageHero({
  title,
  subtitle,
  image,
  imageAlt = "",
  cta,
  height = "80vh",
}: PageHeroProps) {
  return (
    <section
      style={{
        position: "relative",
        height,
        minHeight: "520px",
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
        paddingBottom: "80px",
        paddingLeft: "clamp(20px, 5vw, 80px)",
        paddingRight: "clamp(20px, 5vw, 80px)",
      }}
    >
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        style={{ objectFit: "cover", objectPosition: "center" }}
      />
      {/* Gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(12,11,9,0.85) 0%, rgba(12,11,9,0.3) 50%, rgba(12,11,9,0.5) 100%)",
        }}
      />
      <div style={{ position: "relative", zIndex: 1, maxWidth: "900px" }}>
        <h1
          style={{
            fontFamily: "Cormorant, Georgia, serif",
            fontSize: "clamp(42px, 7vw, 96px)",
            fontWeight: 300,
            lineHeight: 1,
            color: "var(--text)",
            letterSpacing: "-0.02em",
            textTransform: "uppercase",
            marginBottom: subtitle || cta ? "20px" : "0",
          }}
        >
          {title}
        </h1>
        {subtitle && (
          <p
            style={{
              fontSize: "15px",
              color: "rgba(240,237,228,0.7)",
              lineHeight: 1.7,
              maxWidth: "480px",
              marginBottom: cta ? "32px" : "0",
            }}
          >
            {subtitle}
          </p>
        )}
        {cta && (
          <Link
            href={cta.href}
            style={{
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--bg)",
              background: "var(--text)",
              textDecoration: "none",
              padding: "13px 32px",
              display: "inline-block",
            }}
          >
            {cta.label}
          </Link>
        )}
      </div>
    </section>
  );
}
