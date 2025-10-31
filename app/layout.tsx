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
  title: "Fiesta de disfraces",
};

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
