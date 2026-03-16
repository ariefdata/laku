import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Laku by Sastra Wening Studio - Temukan Arketipe Hidupmu",
  description: "Sistem identity discovery berbasis kalender Jawa yang membantu kamu memahami pola hidup dan energi dirimu.",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans antialiased selection:bg-white/20">
        <div className="laku-background" />
        <div className="relative">
          {children}
        </div>
      </body>

    </html>
  );
}
