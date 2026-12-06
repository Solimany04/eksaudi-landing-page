"use client";

import { MessageCircle } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { waHref } from "@/lib/site";
import { useLang } from "./LangProvider";

/** WhatsApp link whose ready-typed message follows the active language. Works inside <Button asChild>. */
export function WaLink({
  ar,
  en,
  children,
  ...props
}: { ar?: string; en?: string; children: ReactNode } & Omit<ComponentProps<"a">, "href">) {
  const { lang } = useLang();
  const text = lang === "en" ? en : ar;
  return (
    <a href={waHref(text)} target="_blank" rel="noopener" {...props}>
      {children}
    </a>
  );
}

export function WaIcon({ className }: { className?: string }) {
  return <MessageCircle aria-hidden="true" className={className} />;
}
