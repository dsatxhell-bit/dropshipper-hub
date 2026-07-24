# Dropshipper Hub MVP

A polished Next.js 16 + Tailwind CSS 4 starter for a curated dropshipping research membership.

## Included
- Landing page
- Public picks with Pro-style locked cards
- Interactive landed-cost margin calculator
- Blog index
- Newsletter signup UI
- Pricing page
- Account/login UI
- Supabase/Stripe-ready environment file

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Deploy to Vercel
1. Upload this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Vercel detects Next.js automatically.
4. Add environment variables only when connecting Supabase, Stripe, and your newsletter provider.

## Production wiring still required
- Connect newsletter form to Beehiiv, ConvertKit, or Supabase.
- Add Supabase Auth and database tables.
- Add Stripe Checkout/webhooks for Pro access.
- Replace sample picks/blog posts with real research.
- Add tariff data source and an admin publishing workflow.

Never commit real secret keys.
