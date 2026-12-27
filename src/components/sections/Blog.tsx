import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";

const covers = [
  (
    <svg key="first" viewBox="0 0 600 340" className="h-full w-full" fill="none" aria-hidden="true">
      <rect width="600" height="340" fill="#e5e5e5" />
      <circle cx="420" cy="150" r="125" fill="var(--color-mint)" />
      <rect x="330" y="78" width="180" height="220" rx="90" fill="#f4f4f4" />
      <rect x="370" y="110" width="100" height="188" rx="50" fill="#242424" />
    </svg>
  ),
  (
    <svg key="second" viewBox="0 0 600 340" className="h-full w-full" fill="none" aria-hidden="true">
      <rect width="600" height="340" fill="#ddd5f4" />
      <path d="M90 270 210 80l120 190 70-150 110 150" stroke="#6d43f0" strokeWidth="28" strokeLinejoin="round" />
      <circle cx="210" cy="80" r="26" fill="#fad531" />
    </svg>
  ),
  (
    <svg key="third" viewBox="0 0 600 340" className="h-full w-full" fill="none" aria-hidden="true">
      <rect width="600" height="340" fill="#e9e4c9" />
      <rect x="95" y="70" width="410" height="200" rx="24" fill="#f7f7f2" />
      <circle cx="300" cy="170" r="70" fill="#2467e8" />
      <rect x="270" y="140" width="60" height="60" rx="30" fill="var(--color-mint)" />
    </svg>
  ),
];

export default function Blog() {
  return (
    <section id="blog" className="px-6 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-[1200px]">
        <header className="flex items-end justify-between gap-6">
          <h2 className="text-[clamp(2.25rem,5vw,4.75rem)] font-medium leading-[1.02] tracking-tight">
            From our blog
          </h2>
          <Link
            href="/blog"
            className="hidden items-center gap-2 text-sm font-medium md:flex"
          >
            View more
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-5 md:mt-14 md:grid-cols-[1.4fr_1fr_1fr]">
          {site.posts.map((post, index) => (
            <Link
              key={post.title}
              href="/blog"
              className="group block"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-[24px] border border-line bg-surface">
                <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
                  {covers[index]}
                </div>
              </div>
              <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-mist">
                {post.tag}
              </p>
              <h3 className="mt-2 text-xl font-medium leading-[1.2] md:text-2xl">
                {post.title}
              </h3>
            </Link>
          ))}
        </div>

        <Link
          href="/blog"
          className="mt-10 flex items-center gap-2 text-sm font-medium md:hidden"
        >
          View more
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
