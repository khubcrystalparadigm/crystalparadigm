import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";

import { CrystalBackground } from "@/components/layout/CrystalBackground";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CrystalParadigm | AI-Driven Materials Research",
  description:
    "CrystalParadigm is an AI + materials science research organization working at the intersection of artificial intelligence, machine learning and advanced materials â€” from batteries to aerospace.",
  keywords: [
    "AI",
    "materials science",
    "battery research",
    "machine learning",
    "computational chemistry",
    "lithium-ion batteries",
    "aerospace materials",
    "high-entropy alloys",
    "thermal barrier coatings",
    "functionally graded materials",
    "turbine blade materials",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-body">
        <SmoothScrollProvider>
          <CrystalBackground />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
