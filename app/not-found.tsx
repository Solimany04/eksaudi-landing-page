import Link from "next/link";
import { Header } from "@/components/Header";
import { PageTitle } from "@/components/LangProvider";
import { T } from "@/components/T";

export default function NotFound() {
  return (
    <>
      <PageTitle ar="الصفحة غير موجودة | إكرامي سعودي" en="Page not found | Ekrami Saudi" />
      <Header showWhatsApp={false} />
      <main className="wrap legal">
        <h1>
          <T ar="الصفحة غير موجودة" en="Page not found" />
        </h1>
        <p>
          <Link href="/">
            <T ar="الرجوع للرئيسية" en="Back to the home page" />
          </Link>
        </p>
      </main>
    </>
  );
}
