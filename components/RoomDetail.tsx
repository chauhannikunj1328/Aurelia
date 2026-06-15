import Navbar from "@/components/Navbar";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Image from "next/image";

const amenities = [
  { icon: "❄", label: "Air Conditioning" },
  { icon: "📶", label: "Free Wi-Fi" },
  { icon: "🚿", label: "Private Bathroom" },
  { icon: "📺", label: "Smart TV" },
  { icon: "🍸", label: "Mini Bar" },
  { icon: "💨", label: "Hairdryer" },
  { icon: "🛁", label: "Bathtub" },
  { icon: "☕", label: "Complimentary Breakfast" },
];

interface RoomDetailProps {
  name: string;
  tagline: string;
  price: string;
  description: string;
  image: string;
  galleryImages: string[];
  testimonial: { text: string; author: string };
}

export default function RoomDetail({
  name,
  tagline,
  price,
  description,
  image,
  galleryImages,
  testimonial,
}: RoomDetailProps) {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section style={{ position: "relative", height: "75vh", minHeight: "500px", overflow: "hidden", display: "flex", alignItems: "flex-end", paddingBottom: "64px", paddingLeft: "clamp(20px,5vw,80px)" }}>
        <Image src={image} alt={name} fill priority style={{ objectFit: "cover", objectPosition: "center top" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(12,11,9,0.88) 0%, rgba(12,11,9,0.2) 60%)" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <h1
            style={{
              fontFamily: "Cormorant, Georgia, serif",
              fontSize: "clamp(40px, 7vw, 92px)",
              fontWeight: 300,
              lineHeight: 1,
              color: "var(--text)",
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              marginBottom: "12px",
            }}
          >
            {name}
          </h1>
          <p style={{ fontSize: "15px", color: "rgba(240,237,228,0.65)" }}>{tagline}</p>
        </div>
      </section>

      {/* Booking + Description */}
      <section style={{ background: "var(--bg)", padding: "80px 0" }}>
        <div
          className="grid-2col"
          style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 clamp(20px,5vw,80px)", alignItems: "flex-start" }}
        >
          {/* Booking form */}
          <div
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              padding: "36px",
            }}
          >
            <p style={{ fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "8px" }}>
              Starting from
            </p>
            <p
              style={{
                fontFamily: "Cormorant, Georgia, serif",
                fontSize: "42px",
                fontWeight: 300,
                color: "var(--text)",
                marginBottom: "4px",
              }}
            >
              {price}
            </p>
            <p style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "32px" }}>per night</p>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
              {["Full Name", "Email Address"].map((field) => (
                <div key={field}>
                  <label style={{ fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", display: "block", marginBottom: "8px" }}>
                    {field}
                  </label>
                  <input
                    type={field === "Email Address" ? "email" : "text"}
                    placeholder={field}
                    style={{
                      width: "100%", background: "var(--bg)", border: "1px solid var(--border)",
                      padding: "11px 14px", color: "var(--text)", fontSize: "14px",
                      outline: "none", fontFamily: "inherit",
                    }}
                  />
                </div>
              ))}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                {["Check In", "Check Out"].map((field) => (
                  <div key={field}>
                    <label style={{ fontSize: "10px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-muted)", display: "block", marginBottom: "8px" }}>
                      {field}
                    </label>
                    <input
                      type="date"
                      style={{
                        width: "100%", background: "var(--bg)", border: "1px solid var(--border)",
                        padding: "11px 14px", color: "var(--text-muted)", fontSize: "13px",
                        outline: "none", fontFamily: "inherit", colorScheme: "dark",
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              style={{
                width: "100%", background: "var(--accent)", border: "none", color: "#f0ede4",
                fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase",
                padding: "15px", cursor: "pointer", fontFamily: "inherit", fontWeight: 500,
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#b91c1c")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--accent)")}
            >
              Book Now
            </button>
          </div>

          {/* Description + amenities */}
          <div>
            <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "20px" }}>
              / Description
            </p>
            <p style={{ fontSize: "15px", lineHeight: 1.85, color: "var(--text-muted)", marginBottom: "48px" }}>
              {description}
            </p>

            <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "24px" }}>
              / Amenities
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px 32px",
              }}
            >
              {amenities.map((a) => (
                <div key={a.label} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ fontSize: "16px" }}>{a.icon}</span>
                  <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>{a.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section style={{ background: "var(--surface)", padding: "60px 0" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 clamp(20px,5vw,80px)" }}>
          <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "24px" }}>
            / Gallery
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "2px" }}>
            <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden" }}>
              <Image src={galleryImages[0]} alt="Room view" fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              {galleryImages.slice(1, 3).map((img, i) => (
                <div key={i} style={{ position: "relative", flex: 1, overflow: "hidden", minHeight: "180px" }}>
                  <Image src={img} alt="Room detail" fill style={{ objectFit: "cover" }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section style={{ background: "var(--bg)", padding: "80px 0" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "0 clamp(20px,5vw,80px)", textAlign: "center" }}>
          <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "24px" }}>
            / Guest Review
          </p>
          <p
            style={{
              fontFamily: "Cormorant, Georgia, serif",
              fontSize: "clamp(22px, 3vw, 32px)",
              fontWeight: 300,
              lineHeight: 1.5,
              color: "var(--text)",
              fontStyle: "italic",
              marginBottom: "24px",
            }}
          >
            &ldquo;{testimonial.text}&rdquo;
          </p>
          <p style={{ fontSize: "13px", color: "var(--text-muted)" }}>— {testimonial.author}</p>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
