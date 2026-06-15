import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Stories — Aurelia" };

const articles = [
  { title: "A Different Kind of Escape", slug: "a-different-kind-of-escape", image: "/images/nkuTtv3wFdDvIX5xgimU7lY0I.png", date: "December 26, 2025" },
  { title: "Moments Between Check-In and Goodbye", slug: "moments-between-check-in-and-goodbye", image: "/images/jkrN8mvDbY7UDlXBrst6vS3r2E.png", date: "December 18, 2025" },
  { title: "The Art of Slowing Down", slug: "the-art-of-slowing-down", image: "/images/nzg8fDr0hzhA23MQmZDwgsEPpaU.jpg", date: "December 10, 2025" },
];

export default function StoriesPage() {
  return (
    <>
      <Navbar />

      <PageHero
        title={"Memories Made\nat Aurelia"}
        image="/images/Zc51XICRMXtLRbug4tGLcbo.gif"
        imageAlt="Aurelia stories"
        subtitle="The moments that stay with guests long after they've checked out."
      />

      <section style={{ background: "var(--bg)", padding: "100px 0" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 clamp(20px,5vw,80px)" }}>
          <div className="rooms-grid">
            {articles.map((a) => (
              <Link key={a.slug} href={`/stories/${a.slug}`} style={{ textDecoration: "none", display: "block" }}>
                <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", marginBottom: "20px" }}>
                  <Image
                    src={a.image}
                    alt={a.title}
                    fill
                    style={{ objectFit: "cover", transition: "transform 0.6s ease" }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                </div>
                <p style={{ fontSize: "11px", letterSpacing: "0.12em", color: "var(--text-muted)", marginBottom: "10px" }}>{a.date}</p>
                <p style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "22px", fontWeight: 400, color: "var(--text)", lineHeight: 1.3 }}>
                  {a.title}
                </p>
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
