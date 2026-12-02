# Setup Checklist — PDF2CSV 1REAL

## 1. Local Dev

```bash
# Clone repo
git clone https://github.com/1real-ai/pdf2csv.git
cd pdf2csv

# Install & dev
npm install
npm run dev  # Open http://localhost:3000
```

## 2. Environment Variables

Create `.env.local` in `packages/web/`:

```
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_API_URL=https://pdf2csv.1real.ai
```

## 3. Stripe Setup

1. Create Stripe product: "PDF2CSV Monthly"
   - Prices (recurring, monthly):
     - GBP £0.99 (en-GB)
     - BRL R$ 1.00 (pt-BR)
     - EUR € 0.99 (es)
     - CHF CHF 1.00 (de-CH)
2. Add Product ID & Price IDs to Stripe dashboard
3. Set webhook endpoint: `https://pdf2csv.1real.ai/api/webhooks/stripe`

## 4. PDF Parsing

Install dependency:
```bash
npm install pdfjs-dist
```

Update `/packages/web/src/app/api/convert/route.ts`:
- Use `pdfjs-dist` to parse PDF
- Extract text/tables
- Convert to CSV format

## 5. Email + WhatsApp Signup

Add form to landing page CTA:
- WhatsApp number: `+5571987654321` (or company number)
- Email: Integrate with Mailchimp/AWS SES
- Track signups in Stripe metadata

## 6. Deploy to Vercel

```bash
vercel link
vercel env add NEXT_PUBLIC_STRIPE_PUBLIC_KEY
vercel env add STRIPE_SECRET_KEY
vercel deploy --prod
```

## 7. DNS Setup

Add CNAME to Hostinger (1real.ai):
- Subdomain: `pdf2csv`
- Target: `cname.vercel-dns.com`

## 8. Testing

- [ ] Landing loads in all 4 languages
- [ ] Converter upload works
- [ ] Stripe checkout session created
- [ ] Email signup captured
- [ ] WhatsApp link opens
- [ ] hreflang tags present (check DevTools)
- [ ] Google Search Console indexed
