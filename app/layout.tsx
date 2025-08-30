import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Innovatech Solutions - Empowering Businesses with Cutting-Edge Technology",
    template: "%s | Innovatech Solutions"
  },
  description: "Innovatech Solutions is at the forefront of technological advancement, providing bespoke solutions that drive growth and efficiency for businesses across industries.",
  keywords: ["technology", "software development", "data analytics", "cybersecurity", "business solutions", "innovation"],
  authors: [{ name: "Innovatech Solutions" }],
  creator: "Innovatech Solutions",
  publisher: "Innovatech Solutions",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://innovatech.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://innovatech.com',
    title: 'Innovatech Solutions - Empowering Businesses with Cutting-Edge Technology',
    description: 'Innovatech Solutions is at the forefront of technological advancement, providing bespoke solutions that drive growth and efficiency for businesses across industries.',
    siteName: 'Innovatech Solutions',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Innovatech Solutions - Empowering Businesses with Cutting-Edge Technology',
    description: 'Innovatech Solutions is at the forefront of technological advancement, providing bespoke solutions that drive growth and efficiency for businesses across industries.',
  },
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
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased bg-[#121820] text-white">
        <Header />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
