import type { Metadata } from "next";
import BlogCard from "@/components/blog/BlogCard";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Shopify Design Blog",
  description:
    "Explore practical Shopify design, development and ecommerce articles covering store strategy, theme builds, conversion and mobile shopping today.",
  openGraph: {
    title: "Shopify Design Blog | Pixkad",
    description:
      "Explore practical Shopify design, development and ecommerce articles covering store strategy, theme builds, conversion and mobile shopping today.",
    url: "/blog",
    siteName: "Pixkad",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Pixkad Shopify Design Blog" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shopify Design Blog | Pixkad",
    description:
      "Explore practical Shopify design, development and ecommerce articles covering store strategy, theme builds, conversion and mobile shopping today.",
    images: ["/og-image.png"],
  },
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <main className="mx-auto min-h-[70svh] max-w-[1200px] px-6 pt-32 pb-24 md:px-10 md:pt-40">
      <h1 className="text-center text-[clamp(3.5rem,8vw,7rem)] font-medium leading-none tracking-tight">
        Blog
      </h1>
      <div className="mt-10 border-t border-line pt-10 md:mt-12 md:pt-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </main>
  );
}
