import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { PageTitle } from "./LangProvider";
import { site, waHref } from "@/lib/site";

export function LegalPage({
  titleAr,
  titleEn,
  ar,
  en,
}: {
  titleAr: string;
  titleEn: string;
  ar: ReactNode;
  en: ReactNode;
}) {
  return (
    <>
      <PageTitle ar={`${titleAr} | ${site.nameAr}`} en={`${titleEn} | ${site.nameEn}`} />
      <Header />
      <main className="wrap">
        <article className="legal" lang="ar">
          <Link className="back" href="/">
            → الرئيسية
          </Link>
          <h1>{titleAr}</h1>
          <p className="updated">آخر تحديث: 6 ديسمبر 2026</p>
          {ar}
        </article>
        <article className="legal" lang="en">
          <Link className="back" href="/">
            ← Home
          </Link>
          <h1>{titleEn}</h1>
          <p className="updated">Last updated: 6 December 2026</p>
          {en}
        </article>
      </main>
      <Footer />
    </>
  );
}

export function WaNumber() {
  return (
    <a className="ltr" href={waHref()}>
      {site.phoneDisplay}
    </a>
  );
}
