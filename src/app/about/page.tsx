import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  AnasPortfolioIcon,
  InstagramIcon,
  TikTokIcon,
  XIcon,
} from "@/components/SocialIcons";

export const metadata: Metadata = {
  title: "عن المدونة",
  description: siteConfig.author.bio,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
        <img
          src="/brand/banner.png"
          alt="غلاف الهوية البصرية للمدونة"
          className="h-44 w-full object-cover sm:h-56"
        />

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <img
              src="/brand/profile-avatar.png"
              alt={siteConfig.author.name}
              className="h-14 w-14 rounded-xl border border-[var(--border-strong)]"
            />
            <div>
              <h1 className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                {siteConfig.name}
              </h1>
              <p className="text-sm text-[var(--text-muted)]">
                {siteConfig.author.role}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-4 text-sm leading-8 text-[var(--text-secondary)] sm:text-base">
            <p>{siteConfig.author.bio}</p>
            <p>
              تجمع هذه المساحة بين نوعين من المحتوى: <strong>مقالات تقنية معمّقة</strong> في قسم{" "}
              <Link href="/blog" className="text-[var(--accent)] underline underline-offset-4">
                المقالات
              </Link>
              ، و<strong>شروحات سريعة ومباشرة</strong> في قسم{" "}
              <Link href="/go" className="text-[var(--accent)] underline underline-offset-4">
                الشروحات السريعة
              </Link>{" "}
              تضم أكواداً وأوامر جاهزة للنسخ، برومبتات عملية، وخرائط ذهنية مبسّطة.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border)] pt-6">
            <a
              href={siteConfig.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] shadow-sm transition-all duration-300 hover:border-transparent hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              <span>إنستقرام</span>
            </a>
            <a
              href={siteConfig.social.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] shadow-sm transition-all duration-300 hover:border-transparent hover:bg-black hover:text-white"
            >
              <TikTokIcon className="h-3.5 w-3.5" />
              <span>تيك توك</span>
            </a>
            <a
              href={siteConfig.social.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] shadow-sm transition-all duration-300 hover:border-transparent hover:bg-black hover:text-white"
            >
              <XIcon className="h-3.5 w-3.5" />
              <span>قريباً</span>
            </a>
            <a
              href={siteConfig.social.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface-2)] px-4 py-2 text-xs font-medium text-[var(--text-secondary)] shadow-sm transition-all duration-300 hover:border-[#22A6B3]/60 hover:bg-[#0B0D11] hover:text-[#F1F5F9]"
            >
              <AnasPortfolioIcon className="h-4 w-4" />
              <span dir="ltr" className="font-mono">anasalqaysi.tech</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
