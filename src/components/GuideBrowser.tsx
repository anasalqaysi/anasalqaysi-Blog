"use client";

import Link from "next/link";
import {
  ArrowLeft,
  FileCode2,
  Heart,
  ListChecks,
  Network,
  Search,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";
import type { GuideMeta, GuideType } from "@/lib/content";

interface GuideBrowserProps {
  guides: GuideMeta[];
  likeCounts?: Record<string, number>;
}

const TYPE_META: Record<
  GuideType,
  { label: string; icon: typeof FileCode2 }
> = {
  code: { label: "أوامر وأكواد", icon: FileCode2 },
  prompt: { label: "برومبتات", icon: Sparkles },
  mindmap: { label: "خرائط ذهنية", icon: Network },
  guide: { label: "خطوات سريعة", icon: ListChecks },
};

const FILTER_OPTIONS: Array<{ value: "all" | GuideType; label: string }> = [
  { value: "all", label: "الكل" },
  { value: "code", label: "أوامر وأكواد" },
  { value: "prompt", label: "برومبتات" },
  { value: "mindmap", label: "خرائط ذهنية" },
  { value: "guide", label: "خطوات سريعة" },
];

export function GuideBrowser({
  guides,
  likeCounts = {},
}: GuideBrowserProps) {
  const [query, setQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"all" | GuideType>("all");

  const availableFilters = useMemo(() => {
    const present = new Set(guides.map((g) => g.type));
    return FILTER_OPTIONS.filter(
      (opt) => opt.value === "all" || present.has(opt.value)
    );
  }, [guides]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guides.filter((g) => {
      if (selectedType !== "all" && g.type !== selectedType) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q) ||
        g.keyword.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
      );
    });
  }, [guides, query, selectedType]);

  return (
    <div className="space-y-6">
      {/* Search + Type Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search
            className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
            aria-hidden="true"
          />
          <input
            id="guide-search"
            name="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث في الشروحات، الأكواد، أو الخرائط..."
            aria-label="ابحث في الشروحات السريعة"
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] py-2.5 pe-4 ps-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors duration-150 focus:border-[var(--accent)] focus:outline-none"
          />
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="تصفية الشروحات حسب النوع"
        >
          {availableFilters.map((opt) => {
            const active = selectedType === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setSelectedType(opt.value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  active
                    ? "bg-[var(--brand)] text-[var(--brand-ink)]"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean 2-Column Card Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
          <p className="text-sm font-medium text-[var(--text-primary)]">
            لا يوجد شرح مطابق لبحثك
          </p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            جرّب البحث بكلمة أخرى أو اختر «الكل».
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((guide) => {
            const meta = TYPE_META[guide.type] ?? TYPE_META.guide;
            const Icon = meta.icon;

            return (
              <Link
                key={guide.slug}
                href={`/go/${guide.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)]/60 p-5 transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]/60"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-medium text-[var(--accent)]">
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{meta.label}</span>
                    </span>
                    <ArrowLeft
                      className="h-4 w-4 text-[var(--text-muted)] transition-transform duration-150 group-hover:-translate-x-1 group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </div>

                  <h2 className="text-base font-semibold leading-snug text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--accent)]">
                    {guide.title}
                  </h2>

                  <p className="mt-2 line-clamp-2 text-sm leading-7 text-[var(--text-secondary)]">
                    {guide.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs text-[var(--text-muted)]">
                  <span>{guide.category}</span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 font-mono">
                      <Heart className="h-3.5 w-3.5 text-rose-400" aria-hidden="true" />
                      {likeCounts[`go:${guide.slug}`] ?? 0}
                    </span>
                    <time dateTime={guide.date}>
                      {guide.shortFormattedDate}
                    </time>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
