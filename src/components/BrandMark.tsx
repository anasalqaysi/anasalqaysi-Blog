"use client";

import { useTheme } from "./ThemeProvider";

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 32, className = "" }: BrandMarkProps) {
  const { theme } = useTheme();
  const src = theme === "light" ? "/brand/logo-light.svg" : "/brand/logo-dark.svg";

  return (
    <img
      src={src}
      alt="شعار المدونة"
      width={size}
      height={size}
      className={`rounded-lg border border-[var(--border)] ${className}`}
    />
  );
}
