import Link from "next/link";
import { T } from "./T";

export function Footer() {
  return (
    <div className="foot-band">
      <footer className="wrap foot">
        <span>
          © 2026 <T ar="إكرامي سعودي" en="Ekrami Saudi" /> · <span className="ltr">eksaudi</span>
        </span>
        <nav>
          <Link href="/privacy">
            <T ar="سياسة الخصوصية" en="Privacy" />
          </Link>
          <Link href="/terms">
            <T ar="الشروط والأحكام" en="Terms" />
          </Link>
        </nav>
      </footer>
    </div>
  );
}
