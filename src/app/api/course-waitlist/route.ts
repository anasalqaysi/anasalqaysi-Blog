import crypto from "crypto";
import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const MAX_SHORT_TEXT = 120;
const MAX_LONG_TEXT = 1000;
const MAX_ARRAY_ITEMS = 12;
const WEBHOOK_TIMEOUT_MS = 10_000;

const ARABIC_TO_LATIN: Record<string, string> = {
  أ: "A",
  إ: "A",
  آ: "A",
  ا: "A",
  ب: "B",
  ت: "T",
  ث: "TH",
  ج: "J",
  ح: "H",
  خ: "KH",
  د: "D",
  ذ: "TH",
  ر: "R",
  ز: "Z",
  س: "S",
  ش: "SH",
  ص: "S",
  ض: "D",
  ط: "T",
  ظ: "Z",
  ع: "A",
  غ: "G",
  ف: "F",
  ق: "Q",
  ك: "K",
  ل: "L",
  م: "M",
  ن: "N",
  ه: "H",
  ة: "H",
  و: "W",
  ي: "Y",
  ى: "A",
  ئ: "Y",
};

function generateReferralCode(name: string): string {
  const firstWord = name.trim().split(/\s+/)[0] ?? "";
  let latin = "";

  for (const ch of firstWord) {
    if (/[a-zA-Z]/.test(ch)) {
      latin += ch.toUpperCase();
    } else if (ARABIC_TO_LATIN[ch]) {
      latin += ARABIC_TO_LATIN[ch];
    }
  }

  const prefix = latin.replace(/[^A-Z]/g, "").slice(0, 6) || "VIP";
  const suffix = crypto.randomInt(10, 100);
  return `${prefix}${suffix}-10`;
}

function isPlausibleContact(value: string): boolean {
  const emailLike = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  const digitsOnly = value.replace(/[^\d]/g, "");
  const phoneLike = digitsOnly.length >= 8 && digitsOnly.length <= 15;
  return emailLike || phoneLike;
}

function sanitizeString(value: unknown, maxLen: number): string {
  return String(value ?? "").trim().slice(0, maxLen);
}

function sanitizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .slice(0, MAX_ARRAY_ITEMS)
    .map((item) => sanitizeString(item, MAX_SHORT_TEXT))
    .filter(Boolean);
}

interface SurveyBody {
  name?: unknown;
  contact?: unknown;
  ai_level?: unknown;
  tools?: unknown;
  other_tool?: unknown;
  blockers?: unknown;
  other_blocker?: unknown;
  suggested_price?: unknown;
  requested_topic?: unknown;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as SurveyBody;

    const name = sanitizeString(body.name, MAX_SHORT_TEXT);
    const contact = sanitizeString(body.contact, MAX_SHORT_TEXT);
    const ai_level = sanitizeString(body.ai_level, MAX_SHORT_TEXT);
    const tools = sanitizeStringArray(body.tools);
    const other_tool = body.other_tool
      ? sanitizeString(body.other_tool, MAX_SHORT_TEXT)
      : null;
    const blockers = sanitizeStringArray(body.blockers);
    const other_blocker = body.other_blocker
      ? sanitizeString(body.other_blocker, MAX_SHORT_TEXT)
      : null;
    const suggested_price = sanitizeString(
      body.suggested_price,
      MAX_SHORT_TEXT
    );
    const requested_topic = body.requested_topic
      ? sanitizeString(body.requested_topic, MAX_LONG_TEXT)
      : null;

    if (!name || !contact) {
      return NextResponse.json(
        { error: "يرجى إدخال الاسم ووسيلة التواصل (البريد أو الجوال)." },
        { status: 400 }
      );
    }

    if (!isPlausibleContact(contact)) {
      return NextResponse.json(
        { error: "يرجى إدخال بريد إلكتروني صحيح أو رقم جوال صالح." },
        { status: 400 }
      );
    }

    if (!ai_level || !suggested_price || tools.length === 0 || blockers.length === 0) {
      return NextResponse.json(
        { error: "يرجى استكمال جميع الأسئلة الأساسية في الاستبيان." },
        { status: 400 }
      );
    }

    const referral_code = generateReferralCode(name);

    const payload = {
      name,
      contact,
      ai_level,
      tools,
      other_tool,
      blockers,
      other_blocker,
      suggested_price,
      requested_topic,
      referral_code,
      early_bird_discount: 25,
      source: "blog-course-page",
    };

    const webhookUrl = process.env.COURSE_WEBHOOK_URL?.trim();
    const webhookKey = process.env.COURSE_WEBHOOK_API_KEY?.trim();

    if (webhookUrl) {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (webhookKey) {
        headers["x-api-key"] = webhookKey;
      }

      const res = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify(payload),
        cache: "no-store",
        signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
      });

      if (!res.ok) {
        const errJson = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        return NextResponse.json(
          {
            error:
              errJson.error ||
              "تعذر إرسال البيانات إلى لوحة الإدارة. حاول مرة أخرى.",
          },
          { status: 502 }
        );
      }

      const json = (await res.json().catch(() => ({}))) as {
        referral_code?: string;
      };

      return NextResponse.json(
        {
          ok: true,
          referral_code: json.referral_code || referral_code,
          early_bird_discount: 25,
        },
        { status: 201 }
      );
    }

    // Never attempt filesystem writes on serverless production environments (EROFS)
    if (process.env.NODE_ENV === "production") {
      return NextResponse.json(
        { error: "خدمة استقبال التسجيلات غير مهيّأة حالياً." },
        { status: 503 }
      );
    }

    // Local development fallback when COURSE_WEBHOOK_URL is not configured
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "course-waitlist.json");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const existing = fs.existsSync(filePath)
      ? (JSON.parse(fs.readFileSync(filePath, "utf8")) as unknown[])
      : [];
    existing.push({ ...payload, created_at: new Date().toISOString() });
    fs.writeFileSync(filePath, JSON.stringify(existing, null, 2), "utf8");

    return NextResponse.json(
      {
        ok: true,
        referral_code,
        early_bird_discount: 25,
        mode: "local-fallback",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "حدث خطأ غير متوقع أثناء إرسال الاستبيان." },
      { status: 500 }
    );
  }
}
