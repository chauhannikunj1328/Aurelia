import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Rooms — Aurelia" };

const rooms = [
  {
    name: "Aurelia Essential",
    slug: "aurelia-essential",
    image: "/images/irpzvput8T6wavQdmcsbXA48hjw.jpg",
    description: "Clean lines, calm spaces. The perfect base for your stay.",
    price: "from $299 / night",
  },
  {
    name: "Aurelia Signature",
    slug: "aurelia-signature",
    image: "/images/y2z8SWTM9KYApISpwHugI0C9TU.jpg",
    description: "Elevated comfort with curated design and premium finishes.",
    price: "from $499 / night",
  },
  {
    name: "Aurelia Premier",
    slug: "aurelia-premier",
    image: "/images/5baqDWM1vBNHKw7HCNQPGO3PFTw.jpg",
    description: "The pinnacle of the Aurelia experience — space, luxury, and view.",
    price: "from $799 / night",
  },
];

export default function RoomsPage() {
  return (
    <>
      <Navbar />

      <PageHero
        title="Find Your Perfect Room"
        subtitle="From peaceful escapes to city favourites — comfort, character, and the little details that make a place worth the night."
        image="/images/Bgo8R5ekG2cpA7gcxw1hq7lwh0.png"
        imageAlt="Aurelia rooms"
      />

      <section style={{ background: "var(--bg)", padding: "100px 0" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 clamp(20px,5vw,80px)" }}>
          <div className="rooms-grid">
            {rooms.map((room) => (
              <Link key={room.slug} href={`/rooms/${room.slug}`} style={{ textDecoration: "none", display: "block" }}>
                <div style={{ overflow: "hidden", marginBottom: "20px" }}>
                  <div style={{ position: "relative", aspectRatio: "3/4", overflow: "hidden" }}>
                    <Image
                      src={room.image}
                      alt={room.name}
                      fill
                      style={{ objectFit: "cover", transition: "transform 0.6s ease" }}
                      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                    />
                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(12,11,9,0.75) 0%, transparent 55%)" }} />
                    <div style={{ position: "absolute", bottom: "24px", left: "24px", right: "24px" }}>
                      <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text)", fontWeight: 500 }}>
                        {room.name}
                      </p>
                    </div>
                  </div>
                  <div style={{ paddingTop: "16px", borderTop: "1px solid var(--border)", marginTop: "2px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                      <p style={{ fontSize: "14px", color: "var(--text)" }}>{room.description}</p>
                    </div>
                    <p style={{ fontSize: "12px", color: "var(--text-muted)", letterSpacing: "0.06em" }}>{room.price}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </>
  );
}
