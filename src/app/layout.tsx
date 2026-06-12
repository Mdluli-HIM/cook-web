import type { Metadata } from "next";
import {
  Archivo_Black,
  Cormorant_Garamond,
  Inter,
  Lilita_One,
  Shadows_Into_Light,
} from "next/font/google";
import "./globals.css";
import "leaflet/dist/leaflet.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const lilita = Lilita_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
});

const hand = Shadows_Into_Light({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hand",
});

const hero = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-hero",
});

const brand = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-brand",
});

export const metadata: Metadata = {
  title: "Cook",
  description: "Beach bar, restaurant, and delivery from Cook in Menorca.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${lilita.variable} ${hand.variable} ${hero.variable} ${brand.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
