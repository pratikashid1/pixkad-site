import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";

export default function Cases() {
  return (
    <section id="work" className="px-6 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <header className="mb-12 max-w-xl md:mb-16">
          <p className="mb-4 text-sm font-medium text-mist">Selected work</p>
          <h2 className="text-[clamp(2.25rem,5vw,4.75rem)] font-medium leading-[1.02] tracking-tight">
            Stores built to perform
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {site.cases.map((item) => (
            <article
              key={item.title}
              className="group flex min-h-[300px] flex-col rounded-[24px] border border-[#d8d8d8] p-6 transition-colors duration-300 hover:bg-paper-2 focus-within:bg-paper-2 md:min-h-[340px] md:p-8"
            >
              <h3 className="text-2xl font-medium">{item.title}</h3>
              <div className="my-6 h-px w-full bg-[#d8d8d8]" />
              <p className="max-w-sm flex-1 text-sm leading-relaxed text-[#777] md:text-base">
                {item.text}
              </p>
              <Link
                href="/#work"
                className="mt-8 inline-flex items-center gap-3 text-sm font-medium"
              >
                Case study
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c8c8c8] transition-transform duration-300 group-hover:rotate-45 group-focus-within:rotate-45">
                  <ArrowUpRight size={17} aria-hidden="true" />
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
