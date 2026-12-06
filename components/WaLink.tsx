"use client";

import type { ReactNode } from "react";
import { waHref } from "@/lib/site";
import { useLang } from "./LangProvider";

/** WhatsApp link whose ready-typed message follows the active language. */
export function WaLink({
  ar,
  en,
  className,
  children,
  ariaLabel,
}: {
  ar?: string;
  en?: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const { lang } = useLang();
  const text = lang === "en" ? en : ar;
  return (
    <a className={className} href={waHref(text)} target="_blank" rel="noopener" aria-label={ariaLabel}>
      {children}
    </a>
  );
}

export function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
  );
}
