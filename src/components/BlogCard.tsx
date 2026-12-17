import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";
import type { BlogPost } from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-white overflow-hidden">
      <div>
        <Link href={`/blog/${post.slug}`} className="block relative aspect-[16/10] overflow-hidden bg-[var(--bg-sand)]">
          <Image
            src={post.coverImage}
            alt={post.coverAlt || post.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            placeholder="blur"
            blurDataURL={getBlurDataUrl(16, 10)}
            className="object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        </Link>
        <div className="p-6 space-y-3">
          <div className="flex items-center justify-between text-xs text-[var(--ink-muted)]">
            <span className="font-semibold text-[var(--primary)]">{post.category}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {post.readingTime}
            </span>
          </div>
          <h3 className="font-display text-2xl font-semibold text-[var(--ink)] leading-snug">
            <Link href={`/blog/${post.slug}`} className="hover:text-[var(--accent-cta)] no-underline text-inherit">
              {post.title}
            </Link>
          </h3>
          <p className="text-sm text-[var(--ink-muted)] leading-relaxed">
            {post.excerpt}
          </p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-2">
        <Link
          href={`/blog/${post.slug}`}
          className="text-sm font-semibold text-[var(--accent-cta)] hover:underline"
        >
          Read Article
        </Link>
      </div>
    </article>
  );
}
