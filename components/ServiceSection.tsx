import Image from "next/image";
import Link from "next/link";

interface ServiceSectionProps {
  label: string;
  heading: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  reverse?: boolean;
  bg?: string;
}

export default function ServiceSection({
  label,
  heading,
  description,
  image,
  imageAlt,
  href,
  reverse = false,
  bg = "var(--bg)",
}: ServiceSectionProps) {
  return (
    <section style={{ background: bg, padding: "100px 0" }}>
      <div
        className={`grid-2col${reverse ? " grid-2col-reverse" : ""}`}
        style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}
      >
        {/* Image */}
        <div
          style={{
            position: "relative",
            aspectRatio: "4/3",
            overflow: "hidden",
            order: reverse ? 2 : 1,
          }}
        >
          <Image src={image} alt={imageAlt} fill style={{ objectFit: "cover" }} />
        </div>

        {/* Text */}
        <div style={{ order: reverse ? 1 : 2 }}>
          <p
            style={{
              fontSize: "11px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              marginBottom: "20px",
            }}
          >
            {label}
          </p>
          <h2
            style={{
              fontFamily: "Cormorant, Georgia, serif",
              fontSize: "clamp(36px, 4.5vw, 64px)",
              fontWeight: 300,
              lineHeight: 1.05,
              color: "var(--text)",
              marginBottom: "24px",
            }}
          >
            {heading}
          </h2>
          <p
            style={{
              fontSize: "15px",
              lineHeight: 1.8,
              color: "var(--text-muted)",
              marginBottom: "36px",
            }}
          >
            {description}
          </p>
          <Link
            href={href}
            style={{
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--text)",
              textDecoration: "none",
              border: "1px solid var(--border)",
              padding: "12px 28px",
              display: "inline-block",
            }}
          >
            Explore
          </Link>
        </div>
      </div>
    </section>
  );
}
