import type { ReactNode } from "react";

/**
 * Bilingual text. Both languages are in the HTML (good for search and for no-JS);
 * CSS shows only the active one, based on <html lang>.
 */
export function T({ ar, en }: { ar: ReactNode; en: ReactNode }) {
  return (
    <>
      <span lang="ar">{ar}</span>
      <span lang="en">{en}</span>
    </>
  );
}
