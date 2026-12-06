import Link from "next/link";
import { Header } from "@/components/Header";
import { PageTitle } from "@/components/LangProvider";
import { T } from "@/components/T";

export default function NotFound() {
  return (
    <>
      <PageTitle ar="الصفحة غير موجودة | إكرامي سعودي" en="Page not found | Ekrami Saudi" />
      <Header showWhatsApp={false} />
      <main className="wrap max-w-[720px] pt-8 pb-6">
        <h1 className="mb-4 text-legal font-bold text-heading">
          <T ar="الصفحة غير موجودة" en="Page not found" />
        </h1>
        <p>
          <Link className="text-heading underline" href="/">
            <T ar="الرجوع للرئيسية" en="Back to the home page" />
          </Link>
        </p>
      </main>
    </>
  );
}
