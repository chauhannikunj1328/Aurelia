"use client";
import RoomDetail from "@/components/RoomDetail";

export default function EssentialPage() {
  return (
    <RoomDetail
      name="Aurelia Essential"
      tagline="Everything you need. Nothing you don't."
      price="$299"
      description="The Essential room was designed for guests who value simplicity, comfort, and a well-considered environment. Clean lines and a calm palette create a space that feels immediately restful. Every element has been chosen with intention — nothing superfluous, nothing missing. King bed, en-suite bathroom, high-speed Wi-Fi, and a curated minibar. The perfect base from which to explore the city or settle in for a long, well-deserved rest."
      image="/images/irpzvput8T6wavQdmcsbXA48hjw.jpg"
      galleryImages={[
        "/images/lUVfpLQXpphoShyclmvzGrJpWfc.png",
        "/images/OsG8PpeZIWdNfZVcqCcUzx7Vbus.png",
        "/images/nHQSOI8KhxXZWcrRpVCkK66B2I.png",
      ]}
      testimonial={{
        text: "The Essential room felt calm, thoughtful, and beautifully designed. Every detail just made sense, from the room to the service. Easily one of the best stays I've had.",
        author: "S. Whitmore, Guest",
      }}
    />
  );
}
