import type { Metadata } from "next";
import { IBM_Plex_Sans, Merriweather } from "next/font/google";

import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex-sans",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-merriweather",
});

export const metadata: Metadata = {
  title: "Aurea Capital | Corporate Business Website",
  description: "Mitra korporat untuk solusi bisnis yang andal.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className={`${plexSans.variable} ${merriweather.variable}`}>
        {children}
      </body>
    </html>
  );
}
