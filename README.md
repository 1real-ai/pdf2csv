# PDF2CSV — Convert Credit Card Statements to CSV

**Always Multilingual & Multi-Price Ready** — 4 languages (EN-GB, PT-BR, ES, DE-CH) × 5 currencies (GBP, BRL, EUR, CHF, USD).

## Product

- **What:** PDF → CSV converter for invoices & statements
- **When:** 2026-12-02 (MVP launched)
- **Price:** £0.99/month (or local currency equivalent)
- **Domain:** `pdf2csv.1real.ai`
- **Status:** Landing + Converter ✅ | Stripe/Email signup 🚧

## Stack

- **Frontend:** Next.js 15 + React 19 + Tailwind CSS
- **i18n:** next-intl v4 (pathnames + hreflang + x-default)
- **API:** Next.js Route Handlers
- **PDF Parsing:** pdfjs-dist (todo)
- **Payments:** Stripe (recurring subscriptions)
- **Hosting:** Vercel (auto-deploy on main)
- **DNS:** Hostinger (1real.ai nameservers)

## Quick Start

```bash
npm install
npm run dev  # → http://localhost:3000
```

Browser routes auto-redirect to language:
- `/` → English (en-GB)
- `/br/` → Portuguese (pt-BR)
- `/es/` → Spanish
- `/de-ch/` → German (Swiss)

## Multilingual Structure

```
packages/web/src/
├── messages/
│   ├── en-GB.json  (default)
│   ├── pt-BR.json
│   ├── es.json
│   └── de-CH.json
├── middleware.ts   (auto-route per locale)
└── app/[locale]/   (pages mirror hreflang)
```

All text, pricing, and UI adapt per locale.

## Setup Checklist

See [`SETUP.md`](./SETUP.md) for full deployment guide:

1. ✅ Local dev (npm run dev)
2. 🚧 Stripe integration (products + webhooks)
3. 🚧 PDF parsing (pdfjs-dist)
4. 🚧 Email/WhatsApp signup form
5. 🚧 Deploy to Vercel
6. 🚧 DNS CNAME + SSL

## Repo

- **GitHub:** [`1real-ai/pdf2csv`](https://github.com/1real-ai/pdf2csv)
- **Main branch:** continuous deployment
- **Vault note:** [`02 Projetos/PDF2CSV 1real.md`](https://github.com/1real-dev/jarvis)

---

**Always Multilingual & Multi-Price Ready** — Definition of Done: No product ships without 4 languages + 5 currencies. See [`02 Projetos/1real-missao-multilingual-multiprice.md`](https://github.com/1real-dev/jarvis).
