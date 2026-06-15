import Image from "next/image";

export default function About() {
  return (
    <section style={{ background: "var(--bg)", padding: "100px 0" }}>
      <div
        className="grid-2col"
        style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}
      >
        {/* Left: Images */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          <div style={{ aspectRatio: "2/3", position: "relative", overflow: "hidden" }}>
            <Image
              src="/images/CuqtmnTZ5R7MUFjqqKLzxOuE.jpg"
              alt="Aurelia architecture"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px", paddingTop: "48px" }}>
            <div style={{ aspectRatio: "1/1", position: "relative", overflow: "hidden" }}>
              <Image
                src="/images/3A53BTeppyXv4kXscSfBwXGHCs.png"
                alt="Aurelia view"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
            <div style={{ aspectRatio: "1/1", position: "relative", overflow: "hidden" }}>
              <Image
                src="/images/7dMnmPMkcRWqcYHo12Ex4K7LQY.png"
                alt="Aurelia stairs"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        </div>

        {/* Right: Text */}
        <div style={{ paddingLeft: "20px" }}>
          <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "24px" }}>
            / About
          </p>
          <h2
            style={{
              fontFamily: "Cormorant, Georgia, serif",
              fontSize: "clamp(40px, 5vw, 72px)",
              fontWeight: 300,
              lineHeight: 1.05,
              color: "var(--text)",
              marginBottom: "28px",
            }}
          >
            Beauty
            <br />
            in Every Stay
          </h2>
          <p style={{ fontSize: "15px", lineHeight: 1.8, color: "var(--text-muted)", marginBottom: "40px" }}>
            AURELIA is where beautiful places meet effortless stays. We curate exceptional
            accommodations that blend comfort, design, and location, so every stay feels
            thoughtfully chosen. Whether you&apos;re travelling for work or leisure, our
            spaces are designed to leave you refreshed, inspired, and already planning
            your return.
          </p>
          <a
            href="/about"
            style={{
              fontSize: "11px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "var(--text)",
              textDecoration: "none",
              borderBottom: "1px solid var(--border)",
              paddingBottom: "4px",
            }}
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
