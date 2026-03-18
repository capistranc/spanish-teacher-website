import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Spanish with Georgina | Online Spanish Lessons",
  description:
    "Learn Spanish with Georgina, an experienced native-speaking teacher. Conversational, grammar, and business Spanish lessons for all levels.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} scroll-smooth`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
