import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Roots & Razors Barbershop | Rotterdam, NY",
  description:
    "Classic Cuts. Modern Style. Welcoming Environment. Located at 1266 Duanesburg Rd, Rotterdam, NY. Book your appointment today.",
  keywords: ["barbershop", "Rotterdam NY", "haircut", "beard trim", "hot towel shave", "Roots and Razors"],
  openGraph: {
    title: "Roots & Razors Barbershop",
    description: "Classic Cuts. Modern Style. Welcoming Environment.",
    url: "https://rootsandrazors518.com",
    siteName: "Roots & Razors Barbershop",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-brand-dark text-brand-cream antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
