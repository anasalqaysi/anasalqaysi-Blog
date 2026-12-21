"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Rocket, X } from "lucide-react";

const STORAGE_KEY = "anas_course_promo_dismissed_v1";

export function CoursePromoToast() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        return;
      }
    } catch {
      // Ignore storage restrictions in private / in-app browsers
    }

    const showTimer = window.setTimeout(() => {
      setMounted(true);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setVisible(true);
        });
      });
    }, 2500);

    return () => window.clearTimeout(showTimer);
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
    window.setTimeout(() => {
      setMounted(false);
    }, 200);
  };

  useEffect(() => {
    if (!mounted) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleDismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-promo-title"
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-200 ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
        onClick={handleDismiss}
        aria-hidden="true"
      />

      {/* Centered Modal Card */}
      <div
        className={`relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-2xl shadow-black/40 transition-all duration-200 sm:p-7 ${
          visible ? "scale-100 translate-y-0" : "scale-95 translate-y-3"
        }`}
      >
        {/* Top brand accent strip */}
        <div
          className="absolute inset-x-0 top-0 h-[3px] bg-[var(--brand)]"
          aria-hidden="true"
        />

        {/* Header row: badge + close */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent)]">
            <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
            <span>دورة تطبيقية بالكامل · خصم 25%</span>
          </span>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="إغلاق النافذة"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-transparent text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--border)] hover:bg-[var(--surface-2)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Engaging Hook Headline */}
        <h2
          id="course-promo-title"
          className="text-xl font-bold leading-snug text-[var(--text-primary)] sm:text-2xl"
        >
          الكل صار يبني مواقع بالذكاء الاصطناعي… إلا أنت؟
        </h2>

        <p className="mt-2.5 text-sm leading-7 text-[var(--text-secondary)]">
          أو بدأت بالفعل وعلّق مشروعك في{" "}
          <code dir="ltr" className="font-mono text-xs text-[var(--accent)]">
            localhost
          </code>{" "}
          أو Manus أو GitHub وما عرفت تطلقه للعالم؟
        </p>

        {/* Concise Value Points */}
        <ul className="mt-4 space-y-2 rounded-xl border border-[var(--border)] bg-[var(--bg)]/70 p-3.5 text-xs text-[var(--text-secondary)]">
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <span>شرح عملي 100% خطوة بخطوة حتى يشتغل موقعك بدومينك الخاص</span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <span>
              خصم <strong className="text-[var(--text-primary)]">25%</strong> مضمون لحاجزي المقاعد المبكرة
            </span>
          </li>
          <li className="flex items-start gap-2">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
            <span>
              كود إحالة باسمك: <strong className="text-[var(--text-primary)]">10% خصم لأصدقائك + 10% كاش باك لك</strong>
            </span>
          </li>
        </ul>

        {/* Actions */}
        <div className="mt-5 flex flex-col gap-2">
          <Link
            href="/course"
            onClick={handleDismiss}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--brand)] px-4 py-3 text-sm font-semibold text-[var(--brand-ink)] transition-colors duration-150 hover:bg-[var(--brand-hover)]"
          >
            <span>احجز مقعدك المبكر الآن</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={handleDismiss}
            className="w-full rounded-lg py-2 text-xs font-medium text-[var(--text-muted)] transition-colors duration-150 hover:text-[var(--text-primary)] cursor-pointer"
          >
            لاحقاً، أكمّل القراءة
          </button>
        </div>
      </div>
    </div>
  );
}
