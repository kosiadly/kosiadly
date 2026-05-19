import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "SITEQ — Construction Management Platform",
  description:
    "Evidence-first construction operating system for EWI & ICF contractors. Manage projects, track progress, ensure quality, and accelerate payments.",
  keywords: [
    "construction management",
    "EWI",
    "ICF",
    "project management",
    "evidence tracking",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
