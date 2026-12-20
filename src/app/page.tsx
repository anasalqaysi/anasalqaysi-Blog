import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Clock,
  FileCode2,
  ListChecks,
  Network,
  Sparkles,
  Zap,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import {
  formatArabicDate,
  getAllArticles,
  getAllGuides,
  type GuideType,
} from "@/lib/content";
import { getHiddenContentKeys, visibilityKey } from "@/lib/visibility";

export const revalidate = 15;

const GUIDE_TYPE_META: Record<
  GuideType,
  { label: string; icon: typeof FileCode2 }
> = {
  code: { label: "أوامر وأكواد", icon: FileCode2 },
  prompt: { label: "برومبتات", icon: Sparkles },
  mindmap: { label: "خارطة ذهنية", icon: Network },
  guide: { label: "خطوات سريعة", icon: ListChecks },
};

export default async function HomePage() {
  const hidden = await getHiddenContentKeys();
  const articles = getAllArticles()
    .filter((a) => !hidden.has(visibilityKey("blog", a.slug)))
    .slice(0, 5);
  const guides = getAllGuides()
    .filter((g) => !hidden.has(visibilityKey("go", g.slug)))
    .slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="brand-hero-bg border-b border-[var(--border)]">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl">
              محتوى تقني واضح، من المقال المعمّق إلى الشرح السريع.
            </h1>

            <p className="mt-4 text-base leading-8 text-[var(--text-secondary)] sm:text-lg">
              {siteConfig.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-medium text-[var(--brand-ink)] transition-colors duration-150 hover:bg-[var(--brand-hover)]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>تصفح المقالات</span>
              </Link>
              <Link
                href="/go"
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--surface-hover)]"
              >
                <Zap className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span>شروحات سريعة</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Sections */}
      <div className="mx-auto max-w-5xl space-y-16 px-4 pt-14 sm:px-6">
        {/* Latest Technical Articles */}
        <section aria-labelledby="latest-articles-heading">
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
            <div>
              <h2
                id="latest-articles-heading"
                className="text-xl font-bold text-[var(--text-primary)]"
              >
                أحدث المقالات
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                مقالات تقنية مكتوبة بعناية للقراءة والرجوع إليها لاحقاً.
              </p>
            </div>
            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[var(--accent)] transition-opacity duration-150 hover:opacity-80"
            >
              <span>كل المقالات</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {articles.length === 0 ? (
            <p className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--text-muted)]">
              قريباً سيتم نشر أول المقالات التقنية هنا.
            </p>
          ) : (
            <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]/50">
              {articles.map((article) => (
                <article key={article.slug} className="group">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="flex flex-col gap-2 p-5 transition-colors duration-150 hover:bg-[var(--surface-hover)]/60 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                        <span className="rounded bg-[var(--accent-soft)] px-2 py-0.5 font-medium text-[var(--accent)]">
                          {article.category}
                        </span>
                        <span>•</span>
                        <time dateTime={article.date}>
                          {formatArabicDate(article.date)}
                        </time>
                        <span>•</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {article.readingTime} د قراءة
                        </span>
                      </div>

                      <h3 className="text-base font-semibold text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--accent)] sm:text-lg">
                        {article.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-sm text-[var(--text-secondary)]">
                        {article.description}
                      </p>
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
        </section>

        {/* Quick Guides (/go) */}
        <section aria-labelledby="quick-guides-heading">
          <div className="mb-6 flex items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
            <div>
              <h2
                id="quick-guides-heading"
                className="text-xl font-bold text-[var(--text-primary)]"
              >
                شروحات سريعة
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                أكواد وأوامر جاهزة للنسخ، برومبتات عملية، وخرائط ذهنية مبسّطة.
              </p>
            </div>
            <Link
              href="/go"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-[var(--accent)] transition-opacity duration-150 hover:opacity-80"
            >
              <span>كل الشروحات</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {guides.length === 0 ? (
            <p className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 text-sm text-[var(--text-muted)]">
              قريباً سيتم إضافة الشروحات السريعة والأكواد هنا.
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {guides.map((guide) => {
                const meta = GUIDE_TYPE_META[guide.type] ?? GUIDE_TYPE_META.guide;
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

                      <h3 className="text-base font-semibold leading-snug text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--accent)]">
                        {guide.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-7 text-[var(--text-secondary)]">
                        {guide.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-xs text-[var(--text-muted)]">
                      <span>{guide.category}</span>
                      <time dateTime={guide.date}>
                        {formatArabicDate(guide.date)}
                      </time>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
