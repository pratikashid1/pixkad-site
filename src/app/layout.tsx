import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Header from "@/components/layout/Header";
import BookCallFab from "@/components/layout/BookCallFab";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://pixkad.com",
  ),
  title: {
    default: "Shopify Store Design Agency | Pixkad",
    template: "%s | Pixkad",
  },
  description:
    "Pixkad is a Shopify design agency creating fast, mobile-friendly online stores that look great and are built to turn visitors into customers.",
  openGraph: {
    title: "Shopify Store Design Agency | Pixkad",
    description:
      "Pixkad is a Shopify design agency creating fast, mobile-friendly online stores that look great and are built to turn visitors into customers.",
    url: "/",
    siteName: "Pixkad",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pixkad" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Store Design Agency | Pixkad",
    description:
      "Pixkad is a Shopify design agency creating fast, mobile-friendly online stores that look great and are built to turn visitors into customers.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans antialiased">
        <SmoothScroll />
        <Header />
        {children}
        <BookCallFab />
        <Footer />
      </body>
    </html>
  );
}
