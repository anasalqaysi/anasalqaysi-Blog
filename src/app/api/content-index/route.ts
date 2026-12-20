import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { getAllArticles, getAllGuides } from "@/lib/content";

export const dynamic = "force-dynamic";

function timingSafeMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function extractApiKey(request: NextRequest): string {
  const headerKey = request.headers.get("x-api-key")?.trim();
  if (headerKey) return headerKey;
  const auth = request.headers.get("authorization")?.trim() ?? "";
  if (auth.toLowerCase().startsWith("bearer ")) {
    return auth.slice(7).trim();
  }
  return "";
}

export async function GET(request: NextRequest) {
  const expectedKey = process.env.COURSE_WEBHOOK_API_KEY?.trim() ?? "";
  if (expectedKey) {
    const provided = extractApiKey(request);
    if (!provided || !timingSafeMatch(provided, expectedKey)) {
      return NextResponse.json(
        { error: "غير مصرح: مفتاح الـ API غير صحيح." },
        { status: 401 }
      );
    }
  }

  const articles = getAllArticles().map((a) => ({
    kind: "blog" as const,
    slug: a.slug,
    title: a.title,
    category: a.category,
    date: a.date,
    url: `/blog/${a.slug}`,
  }));

  const guides = getAllGuides().map((g) => ({
    kind: "go" as const,
    slug: g.slug,
    title: g.title,
    category: g.category,
    type: g.type,
    date: g.date,
    url: `/go/${g.slug}`,
  }));

  return NextResponse.json({ articles, guides });
}
