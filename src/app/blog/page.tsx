import type { Metadata } from "next";
import { getAllArticles } from "@/lib/content";
import {
  getAllLikeCounts,
  getHiddenContentKeys,
  visibilityKey,
} from "@/lib/visibility";
import { BlogBrowser } from "@/components/BlogBrowser";

export const revalidate = 15;

export const metadata: Metadata = {
  title: "المقالات",
  description: "جميع المقالات التقنية والشروحات المعمّقة.",
};

export default async function BlogPage() {
  const [hidden, likeCounts] = await Promise.all([
    getHiddenContentKeys(),
    getAllLikeCounts(),
  ]);
  const articles = getAllArticles().filter(
    (a) => !hidden.has(visibilityKey("blog", a.slug))
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <header className="mb-8 border-b border-[var(--border)] pb-6">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          المقالات التقنية
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
          مقالات متكاملة تغطي البرمجة، البنية التحتية، والأدوات العملية بأسلوب مباشر وقابل للتطبيق.
        </p>
      </header>

      <BlogBrowser articles={articles} likeCounts={likeCounts} />
    </div>
  );
}
