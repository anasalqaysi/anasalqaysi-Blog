import { NextRequest, NextResponse } from "next/server";
import { resolveDashboardBaseUrl } from "@/lib/visibility";

export const dynamic = "force-dynamic";

const SAFE_KEY_RE = /^(blog|go):[a-zA-Z0-9_-]+$/;

export async function GET(request: NextRequest) {
  const key = request.nextUrl.searchParams.get("key")?.trim() ?? "";
  if (!SAFE_KEY_RE.test(key)) {
    return NextResponse.json({ error: "معرّف غير صالح." }, { status: 400 });
  }

  const baseUrl = resolveDashboardBaseUrl();
  if (!baseUrl) {
    return NextResponse.json({ key, count: 0 });
  }

  try {
    const apiKey = process.env.COURSE_WEBHOOK_API_KEY?.trim() ?? "";
    const headers: Record<string, string> = {};
    if (apiKey) headers["x-api-key"] = apiKey;

    const res = await fetch(
      `${baseUrl}/api/blog/likes?key=${encodeURIComponent(key)}`,
      {
        method: "GET",
        headers,
        cache: "no-store",
        signal: AbortSignal.timeout(5000),
      }
    );

    if (!res.ok) {
      return NextResponse.json({ key, count: 0 });
    }

    const json = (await res.json()) as { count?: number };
    return NextResponse.json({ key, count: Math.max(0, Number(json.count ?? 0)) });
  } catch {
    return NextResponse.json({ key, count: 0 });
  }
}

export async function POST(request: NextRequest) {
  const baseUrl = resolveDashboardBaseUrl();
  if (!baseUrl) {
    return NextResponse.json(
      { error: "خدمة الإعجابات غير مهيّأة." },
      { status: 503 }
    );
  }

  try {
    const body = (await request.json()) as {
      key?: unknown;
      delta?: unknown;
    };

    const key = String(body.key ?? "").trim();
    const delta = body.delta === -1 ? -1 : 1;

    if (!SAFE_KEY_RE.test(key)) {
      return NextResponse.json({ error: "معرّف غير صالح." }, { status: 400 });
    }

    const apiKey = process.env.COURSE_WEBHOOK_API_KEY?.trim() ?? "";
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (apiKey) headers["x-api-key"] = apiKey;

    const res = await fetch(`${baseUrl}/api/blog/likes`, {
      method: "POST",
      headers,
      body: JSON.stringify({ key, delta }),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "تعذر حفظ الإعجاب." },
        { status: 502 }
      );
    }

    const json = (await res.json()) as { count?: number };
    return NextResponse.json({
      ok: true,
      key,
      count: Math.max(0, Number(json.count ?? 0)),
    });
  } catch {
    return NextResponse.json(
      { error: "حدث خطأ غير متوقع." },
      { status: 500 }
    );
  }
}
