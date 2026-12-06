"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang } from "@/lib/site";

const STORAGE_KEY = "eksaudi-lang";

type LangContextValue = { lang: Lang; toggle: () => void };

const LangContext = createContext<LangContextValue>({ lang: "ar", toggle: () => {} });

export function useLang(): LangContextValue {
  return useContext(LangContext);
}

/** Runs before paint: ?lang= in the URL wins, then the saved choice, then Arabic. */
export const langBootScript = `(function(){try{var q=new URLSearchParams(location.search).get('lang');var s=null;try{s=localStorage.getItem('${STORAGE_KEY}')}catch(e){}var l=(q==='en'||q==='ar')?q:(s==='en'||s==='ar')?s:'ar';var r=document.documentElement;r.lang=l;r.dir=l==='ar'?'rtl':'ltr';}catch(e){}})();`;

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("ar");

  useEffect(() => {
    setLang(document.documentElement.lang === "en" ? "en" : "ar");
  }, []);

  const toggle = useCallback(() => {
    const next: Lang = lang === "ar" ? "en" : "ar";
    const root = document.documentElement;
    root.lang = next;
    root.dir = next === "ar" ? "rtl" : "ltr";
    setLang(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage blocked */
    }
    const url = new URL(location.href);
    url.searchParams.set("lang", next);
    history.replaceState(null, "", url);
  }, [lang]);

  return <LangContext.Provider value={{ lang, toggle }}>{children}</LangContext.Provider>;
}

/** Keeps the browser tab title in the active language. */
export function PageTitle({ ar, en }: { ar: string; en: string }) {
  const { lang } = useLang();
  useEffect(() => {
    document.title = lang === "en" ? en : ar;
  }, [lang, ar, en]);
  return null;
}
