# eksaudi.com

Website of **إكرامي سعودي (Ekrami Saudi) — eksaudi**: بطاطين · ملابس · أحذية, Cairo.
Built with Next.js (App Router), TypeScript 7, Tailwind CSS v4 and shadcn/ui, exported as a static site (`out/`) and served by Cloudflare Workers static assets (`wrangler.jsonc`).

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # type-check (tsc 7) + static export to ./out
npm run deploy     # build + upload ./out to Cloudflare Workers (wrangler.jsonc)
```

The first deploy on a new computer needs `npx wrangler login` once.

Cloudflare Git builds (Workers): build command `npm run build`, deploy command `npx wrangler deploy`.

## Where things are

| Path | What |
| --- | --- |
| `lib/site.ts` | Phone (010 1919 3000), WhatsApp, email, social links |
| `app/page.tsx` | Home page, including the winter blankets section (`#winter`) |
| `app/privacy`, `app/terms` | Legal pages |
| `app/globals.css` | Tailwind theme: brand tokens (Karo Weave), shadcn variables, light and dark mode |
| `components/ui/` | shadcn/ui components (Button, Card, Badge) with eksaudi variants |
| `components.json` | shadcn config: `npx shadcn@latest add <component>` adds more |
| `app/fonts/` | eksaudi Kufi (OFL) for Arabic headings |
| `public/assets/` | Wordmark (from the official logo files), owner photo |
| `public/favicon.svg` | Tab icon: the logo's "e" in honey on wine |

## Brand rules used

- Colors: wine `#7A1E2C`, ivory `#FBF6EC`, blush `#F1DCCB`, honey `#E3A33B` (only on wine, or as a button with cocoa text), cocoa `#3B2A24`.
- Type: eksaudi Kufi for Arabic headings (25% larger than English), Reem Kufi for English headings, Tajawal for body.
- Dark mode follows the system until the visitor picks one (header toggle). The brand book has no dark palette; it is derived from the same colors.
- Arabic first (RTL), English toggle. Numbers are written in spaced groups.
- The store sells honestly; the customer does the giving. The site must not look like a charity.
