import type { Metadata, Viewport } from "next";
import { nunito, patrickHand } from "@/styles/fonts";
import { Agentation } from "agentation";
import "./globals.css";

export const metadata: Metadata = {
  title: "Crafts4Kids — Fun & Easy Crafts for Kids",
  description:
    "Discover simple craft ideas, printables, and creative activities for children aged 3–10. Paper crafts, recycled crafts, holiday crafts, and more!",
  keywords: [
    "kids crafts",
    "craft ideas",
    "printable crafts",
    "children activities",
    "easy crafts",
    "paper crafts",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFDF8",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${nunito.variable} ${patrickHand.variable} antialiased`}
      >
        {children}
        {process.env.NODE_ENV === "development" && <Agentation />}
      </body>
    </html>
  );
}
