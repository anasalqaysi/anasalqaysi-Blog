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

export function AnalyticsTracker() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastTrackedRef.current === pathname) return;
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
