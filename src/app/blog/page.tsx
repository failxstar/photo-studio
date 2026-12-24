import { pageMetadata } from "@/lib/metadata";
import { getBlogPosts } from "@/lib/cms";
import { buildBreadcrumbSchema } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { BlogIndexFilter } from "@/components/BlogIndexFilter";

export const metadata = pageMetadata({
  path: "/blog",
  title: "Photography Guides & Wedding Planning | Avis Studio Tiruppur",
  description:
    "Local guides on Tiruppur wedding photography pricing, choosing a candid photographer, and pre-wedding shoot locations near Pollachi & Avinashi.",
});

export default function BlogIndexPage() {
  const posts = getBlogPosts();
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Journal & Planning Guides", path: "/blog" },
  ]);

  return (
    <div className="pt-28 pb-16">
      <JsonLd data={breadcrumb} />
      <div className="container-editorial space-y-10">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Local Planning Guides
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--ink)]">
            The Avis Studio Journal
          </h1>
          <p className="text-base text-[var(--ink-muted)]">
            Practical answers on Tiruppur wedding budgets, mandapam lighting, portrait prep, and scenic shoot spots across Tamil Nadu.
          </p>
        </header>

        <BlogIndexFilter posts={posts} />
      </div>
    </div>
  );
}
