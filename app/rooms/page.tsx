import PageShell from "@/components/PageShell";
import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Rooms — Aurelia" };

const rooms = [
  {
    name: "Aurelia Essential",
    slug: "aurelia-essential",
    image: "/images/irpzvput8T6wavQdmcsbXA48hjw.jpg",
    description: "Clean lines, calm spaces. The perfect base for your stay.",
  },
  {
    name: "Aurelia Signature",
    slug: "aurelia-signature",
    image: "/images/y2z8SWTM9KYApISpwHugI0C9TU.jpg",
    description: "Elevated comfort with curated design and premium finishes.",
  },
  {
    name: "Aurelia Premier",
    slug: "aurelia-premier",
    image: "/images/5baqDWM1vBNHKw7HCNQPGO3PFTw.jpg",
    description: "The pinnacle of the Aurelia experience — space, luxury, and view.",
  },
];

export default function RoomsPage() {
  return (
    <PageShell label="/ Stay" title="Our Rooms">
      <section style={{ background: "var(--bg)", padding: "80px 0 120px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
          <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: 1.8, maxWidth: "520px", marginBottom: "64px" }}>
            From peaceful escapes to city favourites, we focus on comfort, character, and
            the little details that make a place worth the night.
          </p>
          <div className="rooms-grid">
            {rooms.map((room) => (
              <Link key={room.slug} href={`/rooms/${room.slug}`} style={{ textDecoration: "none" }}>
                <div style={{ position: "relative", overflow: "hidden", aspectRatio: "3/4", marginBottom: "20px" }}>
                  <Image src={room.image} alt={room.name} fill style={{ objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(12,11,9,0.85) 0%, transparent 55%)" }} />
                  <div style={{ position: "absolute", bottom: "28px", left: "24px" }}>
                    <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text)", fontWeight: 500 }}>
                      {room.name}
                    </p>
                  </div>
                </div>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.6 }}>{room.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
