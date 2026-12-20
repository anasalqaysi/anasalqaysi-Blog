import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const GO_DIR = path.join(process.cwd(), "content", "go");

const SAFE_SLUG_RE = /^[a-zA-Z0-9_-]+$/;
const SAFE_CSS_FILE_RE = /^[a-zA-Z0-9_-]+\.css$/;

export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  formattedDate: string;
  category: string;
  tags: string[];
  featured?: boolean;
  readingTime: number;
}

export interface Article extends ArticleMeta {
  content: string;
  headings: TocHeading[];
}

export interface QuickLink {
  label: string;
  url: string;
  note?: string;
}

export type GuideType = "code" | "prompt" | "mindmap" | "guide";

export interface GuideMeta {
  slug: string;
  title: string;
  description: string;
  keyword: string;
  category: string;
  type: GuideType;
  layout: "default" | "wide";
  customCss?: string;
  date: string;
  formattedDate: string;
  shortFormattedDate: string;
  reelUrl?: string;
  relatedArticle?: string;
  quickLinks?: QuickLink[];
}

export interface Guide extends GuideMeta {
  content: string;
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

function estimateReadingTime(content: string): number {
  const cleaned = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_`>\-\[\]()]/g, " ");
  const words = cleaned.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

function slugifyHeading(text: string): string {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

function extractHeadings(content: string): TocHeading[] {
  const withoutCode = content.replace(/```[\s\S]*?```/g, "");
  const lines = withoutCode.split(/\r?\n/);
  const headings: TocHeading[] = [];
  const seen = new Map<string, number>();

  for (const line of lines) {
    const match = /^(#{2,3})\s+(.+)$/.exec(line.trim());
    if (match) {
      const level = match[1].length as 2 | 3;
      const text = match[2].replace(/[`*_~]/g, "").trim();
      const baseId = slugifyHeading(text);
      const count = seen.get(baseId) ?? 0;
      seen.set(baseId, count + 1);
      const id = count === 0 ? baseId : `${baseId}-${count}`;

      headings.push({ id, text, level });
    }
  }

  return headings;
}

function readMdxFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));
}

function sanitizeCustomCss(raw: unknown): string | undefined {
  if (!raw) return undefined;
  const filename = String(raw).trim();
  return SAFE_CSS_FILE_RE.test(filename) ? filename : undefined;
}

function parseGuideType(raw: unknown): GuideType {
  const value = String(raw ?? "guide");
  if (
    value === "code" ||
    value === "prompt" ||
    value === "mindmap" ||
    value === "guide"
  ) {
    return value;
  }
  return "guide";
}

function parseQuickLinks(raw: unknown): QuickLink[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const links = raw
    .map((item) => ({
      label: String(item?.label ?? "").trim(),
      url: String(item?.url ?? "").trim(),
      note: item?.note ? String(item.note).trim() : undefined,
    }))
    .filter((item) => item.label && /^https?:\/\//i.test(item.url));
  return links.length > 0 ? links : undefined;
}

export function formatArabicDate(
  dateStr: string,
  monthStyle: "long" | "short" = "long"
): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat("ar-SA", {
    year: "numeric",
    month: monthStyle,
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function getAllArticles(): ArticleMeta[] {
  const files = readMdxFiles(BLOG_DIR);

  const articles = files.map((file) => {
    const slug = file.replace(/\.mdx?$/, "");
    const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const date = String(data.date ?? "2026-01-01");

    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ""),
      date,
      formattedDate: formatArabicDate(date, "long"),
      category: String(data.category ?? "تقنية"),
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      featured: Boolean(data.featured),
      readingTime: estimateReadingTime(content),
    };
  });

  return articles.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticleBySlug(slug: string): Article | null {
  if (!SAFE_SLUG_RE.test(slug)) return null;

  const mdxPath = path.join(BLOG_DIR, `${slug}.mdx`);
  const mdPath = path.join(BLOG_DIR, `${slug}.md`);
  const fullPath = fs.existsSync(mdxPath)
    ? mdxPath
    : fs.existsSync(mdPath)
      ? mdPath
      : null;

  if (!fullPath) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const date = String(data.date ?? "2026-01-01");

  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    date,
    formattedDate: formatArabicDate(date, "long"),
    category: String(data.category ?? "تقنية"),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    featured: Boolean(data.featured),
    readingTime: estimateReadingTime(content),
    content,
    headings: extractHeadings(content),
  };
}

export function getAllGuides(): GuideMeta[] {
  const files = readMdxFiles(GO_DIR);

  const guides: GuideMeta[] = files.map((file) => {
    const slug = file.replace(/\.mdx?$/, "");
    const raw = fs.readFileSync(path.join(GO_DIR, file), "utf8");
    const { data } = matter(raw);
    const date = String(data.date ?? "2026-01-01");

    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ""),
      keyword: String(data.keyword ?? slug),
      category: String(data.category ?? "شرح سريع"),
      type: parseGuideType(data.type),
      layout: data.layout === "wide" ? "wide" : "default",
      customCss: sanitizeCustomCss(data.customCss),
      date,
      formattedDate: formatArabicDate(date, "long"),
      shortFormattedDate: formatArabicDate(date, "short"),
      reelUrl: data.reelUrl ? String(data.reelUrl) : undefined,
      relatedArticle: data.relatedArticle
        ? String(data.relatedArticle)
        : undefined,
      quickLinks: parseQuickLinks(data.quickLinks),
    };
  });

  return guides.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getGuideBySlug(slug: string): Guide | null {
  if (!SAFE_SLUG_RE.test(slug)) return null;

  const mdxPath = path.join(GO_DIR, `${slug}.mdx`);
  const mdPath = path.join(GO_DIR, `${slug}.md`);
  const fullPath = fs.existsSync(mdxPath)
    ? mdxPath
    : fs.existsSync(mdPath)
      ? mdPath
      : null;

  if (!fullPath) return null;

  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const date = String(data.date ?? "2026-01-01");

  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    keyword: String(data.keyword ?? slug),
    category: String(data.category ?? "شرح سريع"),
    type: parseGuideType(data.type),
    layout: data.layout === "wide" ? "wide" : "default",
    customCss: sanitizeCustomCss(data.customCss),
    date,
    formattedDate: formatArabicDate(date, "long"),
    shortFormattedDate: formatArabicDate(date, "short"),
    reelUrl: data.reelUrl ? String(data.reelUrl) : undefined,
    relatedArticle: data.relatedArticle
      ? String(data.relatedArticle)
      : undefined,
    quickLinks: parseQuickLinks(data.quickLinks),
    content,
  };
}
