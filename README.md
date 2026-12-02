# VoxTrade Website

Marketing website for **VoxTrade**, a mobile trading-intelligence app (insider trades, politician trades, Trump Tracker, VoxAI). Client/owner: VoxTrade.

- **Live site:** https://www.voxtradeapp.com
- **Repository:** https://github.com/Hassan663/voxtrade_Website (branch `main`)

## Stack

| Part | Tech | Status |
|------|------|--------|
| `frontend/` | Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, lucide-react, Nodemailer | **Live**: this is the website, deployed on Vercel |
| `backend/` | Node.js / Express | Prototype only: not deployed and not called by the frontend; uses in-memory storage |

The frontend handles its own contact and newsletter forms through Next.js API routes (`frontend/src/app/api/contact`, `frontend/src/app/api/newsletter`), which send email over SMTP. Pricing is fetched at runtime from the public VoxTrade API (`https://api.voxtradeapp.com/api/v1/subscription-plans`).

## Structure

```
voxtrade-website/
├── frontend/              # Live Next.js site (Vercel root directory)
│   ├── src/app/           # Pages + API routes (contact, newsletter)
│   ├── src/components/    # Navbar, Hero, Pricing, Footer, ...
│   ├── src/lib/mailer.ts  # SMTP sending for the forms
│   ├── public/            # Images, favicons, QR code
│   └── .env.local.example # Template for frontend env vars
├── backend/               # Express prototype (unused)
│   ├── src/               # routes / controllers / middleware
│   └── .env.example       # Template for backend env vars
├── docs/                  # CHANGELOG.md, OPEN_ITEMS.md
└── netlify.toml           # Legacy, from the old Netlify deploy (not used)
```

## Setup

Requires Node.js 18+ (tested on Node 22) and npm.

### Frontend (the website)

```bash
git clone https://github.com/Hassan663/voxtrade_Website.git
cd voxtrade_Website/frontend
npm install
cp .env.local.example .env.local   # fill in real SMTP values (only needed for the forms)
npm run dev                        # http://localhost:3000
npm run build                      # production build
```

The site builds and runs without `.env.local`. Only the contact and newsletter forms need the SMTP variables, and they need them at runtime.

### Backend (optional prototype)

```bash
cd voxtrade_Website/backend
npm install
cp .env.example .env               # optional; defaults work for local testing
npm run dev                        # http://localhost:5000 (health check: /health)
```

## Environment variables (names only)

**Frontend** (`frontend/.env.local` locally; Vercel → Project Settings → Environment Variables in production):

- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`: for Gmail / Google Workspace this is an App Password
- `CONTACT_TO`: where form submissions are delivered

No `NEXT_PUBLIC_*` variables are used.

**Backend** (`backend/.env`): `PORT`, `NODE_ENV`, `FRONTEND_URL`, `JWT_SECRET`, `JWT_EXPIRE`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`. `backend/.env.example` also lists `MONGODB_URI`, `EMAIL_*` and `STRIPE_PRICE_*`, but the current code doesn't read them.

Never commit `.env` or `.env.local`; both are gitignored.

## Deployment

The frontend deploys automatically: **push to `main` on Hassan663/voxtrade_Website → Vercel builds and deploys `frontend/`** (Vercel project root directory = `frontend`). Set the frontend environment variables in Vercel project settings; changing them needs a redeploy. The backend isn't deployed.

## Docs

- [docs/CHANGELOG.md](docs/CHANGELOG.md): history by date
- [docs/OPEN_ITEMS.md](docs/OPEN_ITEMS.md): known pending items and technical debt

© 2026 VoxTrade. All rights reserved.
