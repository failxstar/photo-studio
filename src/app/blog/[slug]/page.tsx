import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/JsonLd";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Calendar, Clock } from "lucide-react";
import {
  getBlogPostBySlug,
  getBlogPosts,
  getLocationBySlug,
  getServiceBySlug,
  getStudioConfig,
} from "@/lib/cms";
import { getBlurDataUrl } from "@/lib/blur";
import { buildArticleSchema, buildBreadcrumbSchema, getSiteUrl } from "@/lib/schema";
import { BlogShareButtons } from "@/components/BlogShareButtons";
import { BlogCard } from "@/components/BlogCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return getBlogPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return pageMetadata({
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.excerpt,
    publishedTime: post.date,
    image: post.coverImage,
    imageAlt: post.coverAlt || post.title,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const studio = getStudioConfig();
  const relatedPosts = getBlogPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);
  const linkedService = getServiceBySlug(post.relatedService);
  const linkedArea = getLocationBySlug(post.relatedArea);
  const articleSchema = buildArticleSchema(post, studio);
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Journal", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const canonicalUrl = `${getSiteUrl()}/blog/${post.slug}`;

  return (
    <article className="pt-28 pb-16 space-y-12">
      <JsonLd data={articleSchema} />
      <JsonLd data={breadcrumb} />

      <header className="container-editorial max-w-3xl space-y-5">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
          <Link href="/blog" className="hover:underline">Journal</Link>
          <span aria-hidden="true">/</span>
          <span>{post.category}</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-[var(--ink-muted)]">
          <span>By {post.author}</span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {post.readingTime}
          </span>
        </div>

        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-sand)]">
          <Image
            src={post.coverImage}
            alt={post.coverAlt || post.title}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            placeholder="blur"
            blurDataURL={getBlurDataUrl(16, 9)}
            className="object-cover object-[center_40%]"
          />
        </div>
      </header>

      <div className="container-editorial max-w-3xl space-y-8">
        <div className="prose-editorial">
          <MDXRemote source={post.content} />
        </div>

        {/* Internal Links to Service & Location Pages */}
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-sand)] p-6 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Related Studio Resources
          </p>
          <div className="flex flex-wrap gap-3">
            {linkedService && (
              <Link href={`/services/${linkedService.slug}`} className="btn-outline py-2 px-4 text-xs">
                Explore {linkedService.title}
              </Link>
            )}
            {linkedArea && (
              <Link href={`/areas/${linkedArea.slug}`} className="btn-outline py-2 px-4 text-xs">
                Photography in {linkedArea.city}
              </Link>
            )}
            <Link href="/pricing" className="btn-outline py-2 px-4 text-xs">
              View Packages & Starting Prices
            </Link>
          </div>
        </div>

        <BlogShareButtons title={post.title} url={canonicalUrl} />

        {/* End-of-post CTA */}
        <div className="rounded-2xl bg-[var(--primary)] text-white p-7 space-y-3">
          <h2 className="font-display text-3xl font-semibold text-white">
            Checking Availability for Your Date?
          </h2>
          <p className="text-sm text-white/85">
            {studio.brand.responsePromise}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link href="/contact" className="btn-cta text-sm">
              Check Date & Request Quote
            </Link>
            <a href={studio.brand.phoneHref} className="inline-flex items-center rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold text-white no-underline hover:bg-white hover:text-[var(--primary)]">
              Call {studio.brand.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {relatedPosts.length > 0 && (
        <section className="container-editorial max-w-5xl space-y-6 pt-6 border-t border-[var(--border-hairline)]">
          <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
            Related Guides
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedPosts.map((rp) => (
              <BlogCard key={rp.slug} post={rp} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
