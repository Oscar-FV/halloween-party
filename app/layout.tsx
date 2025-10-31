import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local"
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const octoberCrow = localFont({
  variable: "--font-october-crow",
  src: "../public/fonts/october-crow.woff2",
  display: "swap",
});

export const metadata: Metadata = {
  title: "El Llamado — Invitación Halloween 2025",
  description:
    "Una noche, un llamado. Cruza el velo entre mundos y vive una experiencia que nunca olvidarás.",
  openGraph: {
    title: "El Llamado — Invitación Halloween 2025",
    description:
      "Una noche, un llamado. Cruza el velo entre mundos y vive una experiencia que nunca olvidarás.",
    images: ["/A_digital_graphic_design_features_text_prominently.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "El Llamado — Invitación Halloween 2025",
    description:
      "Una noche, un llamado. Cruza el velo entre mundos y vive una experiencia que nunca olvidarás.",
    images: ["/A_digital_graphic_design_features_text_prominently.png"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${octoberCrow.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
