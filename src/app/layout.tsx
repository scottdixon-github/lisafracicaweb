import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Integrative Mind Body Therapy | Lisa Fracica",
  description:
    "Healing Beyond Words: Integrative Psychotherapy & Art Therapy. Online-only for Maryland and South Carolina.",

  keywords: [
    "Art Therapy Maryland",
    "Art Therapy South Carolina",
    "Online Therapist",
    "LCPC Counseling",
    "LCPAT Art Therapist",
    "Mind-Body Medicine",
    "Jungian Therapy",
    "Trauma Informed Care",
    "Anxiety Relief Art",
    "Virtual Art Therapy",
    "Lisa Fracica",
    "Creative Psychotherapy",
    "Integrative Mental Health"
  ],
  authors: [{ name: "Lisa Fracica" }],
  creator: "Lisa Fracica",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "name": "Lisa Fracica, LCPC, LCPAT, ATR-BC",
    "image": "https://www.lisafracica.com/Cropped%20internet%20size.avif", // Assuming production URL structure
    "description": "Integrative Psychotherapy and Art Therapy services for Maryland and South Carolina residents. Specializing in Mind-Body Medicine and Jungian Psychology.",
    "url": "https://www.lisafracica.com",
    "telephone": "", // Add phone if available
    "address": {
      "@type": "PostalAddress",
      "addressRegion": "MD",
      "addressCountry": "US"
    },
    "areaServed": [
      {
        "@type": "State",
        "name": "Maryland"
      },
      {
        "@type": "State",
        "name": "South Carolina"
      }
    ],
    "priceRange": "$$",
    "knowsAbout": ["Art Therapy", "Psychotherapy", "Mind-Body Medicine", "Anxiety", "Trauma", "Jungian Psychology"]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${playfair.variable} ${montserrat.variable}`} suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main style={{ minHeight: "80vh" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
