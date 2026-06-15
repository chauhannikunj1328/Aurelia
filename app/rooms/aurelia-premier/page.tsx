"use client";
import RoomDetail from "@/components/RoomDetail";

export default function PremierPage() {
  return (
    <RoomDetail
      name="Aurelia Premier"
      tagline="The pinnacle of the Aurelia experience."
      price="$799"
      description="Our Premier suite commands sweeping views, generous proportions, and an uncompromising level of finish — for guests who settle only for the exceptional. Private terrace, butler service, grand king bed, twin en-suites, and a dedicated living and dining area. Your home above the city. Every detail shaped around comfort, beauty, and complete privacy."
      image="/images/5baqDWM1vBNHKw7HCNQPGO3PFTw.jpg"
      galleryImages={[
        "/images/XEdoAjoTrMFieokQt4liKfggcOI.png",
        "/images/8OhuFkwTCPBRfT6plkJhhgwABhE.png",
        "/images/gH4tZo5HIfRgI0xXhAK2kL6JLp0.png",
      ]}
      testimonial={{
        text: "From check-in to checkout, everything felt effortless. Aurelia doesn't just offer rooms — it offers an experience.",
        author: "A. Reyes, Guest",
      }}
    />
  );
}
