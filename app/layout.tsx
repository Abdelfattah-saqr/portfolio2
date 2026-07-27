import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { constructMetadata } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-head",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = constructMetadata();

function NeonAmbient() {
  return (
    <div className="neon-ambient" aria-hidden>
      <svg width="0" height="0" style={{ position: "absolute" }}>
        {/* decorative definitions for potential use by components */}
      </svg>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <span style={{ position: "absolute", left: "6%", top: "12%", width: 320, height: 200, background: "radial-gradient(circle at 30% 30%, rgba(56,189,248,0.06), transparent)", borderRadius: 16 }} className="floating" />
        <span style={{ position: "absolute", right: "8%", bottom: "6%", width: 420, height: 260, background: "radial-gradient(circle at 70% 70%, rgba(37,99,235,0.05), transparent)", borderRadius: 20 }} className="floating" />
      </div>
    </div>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${space.variable} ${mono.variable} antialiased`}>
        <div className="relative min-h-screen">
          <NeonAmbient />

          <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
            <Navbar />

            <main className="pt-8">{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}

