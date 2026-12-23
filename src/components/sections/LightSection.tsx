import Clients from "@/components/sections/Clients";
import Cases from "@/components/sections/Cases";
import Reviews from "@/components/sections/Reviews";

export default function LightSection() {
  return (
    <section
      data-theme="light"
      className="overflow-hidden rounded-t-[32px] rounded-b-[32px] bg-paper text-ink"
    >
      <Clients />
      <Cases />
      <Reviews />
    </section>
  );
}
