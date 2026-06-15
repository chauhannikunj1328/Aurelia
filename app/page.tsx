import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Rooms from "@/components/Rooms";
import ServiceSection from "@/components/ServiceSection";
import AccentBanner from "@/components/AccentBanner";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Stories from "@/components/Stories";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Rooms />
      <ServiceSection
        label="/ Dining"
        heading="Taste the Stay"
        description="Where flavour becomes art and every moment feels curated. Indulge in a world of refined tastes crafted in the centre of Europe."
        image="/images/W2eeIoIC1arHmMobKSPU8jAwVY.jpg"
        imageAlt="Aurelia dining"
        href="/dining"
      />
      <ServiceSection
        label="/ Meetings"
        heading="Work With a View"
        description="Spaces designed for focus and inspiration. Host your next meeting, workshop, or corporate retreat in an environment that elevates the conversation."
        image="/images/w37VRnVmWKiyyGURI2yNe9ryA4.png"
        imageAlt="Aurelia meetings"
        href="/meetings"
        reverse
      />
      <AccentBanner />
      <Gallery />
      <Testimonials />
      <Stories />
      <CTA />
      <Footer />
    </>
  );
}
