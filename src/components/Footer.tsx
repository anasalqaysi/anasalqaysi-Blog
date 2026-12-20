import Link from "next/link";
import { siteConfig } from "@/config/site";
import { BrandMark } from "./BrandMark";
import {
  AnasPortfolioIcon,
  InstagramIcon,
  TikTokIcon,
  XIcon,
} from "./SocialIcons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-[var(--border)] bg-[var(--surface)]/50">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <BrandMark size={28} />
          <div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              {siteConfig.name}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              {siteConfig.tagline}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <nav className="flex items-center gap-5 text-xs text-[var(--text-secondary)]" aria-label="روابط الفوتر">
            <Link
              href="/blog"
              className="transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              المقالات
            </Link>
            <Link
              href="/go"
              className="transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              شروحات سريعة
            </Link>
            <Link
              href="/about"
              className="transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              عن المدونة
            </Link>
          </nav>

          <span
            className="hidden h-4 w-px bg-[var(--border-strong)] sm:inline-block"
            aria-hidden="true"
          />

          <div className="flex items-center gap-2" aria-label="حسابات التواصل">
            <a
              href={siteConfig.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="إنستقرام"
              title="إنستقرام"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] shadow-sm transition-all duration-300 hover:border-transparent hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.social.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="تيك توك"
              title="تيك توك"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] shadow-sm transition-all duration-300 hover:border-transparent hover:bg-black hover:text-white"
            >
              <TikTokIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.social.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="منصة X (قريباً)"
              title="منصة X (قريباً)"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] shadow-sm transition-all duration-300 hover:border-transparent hover:bg-black hover:text-white"
            >
              <XIcon className="h-3.5 w-3.5" />
            </a>
            <a
              href={siteConfig.social.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="الموقع الشخصي — anasalqaysi.tech"
              title="anasalqaysi.tech"
              className="group inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] shadow-sm transition-all duration-300 hover:border-[#22A6B3]/60 hover:bg-[#0B0D11] hover:text-[#F1F5F9]"
            >
              <AnasPortfolioIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[var(--border)] py-4">
        <div className="mx-auto flex max-w-5xl items-center justify-center px-4 text-xs text-[var(--text-muted)] sm:justify-start sm:px-6">
          <span>جميع الحقوق محفوظة © {year} {siteConfig.name}</span>
        </div>
      </div>
    </footer>
  );
}
