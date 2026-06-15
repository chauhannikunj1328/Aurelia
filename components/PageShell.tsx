import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

interface PageShellProps {
  label: string;
  title: string;
  children?: React.ReactNode;
}

export default function PageShell({ label, title, children }: PageShellProps) {
  return (
    <>
      <Navbar />
      {/* Page hero */}
      <section
        style={{
          background: "var(--bg)",
          paddingTop: "160px",
          paddingBottom: "80px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ maxWidth: "1400px", margin: "0 auto", padding: "0 40px" }}>
          <p style={{ fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: "20px" }}>
            {label}
          </p>
          <h1
            style={{
              fontFamily: "Cormorant, Georgia, serif",
              fontSize: "clamp(48px, 8vw, 100px)",
              fontWeight: 300,
              lineHeight: 1,
              color: "var(--text)",
              letterSpacing: "-0.02em",
            }}
          >
            {title}
          </h1>
        </div>
      </section>
      {children}
      <Footer />
    </>
  );
}
