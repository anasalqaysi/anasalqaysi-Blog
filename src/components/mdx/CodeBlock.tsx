"use client";

import { CopyButton } from "./CopyButton";
import type { ReactNode } from "react";

interface CodeBlockProps {
  children: ReactNode;
  rawCode?: string;
  language?: string;
}

export function CodeBlock({ children, rawCode = "", language }: CodeBlockProps) {
  return (
    <div
      dir="ltr"
      className="my-5 overflow-hidden rounded-xl border border-[var(--code-border)] bg-[var(--code-bg)] text-left"
    >
      <div className="flex items-center justify-between border-b border-[var(--code-border)] bg-[#0b1220] px-4 py-2">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#8fa3bf]">
          {language || "code"}
        </span>
        {rawCode ? (
          <CopyButton
            text={rawCode}
            className="border-[#1b2a44] bg-[#121d31] text-[#9fb2cc] hover:border-[#2e4670] hover:text-[#e4ecf7]"
          />
        ) : null}
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[13.5px] leading-7 text-[#e4ecf7]">
        {children}
      </pre>
    </div>
  );
}
