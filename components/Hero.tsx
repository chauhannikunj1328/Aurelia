"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, []);

  return (
    <section
      style={{
        position: "relative",
        height: "100svh",
        minHeight: "600px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Video background */}
      <video
        ref={videoRef}
        src="/video/TNg2xfI1CEpQsOAJClKAFpU1XR4.mp4"
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.55,
        }}
      />

      {/* Gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(12,11,9,0.4) 0%, rgba(12,11,9,0.2) 50%, rgba(12,11,9,0.7) 100%)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          padding: "0 24px",
        }}
      >
        <p
          style={{
            fontSize: "11px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
            marginBottom: "24px",
          }}
        >
          Where flavor becomes art
        </p>
        <h1
          style={{
            fontFamily: "Cormorant, Georgia, serif",
            fontSize: "clamp(56px, 10vw, 120px)",
            fontWeight: 300,
            lineHeight: 1,
            letterSpacing: "-0.02em",
            color: "var(--text)",
            textTransform: "uppercase",
          }}
        >
          Discover
          <br />
          Aurelia
        </h1>

        <div
          style={{
            marginTop: "48px",
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <a
            href="/rooms"
            style={{
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--text)",
              textDecoration: "none",
              border: "1px solid rgba(240,237,228,0.35)",
              padding: "13px 32px",
              transition: "background 0.2s, border-color 0.2s",
              backdropFilter: "blur(4px)",
            }}
          >
            Get The Rooms
          </a>
          <a
            href="#about"
            style={{
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
              textDecoration: "none",
              padding: "13px 32px",
              border: "1px solid transparent",
            }}
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontSize: "9px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
          }}
        >
          Scroll Down
        </span>
        <div
          style={{
            width: "1px",
            height: "40px",
            background: "linear-gradient(to bottom, var(--text-muted), transparent)",
          }}
        />
      </div>
    </section>
  );
}
