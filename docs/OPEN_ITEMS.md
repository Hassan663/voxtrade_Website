# Open Items

Known pending work and technical debt as of 2026-12-03.

## Configuration / operations
- **Forms need SMTP env vars in Vercel.** The contact and newsletter forms (`frontend/src/app/api/*`, `frontend/src/lib/mailer.ts`) fail at runtime if `SMTP_HOST`, `SMTP_USER` or `SMTP_PASS` are missing. They must be set in Vercel → Project Settings → Environment Variables, followed by a redeploy. `CONTACT_TO` falls back to a hard-coded address if unset.
- **The live SMTP app password isn't stored in the repo** (by design). Keep it in a password manager or Vercel only. If it's ever lost, generate a new Google App Password and update Vercel.
- **Pricing depends on an external API:** `https://api.voxtradeapp.com/api/v1/subscription-plans` (`frontend/src/components/Pricing.tsx`). If that API changes or goes down, the pricing section is affected.
- **`netlify.toml` is legacy.** The site now deploys on Vercel; the file can be removed once the client confirms Netlify is no longer used.

## Not website tasks (app side)
- Stripe billing and **Apple Offer Codes / promo codes** belong to the mobile app and its own API, not this website.

## Content to confirm with the client
- Feature claims such as "real-time" / "near real-time" insider data, "sourced directly from SEC Form 4 filings", and the data sources named in the Products menu (Reddit / Twitter / StockTwits trending, options flow signals, volatility scanner). Confirm these match what the app actually delivers.
- Insider Trades, Politician Trades and Trump Tracker pages show **illustrative sample data** (labelled with `SampleDataBadge`). Replace it with live data or keep the labels.
- Six Products-menu items (Smart Alerts, Real-Time Signals, Trending Stocks, Market News, Earnings & IPO Calendar, Volatility Scanner) link to the general `/features` page. Dedicated pages or anchors could be added later.

## Technical debt
- **Dependency updates:** `npm audit` in `frontend/` reports high-severity advisories in transitive dependencies (axios, follow-redirects, form-data, nanoid). Next.js is pinned at 14.1.0. Plan a tested upgrade (`axios` appears unused in `src/` and could probably be removed).
- **`backend/` is an unused prototype:** in-memory storage, with "In production, use MongoDB / Stripe" placeholders in the controllers. The live site doesn't call it. Either remove it, or finish it before relying on it. `backend/.env.example` lists variables the code doesn't read (`MONGODB_URI`, `EMAIL_*`, `STRIPE_PRICE_*`).
- No automated tests exist for either package.
