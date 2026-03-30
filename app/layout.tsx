import type { Metadata } from "next";
import { Orbitron, Oxanium, Space_Grotesk } from "next/font/google";
import { IntroVideoGate } from "@/components/IntroVideoGate";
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
        className={`${spaceGrotesk.className} min-h-full flex flex-col bg-background text-foreground`}
        suppressHydrationWarning
      >
        <IntroVideoGate>{children}</IntroVideoGate>
      </body>
    </html>
  );
}
