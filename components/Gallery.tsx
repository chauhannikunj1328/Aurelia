"use client";

import Image from "next/image";

const galleryImages = [
  { src: "/images/lUVfpLQXpphoShyclmvzGrJpWfc.png", alt: "Aurelia gallery" },
  { src: "/images/OsG8PpeZIWdNfZVcqCcUzx7Vbus.png", alt: "Aurelia gallery" },
  { src: "/images/nHQSOI8KhxXZWcrRpVCkK66B2I.png", alt: "Aurelia gallery" },
  { src: "/images/Eg2S7D2ctZG2CSzaqZwEB9FquXQ.png", alt: "Aurelia gallery" },
  { src: "/images/vCoQpghkO02IY87EsKcfTXpvGyc.png", alt: "Aurelia gallery" },
  { src: "/images/hK1d3gnsGSUHYoo2QW76QDhF8M.png", alt: "Aurelia gallery" },
  { src: "/images/XEdoAjoTrMFieokQt4liKfggcOI.png", alt: "Aurelia gallery" },
  { src: "/images/8OhuFkwTCPBRfT6plkJhhgwABhE.png", alt: "Aurelia gallery" },
];

export default function Gallery() {
  return (
    <section id="gallery" style={{ background: "var(--surface)", padding: "100px 0" }}>
      <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
        <div style={{ marginBottom: "48px" }}>
          <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "14px" }}>
            / Gallery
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
            A Closer Look
          </h2>
        </div>

        <div className="grid-4col">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden" }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                style={{ objectFit: "cover", transition: "transform 0.5s ease" }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
