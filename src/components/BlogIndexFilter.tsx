"use client";

import React, { useMemo, useState } from "react";
import type { BlogPost } from "@/lib/cms";
import { BlogCard } from "./BlogCard";

export function BlogIndexFilter({ posts }: { posts: BlogPost[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts]
  );
  const [category, setCategory] = useState("All");

  const visible = useMemo(() => {
    if (category === "All") return posts;
    return posts.filter((p) => p.category === category);
  }, [posts, category]);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter journal articles">
        {categories.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-[var(--primary)] text-white"
                  : "bg-[var(--bg-sand)] text-[var(--ink)] hover:bg-[var(--border-hairline)]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
