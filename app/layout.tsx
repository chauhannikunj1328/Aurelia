import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aurelia — Where Beautiful Places Meet Effortless Stays",
  description:
    "Aurelia curates exceptional accommodations that blend comfort, design, and location, so every stay feels thoughtfully chosen.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
