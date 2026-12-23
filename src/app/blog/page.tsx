import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Blog",
  description: "Shopify design, development and ecommerce articles from Pixkad.",
  openGraph: {
    title: "Pixkad Blog",
    description: "Shopify design, development and ecommerce articles from Pixkad.",
  },
};

export default function BlogPage() {
  return (
    <main className="mx-auto min-h-[70svh] max-w-[1200px] px-6 py-32 md:px-10">
      <h1 className="text-[clamp(3.5rem,8vw,7rem)] font-medium leading-none tracking-tight">
        Blog
      </h1>
      <div className="mt-12 border-t border-line">
        {site.posts.map((post) => (
          <article key={post.title} className="border-b border-line py-8">
            <p className="text-xs uppercase tracking-[0.14em] text-mist">{post.tag}</p>
            <h2 className="mt-3 text-2xl font-medium md:text-3xl">{post.title}</h2>
            <p className="mt-3 text-sm text-mist">Full articles coming soon</p>
          </article>
        ))}
      </div>
      <Link href="/" className="mt-10 inline-flex text-sm font-medium underline underline-offset-4">
        Back to home
      </Link>
    </main>
  );
}
