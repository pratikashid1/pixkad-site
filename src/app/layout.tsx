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
  title: "Pixkad | Shopify store design and development",
  description: "Pixkad designs and builds Shopify stores that are fast, clear and built to sell.",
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
