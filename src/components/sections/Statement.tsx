import RevealText from "@/components/ui/RevealText";
import { site } from "@/content/site";

export default function Statement() {
  return (
    <section
      id="about"
      className="flex min-h-[70svh] items-center justify-center px-6 py-20 md:py-32"
    >
      <RevealText
        text={site.statement}
        className="mx-auto max-w-3xl text-center text-[clamp(1.875rem,4vw,3rem)] font-medium leading-[1.08] tracking-tight"
      />
    </section>
  );
}
