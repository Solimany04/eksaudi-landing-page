"use client";

import Link from "next/link";
import { T } from "./T";
import { WaIcon, WaLink } from "./WaLink";
import { useLang } from "./LangProvider";

export function Header({ showWhatsApp = true }: { showWhatsApp?: boolean }) {
  const { lang, toggle } = useLang();
  return (
    <div className="site-head">
      <header className="wrap top">
        <Link className="logo" href="/" aria-label="eksaudi">
          {/* Honey wordmark, taken from the official logo file; honey only ever sits on wine */}
          <img src="/assets/wordmark-honey.svg" alt="eksaudi" width={136} height={30} />
        </Link>
        <div className="top-actions">
          {showWhatsApp && (
            <WaLink className="btn btn-accent btn-sm" ar="أهلاً، عايز أطلب" en="Hi, I would like to order">
              <WaIcon />
              <T ar="واتساب" en="WhatsApp" />
            </WaLink>
          )}
          <button
            className="lang-toggle"
            type="button"
            onClick={toggle}
            lang={lang === "ar" ? "en" : "ar"}
            aria-label={lang === "ar" ? "Switch to English" : "التحويل إلى العربية"}
          >
            {lang === "ar" ? "English" : "عربي"}
          </button>
        </div>
      </header>
    </div>
  );
}
