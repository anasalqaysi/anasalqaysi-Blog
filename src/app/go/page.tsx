import type { Metadata } from "next";
import { getAllGuides } from "@/lib/content";
import { GuideBrowser } from "@/components/GuideBrowser";

export const metadata: Metadata = {
  title: "شروحات سريعة",
  description:
    "شروحات عملية مختصرة، أكواد وأوامر قابلة للنسخ، برومبتات جاهزة، وخرائط ذهنية تفاعلية.",
};

export default function GuidesPage() {
  const guides = getAllGuides();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <header className="mb-8 border-b border-[var(--border)] pb-6">
        <h1 className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          شروحات سريعة
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--text-secondary)] sm:text-base">
          مراجع مركّزة وجاهزة للتطبيق الفوري — أوامر وأكواد قابلة للنسخ، برومبتات عملية، وخرائط ذهنية مبسّطة.
        </p>
      </header>

      <GuideBrowser guides={guides} />
    </div>
  );
}
