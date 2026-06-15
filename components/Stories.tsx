"use client";

import Image from "next/image";
import Link from "next/link";

const articles = [
  {
    title: "A Different Kind of Escape",
    slug: "a-different-kind-of-escape",
    image: "/images/nkuTtv3wFdDvIX5xgimU7lY0I.png",
  },
  {
    title: "Moments Between Check-In and Goodbye",
    slug: "moments-between-check-in-and-goodbye",
    image: "/images/jkrN8mvDbY7UDlXBrst6vS3r2E.png",
  },
  {
    title: "The Art of Slowing Down",
    slug: "the-art-of-slowing-down",
    image: "/images/nzg8fDr0hzhA23MQmZDwgsEPpaU.jpg",
  },
];

export default function Stories() {
  return (
    <section style={{ background: "var(--surface)", padding: "100px 0" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "56px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "14px" }}>
              / Stories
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
              Moments &amp; Memories
            </h2>
          </div>
          <Link
            href="/stories"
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
            All Stories
          </Link>
        </div>

        <div className="rooms-grid">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/stories/${article.slug}`}
              style={{ textDecoration: "none", display: "block" }}
            >
              <div>
                <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", marginBottom: "16px" }}>
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    style={{ objectFit: "cover", transition: "transform 0.6s ease" }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                </div>
                <p
                  style={{
                    fontFamily: "Cormorant, Georgia, serif",
                    fontSize: "22px",
                    fontWeight: 400,
                    color: "var(--text)",
                    lineHeight: 1.3,
                  }}
                >
                  {article.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
