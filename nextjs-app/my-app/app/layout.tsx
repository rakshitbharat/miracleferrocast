import type { Metadata } from "next";
import { Inter, Roboto, Roboto_Slab } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  variable: "--font-primary",
  subsets: ["latin"],
});

const robotoSlab = Roboto_Slab({
  weight: ['300', '400', '500', '700'],
  variable: "--font-secondary",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Miracle Ferrocast | Precision Casting Excellence Since 1985",
  description: "Leading manufacturer of high-quality ferrous and non-ferrous castings. We specialize in electric motor castings, end shield castings, gear box castings, and precision castings for diverse industrial applications.",
  keywords: ["casting", "foundry", "metal casting", "electric motor casting", "precision casting", "industrial castings", "Ahmedabad", "Gujarat"],
  authors: [{ name: "Miracle Ferrocast" }],
  creator: "Miracle Ferrocast",
  metadataBase: new URL("https://miracleferrocast.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://miracleferrocast.com",
    siteName: "Miracle Ferrocast",
    title: "Miracle Ferrocast | Precision Casting Excellence Since 1985",
    description: "Leading manufacturer of high-quality ferrous and non-ferrous castings for diverse industrial applications.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Miracle Ferrocast",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Miracle Ferrocast | Precision Casting Excellence Since 1985",
    description: "Leading manufacturer of high-quality ferrous and non-ferrous castings for diverse industrial applications.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${roboto.variable} ${robotoSlab.variable} font-sans antialiased`}>
        <Header />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
