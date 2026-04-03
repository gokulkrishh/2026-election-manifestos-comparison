import type { Metadata } from "next";
import { Playfair_Display, Outfit, Geist_Mono, Noto_Sans_Tamil } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansTamil = Noto_Sans_Tamil({
  variable: "--font-tamil",
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "2026 TN Election Manifesto Comparison",
  description:
    "Senior political analyst comparison of DMK, AIADMK, and NTK manifestos for the 2026 Tamil Nadu Assembly Elections — scores, freebies, costs, and welfare analysis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ta"
      className={`${playfair.variable} ${outfit.variable} ${geistMono.variable} ${notoSansTamil.variable} antialiased`}
    >
      <body className="min-h-screen bg-stone-50 font-sans text-stone-900">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
