import {
  AlertTriangle,
  ArrowUpLeft,
  Info,
  Lightbulb,
  Terminal,
} from "lucide-react";
import type { ComponentPropsWithoutRef, ReactElement, ReactNode } from "react";
import { CodeBlock } from "./CodeBlock";
import { CopyButton } from "./CopyButton";
import { LanguagesMindMap } from "./LanguagesMindMap";

function extractText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join("");
  }
  if (node && typeof node === "object" && "props" in node) {
    const el = node as ReactElement<{ children?: ReactNode }>;
    return extractText(el.props.children);
  }
  return "";
}

function Pre({ children }: ComponentPropsWithoutRef<"pre">) {
  let language = "";
  if (children && typeof children === "object" && "props" in children) {
    const el = children as ReactElement<{ className?: string }>;
    const match = /language-([\w-]+)/.exec(el.props.className ?? "");
    if (match) language = match[1];
  }
  const rawCode = extractText(children).replace(/\n$/, "");

  return (
    <CodeBlock rawCode={rawCode} language={language}>
      {children}
    </CodeBlock>
  );
}

interface CalloutProps {
  type?: "info" | "tip" | "warning";
  title?: string;
  children: ReactNode;
}

export function Callout({ type = "info", title, children }: CalloutProps) {
  const styles = {
    info: {
      border: "border-s-[var(--brand)]",
      icon: Info,
      iconColor: "text-[var(--accent)]",
      defaultTitle: "ملاحظة",
    },
    tip: {
      border: "border-s-[var(--success)]",
      icon: Lightbulb,
      iconColor: "text-[var(--success)]",
      defaultTitle: "نصيحة عملية",
    },
    warning: {
      border: "border-s-[var(--warning)]",
      icon: AlertTriangle,
      iconColor: "text-[var(--warning)]",
      defaultTitle: "تنبيه",
    },
  }[type];

  const Icon = styles.icon;

  return (
    <aside
      className={`my-5 rounded-xl border border-[var(--border)] border-s-4 ${styles.border} bg-[var(--surface)] p-4`}
    >
      <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
        <Icon className={`h-4 w-4 shrink-0 ${styles.iconColor}`} aria-hidden="true" />
        <span>{title ?? styles.defaultTitle}</span>
      </div>
      <div className="text-sm leading-7 text-[var(--text-secondary)] [&>p]:m-0">
        {children}
      </div>
    </aside>
  );
}

interface CopyBoxProps {
  label?: string;
  code?: string;
  note?: string;
  dir?: "ltr" | "rtl";
  children?: ReactNode;
}

export function CopyBox({
  label = "أمر جاهز للنسخ",
  code,
  note,
  dir = "ltr",
  children,
}: CopyBoxProps) {
  const isRtl = dir === "rtl";
  const resolvedText = (code ?? extractText(children)).trim();

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
          <Terminal className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
          <span>{label}</span>
        </div>
        <CopyButton text={resolvedText} />
      </div>
      <div
        dir={dir}
        className={`overflow-x-auto bg-[var(--code-bg)] px-4 py-4 text-sm text-[#e4ecf7] ${
          isRtl
            ? "text-right leading-8"
            : "text-left font-mono leading-6"
        }`}
      >
        <pre
          className={`m-0 ${
            isRtl
              ? "whitespace-pre-wrap break-words font-sans"
              : "whitespace-pre"
          }`}
        >
          {resolvedText}
        </pre>
      </div>
      {note ? (
        <div className="border-t border-[var(--border)] px-4 py-2 text-xs text-[var(--text-muted)]">
          {note}
        </div>
      ) : null}
    </div>
  );
}

export function StepList({ children }: { children: ReactNode }) {
  return <div className="my-6 space-y-4">{children}</div>;
}

interface StepProps {
  number: string | number;
  title: string;
  children: ReactNode;
}

export function Step({ number, title, children }: StepProps) {
  return (
    <div className="relative rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
      <div className="mb-2 flex items-center gap-3">
        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--brand)] font-mono text-xs font-bold text-[var(--brand-ink)]">
          {number}
        </span>
        <h3 className="!m-0 text-base font-semibold text-[var(--text-primary)]">
          {title}
        </h3>
      </div>
      <div className="ps-10 text-sm leading-7 text-[var(--text-secondary)] [&>p]:mt-2">
        {children}
      </div>
    </div>
  );
}

interface ResourceLinkProps {
  title: string;
  description?: string;
  href: string;
}

export function ResourceLink({ title, description, href }: ResourceLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group my-3 flex items-center justify-between gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 !no-underline transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
    >
      <div className="min-w-0">
        <p className="m-0 text-sm font-semibold text-[var(--text-primary)]">
          {title}
        </p>
        {description ? (
          <p className="m-0 mt-0.5 text-xs text-[var(--text-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      <ArrowUpLeft
        className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
        aria-hidden="true"
      />
    </a>
  );
}

export const mdxComponents = {
  pre: Pre,
  Callout,
  CopyBox,
  StepList,
  Step,
  ResourceLink,
  LanguagesMindMap,
};
