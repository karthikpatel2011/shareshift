import type { Metadata, Viewport } from "next";
import { Outfit, Inter } from "next/font/google"; // Using Outfit for headings, Inter for body
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "ShareShift | AI Ads That Steal Attention",
  description: "Create premium AI-generated video ads for YouTube and social media. The future of advertising optimization.",
};

export const viewport: Viewport = {
  themeColor: "#050505",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} ${inter.variable} antialiased bg-black text-white selection:bg-white/20 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
