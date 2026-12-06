/** Store facts used across the site. Source of truth: eksaudi Knowledge Base (R-22, D-65). */
export const site = {
  url: "https://eksaudi.com",
  nameAr: "إكرامي سعودي",
  nameEn: "Ekrami Saudi",
  brand: "eksaudi",
  descriptorAr: "بطاطين · ملابس · أحذية",
  descriptorEn: "Blankets · Clothes · Shoes",
  /** The only public number (D-65). Always shown in spaced groups. */
  phoneE164: "+201019193000",
  phoneDisplay: "010 1919 3000",
  whatsapp: "201019193000",
  email: "hello@eksaudi.com",
  socials: {
    facebook: "https://www.facebook.com/share/1De2RWWmFq/",
    tiktok: "https://www.tiktok.com/@saudi122.com1",
    instagram: "", // TBD: leave empty to hide the link
  },
} as const;

export type Lang = "ar" | "en";

/** WhatsApp chat link with an optional ready-typed message. */
export function waHref(text?: string): string {
  return `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}
