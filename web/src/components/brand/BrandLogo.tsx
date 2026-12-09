"use client";

import Link from "next/link";

type Size = "sm" | "md" | "lg" | "hero";

const sizes: Record<Size, { icon: number; text: string }> = {
  sm: { icon: 34, text: "1.2rem" },
  md: { icon: 42, text: "1.45rem" },
  lg: { icon: 56, text: "1.85rem" },
  hero: { icon: 88, text: "clamp(2.6rem, 6vw, 4.4rem)" },
};

export function BrandLogo({
  size = "md",
  href = "/",
  showText = true,
  className = "",
  asLink = true,
}: {
  size?: Size;
  href?: string;
  showText?: boolean;
  className?: string;
  asLink?: boolean;
}) {
  const s = sizes[size];
  const inner = (
    <span className={`brand-logo brand-logo-${size} ${className}`.trim()}>
      <svg
        className="brand-logo-mark"
        viewBox="70 130 372 252"
        width={s.icon * 1.42}
        height={s.icon}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path className="brand-bracket-start" d="M182 150 100 256 182 362" strokeWidth="32" />
        <path className="brand-bracket-end" d="m330 150 82 106-82 106" strokeWidth="32" />
        <path d="M216 196h80L216 316h80" stroke="currentColor" strokeWidth="30" />
      </svg>
      {showText ? (
        <span className="brand-logo-word" style={{ fontSize: s.text }}>
          <span className="brand-logo-zain">Zain</span>
          <span className="brand-logo-codes">Codes</span>
        </span>
      ) : (
        <span className="sr-only">ZainCodes</span>
      )}
    </span>
  );

  if (!asLink) return inner;
  return (
    <Link href={href} className="brand-logo-link" aria-label="ZainCodes home">
      {inner}
    </Link>
  );
}
