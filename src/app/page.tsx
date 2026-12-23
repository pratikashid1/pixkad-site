import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Showcase from "@/components/sections/Showcase";
import ToolMarquee from "@/components/sections/ToolMarquee";
import Statement from "@/components/sections/Statement";
import Stats from "@/components/sections/Stats";
import Stages from "@/components/sections/Stages";
import Services from "@/components/sections/Services";
import LightSection from "@/components/sections/LightSection";
import Launches from "@/components/sections/Launches";
import Blog from "@/components/sections/Blog";
import Faq from "@/components/sections/Faq";
import Cta from "@/components/sections/Cta";

export const metadata: Metadata = {
  title: "Shopify store design and development",
  description:
    "Original Shopify strategy, design, development and growth for modern ecommerce brands.",
  openGraph: {
    title: "Pixkad | Shopify store design and development",
    description:
      "Original Shopify strategy, design, development and growth for modern ecommerce brands.",
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Showcase />
      <ToolMarquee />
      <Statement />
      <Stats />
      <Stages />
      <Services />
      <LightSection />
      <Launches />
      <Blog />
      <Faq />
      <Cta />
    </main>
  );
}
