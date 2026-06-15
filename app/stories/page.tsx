import PageShell from "@/components/PageShell";
import Image from "next/image";
import Link from "next/link";

export const metadata = { title: "Stories — Aurelia" };

const articles = [
  { title: "A Different Kind of Escape", slug: "a-different-kind-of-escape", image: "/images/nkuTtv3wFdDvIX5xgimU7lY0I.png" },
  { title: "Moments Between Check-In and Goodbye", slug: "moments-between-check-in-and-goodbye", image: "/images/jkrN8mvDbY7UDlXBrst6vS3r2E.png" },
  { title: "The Art of Slowing Down", slug: "the-art-of-slowing-down", image: "/images/nzg8fDr0hzhA23MQmZDwgsEPpaU.jpg" },
];

export default function StoriesPage() {
  return (
    <PageShell label="/ Stories" title="Moments & Memories">
      <section style={{ background: "var(--bg)", padding: "80px 0 120px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
          <div className="rooms-grid">
            {articles.map((a) => (
              <Link key={a.slug} href={`/stories/${a.slug}`} style={{ textDecoration: "none" }}>
                <div style={{ position: "relative", aspectRatio: "4/3", overflow: "hidden", marginBottom: "16px" }}>
                  <Image src={a.image} alt={a.title} fill style={{ objectFit: "cover" }} />
                </div>
                <p style={{ fontFamily: "Cormorant, Georgia, serif", fontSize: "22px", color: "var(--text)", lineHeight: 1.3 }}>
                  {a.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
