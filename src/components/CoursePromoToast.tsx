"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Rocket, X } from "lucide-react";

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
    }, 2200);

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
    }, 220);
  };

  if (!mounted) return null;

  return (
    <aside
      role="region"
      aria-label="إشعار الدورة العملية لإطلاق مواقع الذكاء الاصطناعي"
      className={`fixed inset-x-3 bottom-3 z-50 transition-all duration-300 ease-out sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[370px] ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <div className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-4 shadow-2xl shadow-black/25 backdrop-blur-md">
        {/* Top subtle brand accent strip */}
        <div
          className="absolute inset-x-0 top-0 h-[3px] bg-[var(--brand)]"
          aria-hidden="true"
        />

        {/* Header row: badge + close button */}
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent)]">
            <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
            <span>دورة عملية · خصم 25% للحجز المبكر</span>
          </span>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label="إغلاق الإشعار"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-transparent text-[var(--text-muted)] transition-colors duration-150 hover:border-[var(--border)] hover:bg-[var(--surface-2)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Copy */}
        <p className="text-sm font-bold leading-snug text-[var(--text-primary)]">
          بنيت موقعك بالذكاء الاصطناعي وعلّق قبل النشر؟
        </p>
        <p className="mt-1 text-xs leading-6 text-[var(--text-secondary)]">
          تعلّم خطوة بخطوة نقل مشروعك من{" "}
          <code dir="ltr" className="font-mono text-[11px] text-[var(--accent)]">
            localhost
          </code>{" "}
          أو GitHub إلى موقع حقيقي بدومينك الخاص.
        </p>

        {/* CTA */}
        <div className="mt-3.5 flex items-center gap-2">
          <Link
            href="/course"
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--brand)] px-3.5 py-2 text-xs font-semibold text-[var(--brand-ink)] transition-colors duration-150 hover:bg-[var(--brand-hover)]"
          >
            <span>احجز مقعدك المبكر</span>
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
