import Hero from "@/components/sections/Hero";
import Showcase from "@/components/sections/Showcase";
import ToolMarquee from "@/components/sections/ToolMarquee";
import Statement from "@/components/sections/Statement";
import Stats from "@/components/sections/Stats";
import Stages from "@/components/sections/Stages";
import Services from "@/components/sections/Services";
import LightSection from "@/components/sections/LightSection";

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
    </main>
  );
}
