import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@fontsource/tajawal/arabic-400.css";
import "@fontsource/tajawal/arabic-500.css";
import "@fontsource/tajawal/arabic-700.css";
import "@fontsource/tajawal/latin-400.css";
import "@fontsource/tajawal/latin-500.css";
import "@fontsource/tajawal/latin-700.css";
import "@fontsource/reem-kufi/latin-500.css";
import "@fontsource/reem-kufi/latin-700.css";
import "./globals.css";
import { LangProvider, langBootScript } from "@/components/LangProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { site } from "@/lib/site";

/** eksaudi Kufi: Reem Kufi with wider word spaces (D-60). Arabic headings only. */
const eksaudiKufi = localFont({
  src: [
    { path: "./fonts/eksaudiKufi-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/eksaudiKufi-Medium.woff2", weight: "500", style: "normal" },
    { path: "./fonts/eksaudiKufi-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-eksaudi-kufi",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.nameAr} | ${site.descriptorAr}`,
  description:
    "إكرامي سعودي (eksaudi): بطاطين الشتا وملابس وأحذية من القاهرة من أكتر من 27 سنة. اشتري بطاطين ووزّعها على اللي محتاجها، بنوصّل لكل مصر. Winter blankets, clothes and shoes from Cairo; buy blankets to give to people in need, delivered across Egypt.",
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
  openGraph: {
    title: `${site.nameAr} | الدفا عليك، والأمانة علينا`,
    description: "بطاطين الشتا بأمانة، ووصّلها لكل اللي محتاج دفا. بطاطين · ملابس · أحذية",
    url: site.url,
    type: "website",
    locale: "ar_EG",
    siteName: site.nameAr,
  },
};

export const viewport: Viewport = {
  themeColor: "#7A1E2C",
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={eksaudiKufi.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langBootScript }} />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange storageKey="eksaudi-theme">
          <LangProvider>{children}</LangProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
