"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

function detectSource(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const utm = (params.get("utm_source") || "").trim().toLowerCase();
    if (utm) {
      if (utm.includes("insta") || utm === "ig") return "instagram";
      if (utm.includes("tiktok") || utm === "tt") return "tiktok";
      if (utm === "x" || utm.includes("twitter")) return "x";
      if (utm.includes("google")) return "google";
      return utm.replace(/[^a-z0-9_-]/g, "").slice(0, 24) || "other";
    }

    const ref = document.referrer;
    if (!ref) return "direct";

    const host = new URL(ref).hostname.toLowerCase();
    if (host === window.location.hostname.toLowerCase()) return "direct";
    if (host.includes("instagram.com")) return "instagram";
    if (host.includes("tiktok.com")) return "tiktok";
    if (host === "t.co" || host.includes("x.com") || host.includes("twitter.com"))
      return "x";
    if (host.includes("google.")) return "google";
    if (host.includes("github.com")) return "github";
    if (host.includes("anasalqaysi.tech")) return "portfolio";
    return "other";
  } catch {
    return "direct";
  }
}

const IGNORE_KEY = "aq_ignore_analytics";

export function AnalyticsTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname) return;

    // Allow owner to exclude/re-enable their own devices via ?ignore_analytics=1 or =0
    try {
      const params = new URLSearchParams(window.location.search);
      const ignoreParam = params.get("ignore_analytics");
      if (ignoreParam === "1" || ignoreParam === "true") {
        window.localStorage.setItem(IGNORE_KEY, "1");
        params.delete("ignore_analytics");
        const cleanUrl = `${pathname}${params.toString() ? `?${params.toString()}` : ""}${window.location.hash}`;
        window.history.replaceState({}, "", cleanUrl);
        return;
      }
      if (ignoreParam === "0" || ignoreParam === "false") {
        window.localStorage.removeItem(IGNORE_KEY);
        params.delete("ignore_analytics");
        const cleanUrl = `${pathname}${params.toString() ? `?${params.toString()}` : ""}${window.location.hash}`;
        window.history.replaceState({}, "", cleanUrl);
      }

      // Skip tracking on local dev or opted-out owner devices
      const host = window.location.hostname;
      if (host === "localhost" || host === "127.0.0.1") return;
      if (window.localStorage.getItem(IGNORE_KEY) === "1") return;
    } catch {
      // Ignore storage errors
    }

    if (lastTrackedRef.current === pathname) return;
    lastTrackedRef.current = pathname;

    const today = new Date().toISOString().slice(0, 10);
    let isUniqueToday = false;
    try {
      const prevDay = window.localStorage.getItem("aq_visit_day");
      if (prevDay !== today) {
        isUniqueToday = true;
        window.localStorage.setItem("aq_visit_day", today);
      }
    } catch {
      // Ignore storage errors
    }

    const payload = JSON.stringify({
      path: pathname,
      source: detectSource(),
      is_unique_today: isUniqueToday,
    });

    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/track", blob);
    } else {
      void fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  }, [pathname]);

  return null;
}
