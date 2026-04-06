import type { Metadata } from "next";
import { Orbitron, Oxanium, Space_Grotesk } from "next/font/google";
import { IntroVideoGate } from "@/components/IntroVideoGate";
import Particles from "@/components/ui/particles";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const oxanium = Oxanium({
  variable: "--font-oxanium",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EIDC | Rajalakshmi Engineering College, Chennai",
  description:
    "Entrepreneurship and Innovation Development Cell (EIDC) at Rajalakshmi Engineering College, Chennai.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${orbitron.variable} ${oxanium.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className={`${spaceGrotesk.className} relative min-h-full flex flex-col bg-background text-foreground`}
        suppressHydrationWarning
      >
        <div className="pointer-events-none fixed inset-0 z-0">
          <Particles
            particleColors={["#ff0000"]}
            particleCount={150}
            particleSpread={10}
            speed={0.1}
            particleBaseSize={100}
            moveParticlesOnHover
            alphaParticles={false}
            disableRotation={false}
            pixelRatio={1}
          />
        </div>
        <div className="relative z-10">
          <IntroVideoGate>{children}</IntroVideoGate>
        </div>
      </body>
    </html>
  );
}
