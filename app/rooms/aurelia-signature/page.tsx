"use client";
import RoomDetail from "@/components/RoomDetail";

export default function SignaturePage() {
  return (
    <RoomDetail
      name="Aurelia Signature"
      tagline="Elevated comfort meets curated design."
      price="$499"
      description="The Signature room offers a more generous living space with premium finishes, bespoke furniture, and an atmosphere that feels both refined and genuinely restful. Super king bed, walk-in wardrobe, deep soaking bath, and a dedicated workspace. For guests who want more than a room — they want an experience that stays with them long after checkout."
      image="/images/y2z8SWTM9KYApISpwHugI0C9TU.jpg"
      galleryImages={[
        "/images/Eg2S7D2ctZG2CSzaqZwEB9FquXQ.png",
        "/images/vCoQpghkO02IY87EsKcfTXpvGyc.png",
        "/images/hK1d3gnsGSUHYoo2QW76QDhF8M.png",
      ]}
      testimonial={{
        text: "The balance between comfort and elegance is spot on. It's the kind of place you want to come back to after a long day and truly unwind.",
        author: "L. Marchetti, Guest",
      }}
    />
  );
}
