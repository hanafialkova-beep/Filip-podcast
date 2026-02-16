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
  title: "Filip Dřímalka — Podcast Guest Kit",
  description:
    "Expert na AI, autor bestselleru Budoucnost nepráce. Srozumitelně vysvětlí, co AI znamená pro běžný život každého z nás.",
  openGraph: {
    title: "Filip Dřímalka — Podcast Guest Kit",
    description:
      "Expert na AI, autor bestselleru Budoucnost nepráce. Srozumitelně vysvětlí, co AI znamená pro běžný život každého z nás.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
