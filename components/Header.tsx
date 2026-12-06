"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { T } from "./T";
import { WaIcon, WaLink } from "./WaLink";
import { ThemeToggle } from "./ThemeToggle";
import { useLang } from "./LangProvider";

export function Header({ showWhatsApp = true }: { showWhatsApp?: boolean }) {
  const { lang, toggle } = useLang();
  return (
    <div className="bg-wine text-ivory">
      <header className="wrap flex items-center justify-between gap-4 py-3.5">
        <Link className="inline-flex items-center py-1.5" href="/" aria-label="eksaudi" dir="ltr">
          {/* Honey wordmark, taken from the official logo file; honey only ever sits on wine */}
          <img className="block h-[30px] w-auto" src="/assets/wordmark-honey.svg" alt="eksaudi" width={136} height={30} />
        </Link>
        <div className="flex items-center gap-2.5">
          {showWhatsApp && (
            <Button asChild variant="honey" size="sm" className="hidden md:inline-flex">
              <WaLink ar="أهلاً، عايز أطلب" en="Hi, I would like to order">
                <WaIcon />
                <T ar="واتساب" en="WhatsApp" />
              </WaLink>
            </Button>
          )}
          <ThemeToggle />
          <Button
            type="button"
            variant="onWine"
            size="sm"
            className="lang-toggle font-medium"
            onClick={toggle}
            lang={lang === "ar" ? "en" : "ar"}
            aria-label={lang === "ar" ? "Switch to English" : "التحويل إلى العربية"}
          >
            {lang === "ar" ? "English" : "عربي"}
          </Button>
        </div>
      </header>
    </div>
  );
}
