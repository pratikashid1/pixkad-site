import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Lora } from "next/font/google";
import ArticleMedia from "@/components/blog/ArticleMedia";
import Cta from "@/components/sections/Cta";
import Faq from "@/components/sections/Faq";
import { blogPosts, getBlogPost } from "@/lib/blog";

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [
        {
          url: post.cover,
          alt: post.coverAlt,
          width: 1200,
          height: 750,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.cover],
    },
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <>
      <Suspense fallback={<ArticleFallback />}>
        <BlogArticle params={params} />
      </Suspense>
      <Faq />
      <Cta />
    </>
  );
}

function ArticleFallback() {
  return (
    <main data-theme="light" className="bg-[#fdfdfd]" aria-busy="true">
      <div className="px-5 pt-[140px] pb-20 md:pb-28">
        <div className="mx-auto max-w-[700px]">
          <div className="mx-auto h-10 max-w-[560px] rounded bg-[#f1f1f1] md:h-14" />
          <div className="mx-auto mt-4 h-4 max-w-[360px] rounded bg-[#f1f1f1]" />
        </div>
        <div className="mx-auto mt-10 aspect-[16/10] w-full max-w-[740px] rounded-[20px] bg-[#f1f1f1] md:mt-14" />
        <div className="mx-auto mt-16 max-w-[680px] space-y-4">
          <div className="h-4 rounded bg-[#f1f1f1]" />
          <div className="h-4 w-4/5 rounded bg-[#f1f1f1]" />
        </div>
      </div>
    </main>
  );
}

async function BlogArticle({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <main data-theme="light" className="bg-[#fdfdfd] text-[#0a0a0a]">
      <article className="px-5 pt-[136px] pb-20 md:pt-[140px] md:pb-28">
        <header className="mx-auto max-w-[700px] text-center">
          <h1 className="text-[32px] leading-[40px] font-medium tracking-tight md:text-[52px] md:leading-[60px]">
            {post.title}
          </h1>
          <p className="mx-auto mt-6 max-w-[540px] text-base leading-7 text-[#777] md:text-[20px] md:leading-[27px]">
            {post.excerpt}
          </p>
        </header>

        <div className="mt-10 md:mt-14">
          <ArticleMedia src={post.cover} alt={post.coverAlt} cover />
        </div>

        <div
          className={`blog-article-body mx-auto mt-12 max-w-[680px] md:mt-16 ${lora.className}`}
        >
          {post.blocks.map((block, index) => {
            switch (block.type) {
              case "paragraph":
                return <p key={index}>{block.text}</p>;
              case "h2":
                return <h2 key={index}>{block.text}</h2>;
              case "h3":
                return <h3 key={index}>{block.text}</h3>;
              case "label":
                return (
                  <p className="blog-article-label" key={index}>
                    {block.text}
                  </p>
                );
              case "list":
                return (
                  <ul key={index}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              case "figure":
                return (
                  <ArticleMedia
                    key={index}
                    src={block.src}
                    alt={block.alt}
                    caption={block.caption}
                  />
                );
            }
          })}
        </div>

        <div className="mx-auto mt-16 flex w-full max-w-[600px] items-center justify-between gap-6 rounded-[20px] bg-[#111] px-6 py-7 text-white md:mt-20 md:px-10">
          <p className="text-lg font-medium md:text-2xl">Thanks for reading!</p>
          <Image
            src="/pixkad-logo.png"
            alt="Pixkad"
            width={76}
            height={76}
            className="h-14 w-14 object-contain md:h-[76px] md:w-[76px]"
          />
        </div>
      </article>
    </main>
  );
}
