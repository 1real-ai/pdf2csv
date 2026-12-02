# PDF2CSV - Convert PDF Statements to CSV

**MVP Landing & Converter** — Multilingual (EN/PT-BR/ES/DE-CH), Stripe checkout (£0.99/R$1/€0.99/CHF1), WhatsApp contact.

## Stack

- **Frontend:** Next.js 15 + React 19 + Tailwind CSS
- **i18n:** next-intl v4 (4 languages, hreflang + x-default)
- **API:** Next.js Route Handlers + PDF parsing (placeholder)
- **Payments:** Stripe checkout session (via stripe-backend)
- **Hosting:** Vercel (or subdominio 1real.ai)

## Features

- ✅ Landing page (hero + features + pricing)
- ✅ Converter page (upload PDF → CSV)
- ✅ Multilingual (EN, PT-BR, ES, DE-CH)
- ✅ WhatsApp CTA link
- ✅ SEO-ready (hreflang, canonical)
- 🚧 Stripe integration
- 🚧 PDF → CSV conversion logic

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Domain

- Current: Deploy to `pdf2csv.1real.ai` (Vercel + Hostinger DNS)
- Future: Can move to `falecomsuafatura.com` (need to register)

## Stripe Integration

1. Add `STRIPE_PUBLIC_KEY` and `STRIPE_SECRET_KEY` to `.env.local`
2. Replace WhatsApp link with Stripe checkout session
3. Implement webhook to track subscriptions

## Next Steps

1. Deploy to Vercel
2. Set up DNS (`pdf2csv.1real.ai`)
3. Configure Stripe checkout session
4. Implement real PDF→CSV conversion (use pdfjs-dist)
5. Add email/WhatsApp signup form
