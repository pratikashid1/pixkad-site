import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/lib/blog";

export default function BlogCard({
  post,
  className = "",
}: {
  post: BlogPost;
  className?: string;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group block min-w-0 ${className}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-[20px] border border-line bg-surface">
        <Image
          src={post.cover}
          alt={post.coverAlt}
          fill
          sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1199px) 30vw, 380px"
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-mist">
        {post.category}
      </p>
      <h3 className="mt-2 text-xl font-medium leading-[1.2] md:text-2xl">
        {post.title}
      </h3>
    </Link>
  );
}
