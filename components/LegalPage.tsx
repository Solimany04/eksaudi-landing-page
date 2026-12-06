import Link from "next/link";
import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { PageTitle } from "./LangProvider";
import { site, waHref } from "@/lib/site";

const article =
  "max-w-[720px] pt-8 pb-6 [&_a]:text-heading [&_a]:underline [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:text-legal-h2 [&_h2]:font-medium [&_h2]:text-heading [&_li]:my-1 [&_p]:my-4 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:ps-[22px]";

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
        <article className={article} lang="ar">
          <BackLink>→ الرئيسية</BackLink>
          <h1 className="mb-2 text-legal font-bold text-heading">{titleAr}</h1>
          <p className="mt-0! mb-8 text-[15px] text-muted-foreground">آخر تحديث: 6 ديسمبر 2026</p>
          {ar}
        </article>
        <article className={article} lang="en">
          <BackLink>← Home</BackLink>
          <h1 className="mb-2 text-legal font-bold text-heading">{titleEn}</h1>
          <p className="mt-0! mb-8 text-[15px] text-muted-foreground">Last updated: 6 December 2026</p>
          {en}
        </article>
      </main>
      <Footer />
    </>
  );
}

function BackLink({ children }: { children: ReactNode }) {
  return (
    <Link className="mt-2 mb-2 inline-block text-[15px] text-muted-foreground! no-underline! hover:text-heading!" href="/">
      {children}
    </Link>
  );
}

export function WaNumber() {
  return (
    <a className="ltr" href={waHref()}>
      {site.phoneDisplay}
    </a>
  );
}
