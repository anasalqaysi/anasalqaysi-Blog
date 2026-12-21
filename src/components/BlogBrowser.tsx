"use client";

import Link from "next/link";
import { ArrowLeft, Clock, Heart, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { ArticleMeta } from "@/lib/content";

interface BlogBrowserProps {
  articles: ArticleMeta[];
  likeCounts?: Record<string, number>;
}

export function BlogBrowser({
  articles,
  likeCounts = {},
}: BlogBrowserProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("الكل");

  const categories = useMemo(() => {
    const set = new Set<string>();
    articles.forEach((a) => set.add(a.category));
    return ["الكل", ...Array.from(set)];
  }, [articles]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchesCategory =
        selectedCategory === "الكل" || article.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.description.toLowerCase().includes(q) ||
        article.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [articles, query, selectedCategory]);

  return (
    <div className="space-y-6">
      {/* Search + Category Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <input
            id="blog-search"
            name="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث في المقالات أو الوسوم..."
            aria-label="ابحث في المقالات"
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2.5 pe-4 ps-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="تصنيف المقالات">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  active
                    ? "bg-[var(--brand)] text-[var(--brand-ink)]"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results List */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            لم يتم العثور على مقالات مطابقة
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            جرّب البحث بكلمة أخرى أو اختر تصنيف «الكل».
          </p>
        </div>
      ) : (
        <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]/50">
          {filtered.map((article) => (
            <article key={article.slug} className="group">
              <Link
                href={`/blog/${article.slug}`}
                className="flex flex-col gap-3 p-5 transition-colors duration-150 hover:bg-[var(--surface-hover)]/60 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0 flex-1">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                    <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-medium text-[var(--accent)]">
                      {article.category}
                    </span>
                    <span>•</span>
                    <time dateTime={article.date}>
                      {article.formattedDate}
                    </time>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {article.readingTime} د قراءة
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Heart className="h-3 w-3 text-rose-400" aria-hidden="true" />
                      {likeCounts[`blog:${article.slug}`] ?? 0}
                    </span>
                  </div>

                  <h2 className="text-base font-semibold text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--accent)] sm:text-lg">
                    {article.title}
                  </h2>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {article.description}
                  </p>

                  {article.tags.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          dir="ltr"
                          className="rounded border border-[var(--border)] bg-[var(--surface-2)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>

                <ArrowLeft
                  className="hidden h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-hover:-translate-x-1 group-hover:text-[var(--accent)] sm:block"
                  aria-hidden="true"
                />
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
