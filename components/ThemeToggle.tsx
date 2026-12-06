"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useLang } from "./LangProvider";

/** Switches between light and dark mode. Both icons render; CSS shows the right one, so there is no flash. */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const { lang } = useLang();
  const label = lang === "ar" ? "تغيير الوضع الليلي" : "Toggle dark mode";

  return (
    <Button
      type="button"
      variant="onWine"
      size="icon"
      aria-label={label}
      title={label}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Moon className="dark:hidden" />
      <Sun className="hidden dark:block" />
    </Button>
  );
}
