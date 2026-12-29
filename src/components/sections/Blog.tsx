import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/lib/blog";
import BlogCard from "@/components/blog/BlogCard";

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
          {blogPosts.map((post, index) => (
            <BlogCard
              key={post.slug}
              post={post}
              className={index === 0 ? "md:col-span-1" : ""}
            />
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
