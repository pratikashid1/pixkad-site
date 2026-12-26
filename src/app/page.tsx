import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ProofSection from "@/components/sections/ProofSection";
import StagesSection from "@/components/sections/StagesSection";
import ServicesIntro from "@/components/sections/ServicesIntro";
import ServiceCards from "@/components/sections/ServiceCards";
import LightSection from "@/components/sections/LightSection";
import Launches from "@/components/sections/Launches";
import Blog from "@/components/sections/Blog";
import Faq from "@/components/sections/Faq";
import Cta from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "Shopify Store Design Agency",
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
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <ProofSection />
      <StagesSection />
      <ServicesIntro />
      <ServiceCards />
      <LightSection />
      <Launches />
      <Blog />
      <Faq />
      <Cta />
    </main>
  );
}
