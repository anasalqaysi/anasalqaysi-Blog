import type { Metadata } from "next";
import { CourseSurveyForm } from "@/components/CourseSurveyForm";

export const metadata: Metadata = {
  title: "حجز مقعد مبكر — دورة إطلاق مواقع الـ AI",
  description:
    "استبيان سريع وحجز مقعد مبكر بخصم 25% لدورة نقل وإطلاق المواقع المبنية بالذكاء الاصطناعي من localhost وManus وGitHub إلى الإنترنت.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CourseWaitlistPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <header className="mb-8 space-y-3">
        <h1 className="text-2xl font-bold leading-snug text-[var(--text-primary)] sm:text-3xl">
          بنيت موقعك بالذكاء الاصطناعي وعلّق عندك قبل النشر؟
        </h1>
        <p className="text-sm leading-8 text-[var(--text-secondary)] sm:text-base">
          أجهّز دورة عملية مختصرة تأخذك خطوة بخطوة من مشروع عالق في{" "}
          <code dir="ltr" className="font-mono text-xs text-[var(--accent)]">
            localhost
          </code>{" "}
          أو Manus أو GitHub إلى موقع حقيقي شغّال بدومينك الخاص. شاركني رأيك في دقيقة واحجز مقعدك المبكر.
        </p>

        {/* Clear Course Highlights & Early-Bird Perks */}
        <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <p className="text-xs font-semibold text-[var(--accent)]">
              أسلوب الدورة
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
              تطبيقية بالكامل خطوة بخطوة
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <p className="text-xs font-semibold text-[var(--accent)]">
              ميزة الحجز المبكر
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
              خصم 25% عند إطلاق الدورة
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
            <p className="text-xs font-semibold text-[var(--accent)]">
              كود إحالة خاص باسمك
            </p>
            <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
              خصم 10% لأصدقائك + 10% كاش باك لك
            </p>
          </div>
        </div>
      </header>

      <CourseSurveyForm />
    </div>
  );
}
