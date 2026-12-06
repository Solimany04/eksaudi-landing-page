import Link from "next/link";
import { T } from "./T";

export function Footer() {
  return (
    <div className="mt-6 bg-footer text-blush">
      <footer className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-6 pb-24 text-[15px] md:pb-10">
        <span>
          © 2026 <T ar="إكرامي سعودي" en="Ekrami Saudi" /> · <span className="ltr">eksaudi</span>
        </span>
        <nav className="flex gap-5">
          <Link className="hover:text-ivory hover:underline" href="/privacy">
            <T ar="سياسة الخصوصية" en="Privacy" />
          </Link>
          <Link className="hover:text-ivory hover:underline" href="/terms">
            <T ar="الشروط والأحكام" en="Terms" />
          </Link>
        </nav>
      </footer>
    </div>
  );
}
