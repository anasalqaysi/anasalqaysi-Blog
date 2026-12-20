"use client";

import { Check, CheckCircle2, Copy, Loader2 } from "lucide-react";
import { useState } from "react";

const AI_LEVELS = [
  "مبتدئ — أجرب بناء مواقع بالـ AI لأول مرة",
  "بنيت مشاريع تجريبية على جهازي فقط (localhost)",
  "عندي موقع أو أكثر شغّال فعلياً على الإنترنت",
  "أبني منصات أو تطبيقات متكاملة باستخدام الـ AI",
];

const AI_TOOLS = [
  "Claude Code",
  "ChatGPT",
  "Antigravity",
  "Manus",
  "Replit",
  "Cursor",
  "Lovable / Bolt / v0",
  "أداة أخرى",
];

const BLOCKERS = [
  "المشروع شغّال على localhost فقط",
  "عالق في رابط معاينة (مثل Manus أو Replit)",
  "الرفع على GitHub ومشاكل الـ Git",
  "النشر على استضافة (Netlify / Vercel / VPS)",
  "ربط دومين خاص (DNS / SSL)",
  "ربط قاعدة بيانات أو متغيرات البيئة (.env)",
  "أخطاء البناء (Build Errors) قبل النشر",
  "أخرى",
];

const PRICE_OPTIONS = [
  "أقل من 50 ريال",
  "50 – 99 ريال",
  "100 – 199 ريال",
  "سعر آخر (اقترح بنفسك)",
];

interface ConfirmationState {
  name: string;
  referralCode: string;
  discount: number;
}

export function CourseSurveyForm() {
  const [aiLevel, setAiLevel] = useState("");
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [otherTool, setOtherTool] = useState("");
  const [selectedBlockers, setSelectedBlockers] = useState<string[]>([]);
  const [otherBlocker, setOtherBlocker] = useState("");
  const [suggestedPrice, setSuggestedPrice] = useState("");
  const [customPrice, setCustomPrice] = useState("");
  const [requestedTopic, setRequestedTopic] = useState("");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmationState | null>(
    null
  );
  const [copiedCode, setCopiedCode] = useState(false);

  const toggleItem = (
    value: string,
    list: string[],
    setter: (next: string[]) => void
  ) => {
    if (list.includes(value)) {
      setter(list.filter((item) => item !== value));
    } else {
      setter([...list, value]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!aiLevel) {
      setError("يرجى اختيار مستواك الحالي في البناء بالـ AI.");
      return;
    }
    if (selectedTools.length === 0) {
      setError("يرجى اختيار أداة واحدة على الأقل.");
      return;
    }
    if (selectedBlockers.length === 0) {
      setError("يرجى اختيار نقطة واحدة على الأقل توقّفت عندها.");
      return;
    }
    if (!suggestedPrice) {
      setError("يرجى اختيار السعر المقترح والمناسب لك.");
      return;
    }
    if (suggestedPrice === "سعر آخر (اقترح بنفسك)" && !customPrice.trim()) {
      setError("يرجى كتابة السعر المقترح.");
      return;
    }
    if (!name.trim() || !contact.trim()) {
      setError("يرجى إدخال اسمك وبريدك الإلكتروني أو رقم جوالك.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/course-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          ai_level: aiLevel,
          tools: selectedTools,
          other_tool: selectedTools.includes("أداة أخرى")
            ? otherTool.trim()
            : undefined,
          blockers: selectedBlockers,
          other_blocker: selectedBlockers.includes("أخرى")
            ? otherBlocker.trim()
            : undefined,
          suggested_price:
            suggestedPrice === "سعر آخر (اقترح بنفسك)"
              ? customPrice.trim()
              : suggestedPrice,
          requested_topic: requestedTopic.trim() || undefined,
        }),
      });

      const json = (await res.json()) as {
        ok?: boolean;
        referral_code?: string;
        early_bird_discount?: number;
        error?: string;
      };

      if (!res.ok || !json.ok) {
        setError(json.error || "تعذر إرسال الاستبيان، حاول مرة أخرى.");
        return;
      }

      setConfirmation({
        name: name.trim(),
        referralCode: json.referral_code || "VIP-10",
        discount: json.early_bird_discount || 25,
      });
    } catch {
      setError("حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.");
    } finally {
      setSubmitting(false);
    }
  };

  const copyReferralCode = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.referralCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  if (confirmation) {
    return (
      <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-8">
        <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)]">
          <CheckCircle2 className="h-4 w-4 text-[var(--success)]" />
          <span>تم حجز مقعدك المبكر بنجاح</span>
        </div>

        <h2 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
          أهلاً بك، {confirmation.name}
        </h2>
        <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)]">
          وصلت إجاباتك بنجاح وتم حجز مقعدك في قائمة الإطلاق المبكر بخصم{" "}
          <strong className="text-[var(--text-primary)]">
            {confirmation.discount}%
          </strong>{" "}
          فور فتح التسجيل.
        </p>

        {/* Reserved Personal Referral Code Card */}
        <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-5">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            كود الإحالة المحجوز باسمك
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <span
              dir="ltr"
              className="font-mono text-2xl font-bold tracking-wider text-[var(--text-primary)]"
            >
              {confirmation.referralCode}
            </span>
            <button
              type="button"
              onClick={copyReferralCode}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors duration-150 hover:bg-[var(--surface-hover)] cursor-pointer"
            >
              {copiedCode ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--success)]" />
                  <span className="text-[var(--success)]">تم النسخ</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>نسخ الكود</span>
                </>
              )}
            </button>
          </div>
          <p className="mt-3 border-t border-[var(--border)] pt-3 text-xs leading-6 text-[var(--text-secondary)]">
            يتفعّل هذا الكود تلقائياً بعد إطلاق الدورة وإتمام اشتراكك: أي شخص يسجّل باستخدام كودك يحصل على{" "}
            <strong className="text-[var(--text-primary)]">خصم 10%</strong>، ويرجع لك{" "}
            <strong className="text-[var(--text-primary)]">10% كاش باك</strong> عن كل مشترك.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8"
    >
      {/* 1. AI Level */}
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-[var(--text-primary)]">
          1. ما مستواك الحالي في البناء بالذكاء الاصطناعي (AI)؟
        </legend>
        <div className="grid grid-cols-1 gap-2.5">
          {AI_LEVELS.map((level) => {
            const active = aiLevel === level;
            return (
              <button
                key={level}
                type="button"
                onClick={() => setAiLevel(level)}
                className={`flex items-center justify-between rounded-lg border px-4 py-3 text-start text-sm transition-colors duration-150 cursor-pointer ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span>{level}</span>
                <span
                  className={`h-4 w-4 shrink-0 rounded-full border ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)]"
                      : "border-[var(--border-strong)]"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* 2. AI Tools */}
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-[var(--text-primary)]">
          2. ما الأدوات التي تستخدمها حالياً؟{" "}
          <span className="text-xs font-normal text-[var(--text-muted)]">
            (يمكنك اختيار أكثر من أداة)
          </span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {AI_TOOLS.map((tool) => {
            const active = selectedTools.includes(tool);
            return (
              <button
                key={tool}
                type="button"
                onClick={() =>
                  toggleItem(tool, selectedTools, setSelectedTools)
                }
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  active
                    ? "border-[var(--accent)] bg-[var(--brand)] text-[var(--brand-ink)]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tool}
              </button>
            );
          })}
        </div>
        {selectedTools.includes("أداة أخرى") ? (
          <input
            type="text"
            value={otherTool}
            onChange={(e) => setOtherTool(e.target.value)}
            placeholder="اذكر اسم الأداة الأخرى..."
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        ) : null}
      </fieldset>

      {/* 3. Where did they get stuck? */}
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-[var(--text-primary)]">
          3. فين وقّفت بالضبط أثناء محاولة نشر موقعك؟{" "}
          <span className="text-xs font-normal text-[var(--text-muted)]">
            (اختر كل ما ينطبق عليك)
          </span>
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {BLOCKERS.map((blocker) => {
            const active = selectedBlockers.includes(blocker);
            return (
              <button
                key={blocker}
                type="button"
                onClick={() =>
                  toggleItem(blocker, selectedBlockers, setSelectedBlockers)
                }
                className={`flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-start text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                <span
                  className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                      : "border-[var(--border-strong)]"
                  }`}
                >
                  {active ? <Check className="h-3 w-3" /> : null}
                </span>
                <span>{blocker}</span>
              </button>
            );
          })}
        </div>
        {selectedBlockers.includes("أخرى") ? (
          <input
            type="text"
            value={otherBlocker}
            onChange={(e) => setOtherBlocker(e.target.value)}
            placeholder="اكتب المشكلة التي واجهتك..."
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        ) : null}
      </fieldset>

      {/* 4. Suggested Price */}
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-[var(--text-primary)]">
          4. ما السعر المقترح والمناسب لك للدورة؟
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {PRICE_OPTIONS.map((price) => {
            const active = suggestedPrice === price;
            return (
              <button
                key={price}
                type="button"
                onClick={() => setSuggestedPrice(price)}
                className={`rounded-lg border px-4 py-3 text-start text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  active
                    ? "border-[var(--accent)] bg-[var(--brand)] text-[var(--brand-ink)]"
                    : "border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {price}
              </button>
            );
          })}
        </div>
        {suggestedPrice === "سعر آخر (اقترح بنفسك)" ? (
          <input
            type="text"
            value={customPrice}
            onChange={(e) => setCustomPrice(e.target.value)}
            placeholder="اكتب السعر المقترح (مثال: 150 ريال)"
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
          />
        ) : null}
      </fieldset>

      {/* 5. Requested Topic */}
      <div className="space-y-2">
        <label
          htmlFor="requested-topic"
          className="block text-sm font-semibold text-[var(--text-primary)]"
        >
          5. هل هناك موضوع أو خطوة معيّنة تتمنى نشرحها في الدورة؟{" "}
          <span className="text-xs font-normal text-[var(--text-muted)]">
            (اختياري)
          </span>
        </label>
        <textarea
          id="requested-topic"
          name="requested_topic"
          rows={3}
          value={requestedTopic}
          onChange={(e) => setRequestedTopic(e.target.value)}
          placeholder="مثال: كيف أربط موقعي بدومين سعودي، أو كيف أرفع مشروع Next.js مع قاعدة بيانات مجانية..."
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
        />
      </div>

      {/* 6. Name & Contact */}
      <div className="space-y-4 border-t border-[var(--border)] pt-6">
        <p className="text-sm font-semibold text-[var(--text-primary)]">
          6. بياناتك لحجز المقعد المبكر (خصم 25%) وكود الإحالة الخاص بك
        </p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="waitlist-name"
              className="block text-xs font-medium text-[var(--text-secondary)]"
            >
              الاسم
            </label>
            <input
              id="waitlist-name"
              name="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: خالد العتيبي"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="waitlist-contact"
              className="block text-xs font-medium text-[var(--text-secondary)]"
            >
              البريد الإلكتروني أو رقم الجوال (واتساب)
            </label>
            <input
              id="waitlist-contact"
              name="contact"
              type="text"
              required
              dir="ltr"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="name@email.com أو 05xxxxxxxx"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-left text-sm text-[var(--text-primary)] placeholder:text-right placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {error ? (
        <div className="rounded-lg border border-[var(--danger)]/40 bg-[var(--danger)]/10 px-4 py-3 text-xs text-[var(--danger)]">
          {error}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-[var(--brand-ink)] transition-colors duration-150 hover:bg-[var(--brand-hover)] disabled:opacity-60 cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>جاري حجز مقعدك...</span>
          </>
        ) : (
          <span>احجز مقعدك المبكر واحصل على كودك</span>
        )}
      </button>
    </form>
  );
}
