import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import {
  formatArabicDate,
  getAllArticles,
  getArticleBySlug,
} from "@/lib/content";
import { getHiddenContentKeys, visibilityKey } from "@/lib/visibility";
import { MdxContent } from "@/components/mdx/MdxContent";
import { LikeButton } from "@/components/LikeButton";
import { siteConfig } from "@/config/site";

export const revalidate = 15;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      publishedTime: article.date,
      url: `${siteConfig.url}/blog/${article.slug}`,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const hidden = await getHiddenContentKeys();
  if (hidden.has(visibilityKey("blog", slug))) {
    notFound();
  }

  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const otherArticles = getAllArticles()
    .filter(
      (a) => a.slug !== article.slug && !hidden.has(visibilityKey("blog", a.slug))
    )
    .slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
      <Link
        href="/blog"
        className="mb-8 inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)]"
      >
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
        <span>العودة إلى المقالات</span>
      </Link>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Main Article Column */}
        <article className="lg:col-span-8">
          <header className="mb-8 border-b border-[var(--border)] pb-6">
            <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-[var(--text-muted)]">
              <span className="rounded bg-[var(--accent-soft)] px-2.5 py-1 font-medium text-[var(--accent)]">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <time dateTime={article.date}>
                  {formatArabicDate(article.date)}
                </time>
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readingTime} دقائق قراءة
              </span>
            </div>

            <h1 className="text-2xl font-bold leading-snug text-[var(--text-primary)] sm:text-3xl">
              {article.title}
            </h1>
            <p className="mt-3 text-base leading-8 text-[var(--text-secondary)]">
              {article.description}
            </p>

            {article.tags.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    dir="ltr"
                    className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-xs text-[var(--text-muted)]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            ) : null}
          </header>

          <MdxContent source={article.content} />

          <LikeButton
            contentKey={`blog:${article.slug}`}
            label="هل أفادك هذا المقال؟"
          />

          {/* More Articles */}
          {otherArticles.length > 0 ? (
            <section className="mt-14 border-t border-[var(--border)] pt-8">
              <h2 className="mb-4 text-base font-bold text-[var(--text-primary)]">
                مقالات أخرى قد تهمك
              </h2>
              <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)]/50">
                {otherArticles.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="block p-4 transition-colors duration-150 hover:bg-[var(--surface-hover)]/60"
                  >
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </p>
                    <p className="mt-1 line-clamp-1 text-xs text-[var(--text-muted)]">
                      {item.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </article>

        {/* Sticky Table of Contents */}
        <aside className="hidden lg:col-span-4 lg:block">
          {article.headings.length > 0 ? (
            <div className="sticky top-24 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                محتويات المقال
              </p>
              <nav aria-label="محتويات المقال">
                <ul className="space-y-2 text-sm">
                  {article.headings.map((heading) => (
                    <li
                      key={heading.id}
                      className={heading.level === 3 ? "ps-3" : ""}
                    >
                      <a
                        href={`#${heading.id}`}
                        className="block text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--accent)]"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
