import type { Metadata } from "next";
import { Noto_Serif_Devanagari, Rozha_One } from "next/font/google";
import "./globals.css";

const displayFont = Rozha_One({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin", "devanagari"],
});

const bodyFont = Noto_Serif_Devanagari({
  variable: "--font-body",
  weight: ["400", "500", "700"],
  subsets: ["latin", "devanagari"],
});

export const metadata: Metadata = {
  title: "Shayari on Parchment",
  description: "A minimal single-author shayari archive with a parchment soul.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
