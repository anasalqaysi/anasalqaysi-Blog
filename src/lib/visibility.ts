export function resolveDashboardBaseUrl(): string | null {
  const explicit = process.env.DASHBOARD_BASE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const webhook = process.env.COURSE_WEBHOOK_URL?.trim();
  if (!webhook) return null;

  try {
    const parsed = new URL(webhook);
    return parsed.origin;
  } catch {
    return null;
  }
}

export function visibilityKey(kind: "blog" | "go", slug: string): string {
  return `${kind}:${slug}`;
}

/**
 * Fetches hidden content keys (e.g. "blog:my-post", "go:git-rescue") from the
 * connected management dashboard. Fails open to an empty set if unreachable so
 * the public blog never breaks.
 */
export async function getHiddenContentKeys(): Promise<Set<string>> {
  const baseUrl = resolveDashboardBaseUrl();
  if (!baseUrl) return new Set();

  const apiKey = process.env.COURSE_WEBHOOK_API_KEY?.trim() ?? "";

  try {
    const headers: Record<string, string> = {};
    if (apiKey) headers["x-api-key"] = apiKey;

    const res = await fetch(`${baseUrl}/api/blog/visibility`, {
      method: "GET",
      headers,
      next: { revalidate: 15 },
      signal: AbortSignal.timeout(3000),
    });

    if (!res.ok) return new Set();

    const json = (await res.json()) as { hidden?: unknown };
    if (!Array.isArray(json.hidden)) return new Set();

    return new Set(json.hidden.map(String));
  } catch {
    return new Set();
  }
}

/**
 * Fetches all like counts (keyed by "blog:<slug>" or "go:<slug>") in a single
 * cached server request. Fails open to an empty map if unreachable.
 */
export async function getAllLikeCounts(): Promise<Record<string, number>> {
  const baseUrl = resolveDashboardBaseUrl();
  if (!baseUrl) return {};

  const apiKey = process.env.COURSE_WEBHOOK_API_KEY?.trim() ?? "";

  try {
    const headers: Record<string, string> = {};
    if (apiKey) headers["x-api-key"] = apiKey;

    const res = await fetch(`${baseUrl}/api/blog/likes`, {
      method: "GET",
      headers,
      next: { revalidate: 15 },
      signal: AbortSignal.timeout(3000),
    });

    if (!res.ok) return {};

    const json = (await res.json()) as { counts?: Record<string, unknown> };
    if (!json.counts || typeof json.counts !== "object") return {};

    const normalized: Record<string, number> = {};
    for (const [k, v] of Object.entries(json.counts)) {
      normalized[k] = Math.max(0, Number(v ?? 0));
    }
    return normalized;
  } catch {
    return {};
  }
}
