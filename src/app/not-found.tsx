import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center sm:px-6">
      <p className="font-mono text-sm font-semibold text-[var(--accent)]">404</p>
      <h1 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
        الصفحة غير موجودة
      </h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        ربما تغيّر الرابط أو لم يتم نشر هذا المقال أو الشرح بعد.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-lg bg-[var(--brand)] px-4 py-2 text-sm font-medium text-[var(--brand-ink)] transition-colors duration-150 hover:bg-[var(--brand-hover)]"
        >
          العودة للرئيسية
        </Link>
        <Link
          href="/go"
          className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--surface-hover)]"
        >
          شروحات سريعة
        </Link>
      </div>
    </div>
  );
}
