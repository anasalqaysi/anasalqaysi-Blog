import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  BookOpen,
  FileCode2,
  ListChecks,
  Network,
  Sparkles,
  Video,
} from "lucide-react";
import {
  formatArabicDate,
  getAllGuides,
  getArticleBySlug,
  getGuideBySlug,
  type GuideType,
} from "@/lib/content";
import { getHiddenContentKeys, visibilityKey } from "@/lib/visibility";
import { MdxContent } from "@/components/mdx/MdxContent";
import { CoursePromoToast } from "@/components/CoursePromoToast";
import { LikeButton } from "@/components/LikeButton";
import { siteConfig } from "@/config/site";

export const revalidate = 15;

interface PageProps {
  params: Promise<{ slug: string }>;
}

const TYPE_LABELS: Record<GuideType, { label: string; icon: typeof FileCode2 }> =
  {
    code: { label: "أوامر وأكواد", icon: FileCode2 },
    prompt: { label: "برومبتات", icon: Sparkles },
    mindmap: { label: "خارطة ذهنية", icon: Network },
    guide: { label: "خطوات سريعة", icon: ListChecks },
  };

export async function generateStaticParams() {
  return getAllGuides().map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.description,
      url: `${siteConfig.url}/go/${guide.slug}`,
    },
  };
}

export default async function QuickGuidePage({ params }: PageProps) {
  const { slug } = await params;
  const hidden = await getHiddenContentKeys();
  if (hidden.has(visibilityKey("go", slug))) {
    notFound();
  }

  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const relatedArticle =
    guide.relatedArticle &&
    !hidden.has(visibilityKey("blog", guide.relatedArticle))
      ? getArticleBySlug(guide.relatedArticle)
      : null;

  const typeInfo = TYPE_LABELS[guide.type] ?? TYPE_LABELS.guide;
  const TypeIcon = typeInfo.icon;
  const containerWidth = guide.layout === "wide" ? "max-w-5xl" : "max-w-3xl";

  return (
    <div className={`mx-auto ${containerWidth} px-4 py-8 sm:px-6 sm:py-12`}>
      {/* Load standalone custom CSS for mind maps / visual guides if specified */}
      {guide.customCss ? (
        <link rel="stylesheet" href={`/custom-css/${guide.customCss}`} />
      ) : null}

      {/* Top back bar */}
      <div className="mb-6 flex items-center justify-between gap-3">
        <Link
          href="/go"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)] sm:text-sm"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          <span>كل الشروحات السريعة</span>
        </Link>

        {guide.reelUrl ? (
          <a
            href={guide.reelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <Video className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            <span>مشاهدة المقطع</span>
          </a>
        ) : null}
      </div>

      {/* Focused Guide Header */}
      <header className="mb-8 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-medium text-[var(--accent)]">
            <TypeIcon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{typeInfo.label}</span>
          </span>
          <span className="rounded border border-[var(--border)] bg-[var(--surface-2)] px-2.5 py-1 text-[var(--text-secondary)]">
            {guide.category}
          </span>
          <span className="text-[var(--text-muted)]">
            آخر تحديث: {formatArabicDate(guide.date)}
          </span>
        </div>

        <h1 className="text-xl font-bold leading-snug text-[var(--text-primary)] sm:text-2xl">
          {guide.title}
        </h1>
        <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
          {guide.description}
        </p>

        {/* Direct Quick Links (optional) */}
        {guide.quickLinks && guide.quickLinks.length > 0 ? (
          <div className="mt-5 border-t border-[var(--border)] pt-4">
            <p className="mb-2.5 text-xs font-semibold text-[var(--text-muted)]">
              روابط مباشرة
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {guide.quickLinks.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
                >
                  <div className="min-w-0">
                    <p className="truncate">{item.label}</p>
                    {item.note ? (
                      <p className="truncate text-[11px] font-normal text-[var(--text-muted)]">
                        {item.note}
                      </p>
                    ) : null}
                  </div>
                  <ArrowUpLeft
                    className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)]"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      {/* Main Guide Content */}
      <article>
        <MdxContent source={guide.content} />
      </article>

      <LikeButton
        contentKey={`go:${guide.slug}`}
        label="هل أفادك هذا الشرح؟"
      />

      {/* Deep-dive Bridge to Full Blog Article */}
      {relatedArticle ? (
        <section className="mt-10 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-5">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[var(--accent)]">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>تريد تفاصيل أعمق؟</span>
          </div>
          <Link
            href={`/blog/${relatedArticle.slug}`}
            className="group flex items-center justify-between gap-4"
          >
            <div>
              <h2 className="text-base font-bold text-[var(--text-primary)] transition-colors duration-150 group-hover:text-[var(--accent)]">
                {relatedArticle.title}
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                {relatedArticle.description}
              </p>
            </div>
            <ArrowLeft
              className="h-5 w-5 shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-hover:-translate-x-1 group-hover:text-[var(--accent)]"
              aria-hidden="true"
            />
          </Link>
        </section>
      ) : null}

      {/* Footer link back to blog */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)]">
        <span>تصفح المزيد من المقالات والشروحات التقنية في المدونة.</span>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
        >
          <span>زيارة المقالات</span>
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Floating Course Early-Bird Notification */}
      <CoursePromoToast />
    </div>
  );
}
