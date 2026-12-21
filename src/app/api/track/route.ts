import { NextRequest, NextResponse } from "next/server";
import { resolveDashboardBaseUrl } from "@/lib/visibility";

export const dynamic = "force-dynamic";

const BOT_UA_RE =
  /bot|crawler|spider|headless|lighthouse|pingdom|uptime|facebookexternalhit|whatsapp|telegrambot|slackbot|discordbot|curl|wget|python-requests/i;

const MOBILE_UA_RE =
  /android|iphone|ipad|ipod|mobile|blackberry|iemobile|opera mini|instagram|tiktok|musical_ly/i;

export async function POST(request: NextRequest) {
  const ua = request.headers.get("user-agent") ?? "";
  if (BOT_UA_RE.test(ua)) {
    return NextResponse.json({ ok: true, skipped: "bot" });
  }

  const baseUrl = resolveDashboardBaseUrl();
  if (!baseUrl) {
    return NextResponse.json({ ok: true, skipped: "unconfigured" });
  }

  try {
    const body = (await request.json()) as {
      path?: unknown;
      source?: unknown;
      is_unique_today?: unknown;
    };

    const rawPath = String(body.path ?? "/").trim().slice(0, 140);
    if (!rawPath.startsWith("/")) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    // Refine source from in-app browser user-agent if referrer was stripped
    let source = String(body.source ?? "direct").trim().toLowerCase();
    if (source === "direct") {
      if (/instagram/i.test(ua)) source = "instagram";
      else if (/tiktok|musical_ly|bytedance/i.test(ua)) source = "tiktok";
    }

    const device = MOBILE_UA_RE.test(ua) ? "mobile" : "desktop";
    const country = request.headers.get("x-vercel-ip-country")?.trim() || "UN";
    const apiKey = process.env.COURSE_WEBHOOK_API_KEY?.trim() ?? "";

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (apiKey) headers["x-api-key"] = apiKey;

    await fetch(`${baseUrl}/api/blog/analytics`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        path: rawPath,
        source,
        device,
        country,
        is_unique_today: Boolean(body.is_unique_today),
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
