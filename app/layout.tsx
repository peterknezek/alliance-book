import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alliance Book - Star Wars Characters",
  description: "Browse Star Wars characters from the SWAPI database with server-side rendering and pagination",
  keywords: ["Star Wars", "characters", "SWAPI", "API", "pagination"],
  authors: [{ name: "Alliance Book" }],
  openGraph: {
    title: "Alliance Book - Star Wars Characters",
    description: "Browse Star Wars characters from the SWAPI database",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alliance Book - Star Wars Characters",
    description: "Browse Star Wars characters from the SWAPI database",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
